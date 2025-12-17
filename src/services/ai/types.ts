export type AiProviderType = 'gemini' | 'openai';

export interface AiConfig {
    provider: AiProviderType;
    geminiKey: string;
    openaiKey: string;
}

export interface AiService {
    generateInterviewQuestion(context: string, previousAnswer: string): Promise<string>;
    provideFeedback(answer: string): Promise<string>;
    validateKey(): Promise<boolean>;
}
