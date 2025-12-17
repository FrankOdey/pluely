import { AiService } from "./types";

export class OpenAiService implements AiService {
    private apiKey: string;
    private baseUrl = "https://api.openai.com/v1/chat/completions";

    constructor(apiKey: string) {
        this.apiKey = apiKey;
    }

    private async callApi(prompt: string): Promise<string> {
        if (!this.apiKey) throw new Error("OpenAI API Key is missing");

        try {
            const response = await fetch(this.baseUrl, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${this.apiKey}`,
                },
                body: JSON.stringify({
                    model: "gpt-3.5-turbo",
                    messages: [{ role: "user", content: prompt }],
                }),
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error?.message || "Failed to call OpenAI API");
            }

            const data = await response.json();
            return data.choices?.[0]?.message?.content || "No response generated.";
        } catch (error) {
            console.error("OpenAI API Error:", error);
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
