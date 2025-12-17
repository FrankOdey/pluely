export interface Job {
    id: string;
    title: string;
    company: string;
    location: string;
    type: "Remote" | "On-site" | "Hybrid";
    salary?: string;
    status: "New" | "Applied" | "Interviewing" | "Rejected";
    postedAt: string;
    url: string;
}

export type JobStatus = Job["status"];
