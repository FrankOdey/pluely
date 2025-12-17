export interface InterviewSession {
    id: string;
    type: "Behavioral" | "Technical" | "System Design";
    date: string;
    status: "Completed" | "In Progress";
    score?: number;
    topic?: string;
}
