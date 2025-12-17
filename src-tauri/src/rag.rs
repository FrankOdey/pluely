use crate::ai::generate_embedding;
use rusqlite::Connection;
use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::fs;
use std::sync::Mutex;
use tauri::{AppHandle, Manager, State};

#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct DocumentChunk {
    pub content: String,
    pub embedding: Vec<f32>,
}

#[derive(Serialize, Deserialize, Debug)]
pub struct SearchResult {
    pub content: String,
    pub score: f32,
    pub doc_path: String,
}

// Simple overlap chunking
pub fn chunk_text(text: &str, chunk_size: usize, overlap: usize) -> Vec<String> {
    let mut chunks = Vec::new();
    let mut start = 0;

    // Naively chunk by characters for simplicity, ideally uses tokens or words
    let chars: Vec<char> = text.chars().collect();
    let len = chars.len();

    while start < len {
        let end = std::cmp::min(start + chunk_size, len);
        let chunk: String = chars[start..end].iter().collect();
        if !chunk.trim().is_empty() {
            chunks.push(chunk);
        }

        if end == len {
            break;
        }

        start += chunk_size - overlap;
    }

    chunks
}

pub fn cosine_similarity(a: &[f32], b: &[f32]) -> f32 {
    if a.len() != b.len() {
        return 0.0;
    }

    let dot_product: f32 = a.iter().zip(b).map(|(x, y)| x * y).sum();
    let norm_a: f32 = a.iter().map(|x| x * x).sum::<f32>().sqrt();
    let norm_b: f32 = b.iter().map(|x| x * x).sum::<f32>().sqrt();

    if norm_a == 0.0 || norm_b == 0.0 {
        return 0.0;
    }

    dot_product / (norm_a * norm_b)
}

fn get_db_path(app: &AppHandle) -> std::path::PathBuf {
    app.path().app_data_dir().unwrap().join("pluely.db")
}

#[tauri::command]
pub async fn add_document(
    app: AppHandle,
    path: String,
    provider: String,
) -> Result<String, String> {
    // 1. Read file
    let content = fs::read_to_string(&path).map_err(|e| format!("Failed to read file: {}", e))?;
    let title = std::path::Path::new(&path)
        .file_name()
        .map(|os_str| os_str.to_string_lossy().to_string())
        .unwrap_or_else(|| "Untitled".to_string());

    // 2. Chunk text
    let chunks = chunk_text(&content, 1000, 100); // 1000 chars ~ 200-300 tokens

    // 3. Generate embeddings
    let mut vector_chunks = Vec::new();
    for chunk in chunks {
        // Note: In production, batch this. Here we loop sequentially.
        match generate_embedding(provider.clone(), chunk.clone()).await {
            Ok(embedding) => {
                vector_chunks.push((chunk, embedding));
            }
            Err(e) => {
                println!("Warning: Failed to embed chunk: {}", e);
                // Continue or fail? Let's continue best effort.
            }
        }
    }

    if vector_chunks.is_empty() {
        return Err("Failed to generate any embeddings for document".to_string());
    }

    // 4. Store in DB
    let db_path = get_db_path(&app);
    let conn = Connection::open(db_path).map_err(|e| e.to_string())?;

    conn.execute(
        "INSERT INTO documents (path, title) VALUES (?1, ?2)",
        [&path, &title],
    )
    .map_err(|e| e.to_string())?;

    let doc_id = conn.last_insert_rowid();

    let mut stmt = conn
        .prepare("INSERT INTO document_chunks (doc_id, content, embedding) VALUES (?1, ?2, ?3)")
        .map_err(|e| e.to_string())?;

    for (content, embedding) in vector_chunks {
        // Serialize vector to bytes
        let embedding_bytes: Vec<u8> = embedding
            .iter()
            .flat_map(|f| f.to_le_bytes().to_vec())
            .collect();

        stmt.execute((doc_id, content, embedding_bytes))
            .map_err(|e| e.to_string())?;
    }

    Ok("Document indexed successfully".to_string())
}

#[tauri::command]
pub async fn query_knowledge_base(
    app: AppHandle,
    query: String,
    provider: String,
) -> Result<Vec<SearchResult>, String> {
    // 1. Embed query
    let query_vec = generate_embedding(provider, query).await?;

    // 2. Load all chunks from DB (Naive approach)
    let db_path = get_db_path(&app);
    let conn = Connection::open(db_path).map_err(|e| e.to_string())?;

    let mut stmt = conn
        .prepare(
            "SELECT c.content, c.embedding, d.path 
         FROM document_chunks c 
         JOIN documents d ON c.doc_id = d.id",
        )
        .map_err(|e| e.to_string())?;

    let chunk_iter = stmt
        .query_map([], |row| {
            let content: String = row.get(0)?;
            let embedding_blob: Vec<u8> = row.get(1)?;
            let path: String = row.get(2)?;

            // Deserialize f32 vec
            let embedding: Vec<f32> = embedding_blob
                .chunks_exact(4)
                .map(|chunk| f32::from_le_bytes(chunk.try_into().unwrap()))
                .collect();

            Ok((content, embedding, path))
        })
        .map_err(|e| e.to_string())?;

    let mut results = Vec::new();

    for chunk_res in chunk_iter {
        if let Ok((content, embedding, path)) = chunk_res {
            let score = cosine_similarity(&query_vec, &embedding);
            if score > 0.5 {
                // Threshold
                results.push(SearchResult {
                    content,
                    score,
                    doc_path: path,
                });
            }
        }
    }

    // 3. Sort by score
    results.sort_by(|a, b| {
        b.score
            .partial_cmp(&a.score)
            .unwrap_or(std::cmp::Ordering::Equal)
    });

    // Return top 5
    if results.len() > 5 {
        results.truncate(5);
    }

    Ok(results)
}
