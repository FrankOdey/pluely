import { invoke } from "@tauri-apps/api/core";

export interface SearchResult {
    content: String;
    score: number;
    doc_path: String;
}

export const RagService = {
    addDocument: async (path: string, provider: string): Promise<string> => {
        return await invoke("add_document", { path, provider });
    },

    query: async (query: string, provider: string): Promise<SearchResult[]> => {
        return await invoke("query_knowledge_base", { query, provider });
    }
};
