import { AiService } from "./types";

export class GeminiService implements AiService {
    private apiKey: string;
    private baseUrl = "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent";

    constructor(apiKey: string) {
        this.apiKey = apiKey;
    }

    private async callApi(prompt: string): Promise<string> {
        if (!this.apiKey) throw new Error("Gemini API Key is missing");

        try {
            const response = await fetch(`${this.baseUrl}?key=${this.apiKey}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: prompt }] }],
                }),
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error?.message || "Failed to call Gemini API");
            }

            const data = await response.json();
            return data.candidates?.[0]?.content?.parts?.[0]?.text || "No response generated.";
        } catch (error) {
            console.error("Gemini API Error:", error);
            throw error;
        }
    }

    async generateInterviewQuestion(context: string, previousAnswer: string): Promise<string> {
        const prompt = `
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
    `;
        return this.callApi(prompt);
    }

    async provideFeedback(answer: string): Promise<string> {
        const prompt = `
      You are an expert technical interviewer.
            Candidate's answer: "${answer}"
      
      Provide brief, constructive feedback on this answer.Highlight 1 strength and 1 area for improvement.
    `;
        return this.callApi(prompt);
    }

    async validateKey(): Promise<boolean> {
        try {
            await this.callApi("Hello");
            return true;
        } catch {
            return false;
        }
    }
}
