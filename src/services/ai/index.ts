import { AiConfig, AiService } from "./types";
import { invoke } from "@tauri-apps/api/core";

const STORAGE_KEY = "pluely_ai_config";

export const getAiConfig = (): AiConfig => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
        return JSON.parse(stored);
    }
    return {
        provider: "gemini",
        geminiKey: "", // Not used anymore
        openaiKey: "", // Not used anymore
    };
};

export const saveAiConfig = (config: AiConfig) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
};

class TauriAiService implements AiService {
    private provider: string;

    constructor(provider: string) {
        this.provider = provider;
    }

    async generateInterviewQuestion(context: string, previousAnswer: string): Promise<string> {


        try {
            return await invoke("generate_ai_response", {
                provider: this.provider,
                context: "Interview Simulator",
                prompt: `
            You are an expert technical interviewer.
            Context: ${context}
            Candidate's previous answer: "${previousAnswer}"
            
            Based on the candidate's answer, generate a STRUCTURED RESPONSE in MARKDOWN format.
            You MUST use the following sections:
            
            ## Feedback
            (Provide brief feedback on the answer, highlighting one strength and one improvement)
            
            ## Follow-up Question
            (The next interview question to ask)
            
            ## Key Concepts
            - (Concept 1)
            - (Concept 2)
            
            Keep the tone professional and encouraging.
            `,
            });
        } catch (error) {
            console.error("Tauri AI Error:", error);
            throw error;
        }
    }

    async provideFeedback(answer: string): Promise<string> {
        const prompt = `
      You are an expert technical interviewer.
      Candidate's answer: "${answer}"
      
      Provide brief, constructive feedback on this answer. Highlight 1 strength and 1 area for improvement.
    `;

        try {
            return await invoke("generate_ai_response", {
                provider: this.provider,
                context: "Interview Simulator",
                prompt: prompt,
            });
        } catch (error) {
            console.error("Tauri AI Error:", error);
            throw error;
        }
    }

    async validateKey(): Promise<boolean> {
        // Validation happens on backend now
        return true;
    }
}

import { GeminiService } from "./gemini";
import { OpenAiService } from "./openai";

export const getAiService = (): AiService => {
    const config = getAiConfig();

    // Check if running in Tauri environment
    // @ts-ignore
    const isTauri = typeof window !== 'undefined' && window.__TAURI__ !== undefined;

    if (isTauri) {
        return new TauriAiService(config.provider);
    } else {
        // Fallback to frontend service for Web Mode
        if (config.provider === "openai") {
            return new OpenAiService(config.openaiKey || "");
        }
        return new GeminiService(config.geminiKey || "");
    }
};
