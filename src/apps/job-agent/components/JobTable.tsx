import { Badge, Button, Card } from "@/components";
import { Job } from "../types";
import { ExternalLink, Trash2, MapPin, Building2, Clock, DollarSign } from "lucide-react";
import moment from "moment";

interface JobTableProps {
    jobs: Job[];
    onDelete: (id: string) => void;
    onStatusChange: (id: string, status: Job["status"]) => void;
}

export const JobTable = ({ jobs, onDelete, onStatusChange }: JobTableProps) => {
    const getStatusColor = (status: Job["status"]) => {
        switch (status) {
            case "New":
                return "bg-blue-500/10 text-blue-500 hover:bg-blue-500/20 border-blue-200";
            case "Applied":
                return "bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20 border-yellow-200";
            case "Interviewing":
                return "bg-green-500/10 text-green-500 hover:bg-green-500/20 border-green-200";
            case "Rejected":
                return "bg-red-500/10 text-red-500 hover:bg-red-500/20 border-red-200";
            default:
                return "bg-gray-500/10 text-gray-500 border-gray-200";
        }
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-1">
            {jobs.map((job) => (
                <Card
                    key={job.id}
                    className="group relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-border/50 bg-card/50 backdrop-blur-sm"
                >
                    <div className="p-6 space-y-4">
                        {/* Header */}
                        <div className="flex justify-between items-start gap-4">
                            <div className="space-y-1">
                                <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors">
                                    {job.title}
                                </h3>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Building2 className="h-3 w-3" />
                                    <span>{job.company}</span>
                                </div>
                            </div>
                            <Badge
                                variant="outline"
                                className={`cursor-pointer transition-colors border ${getStatusColor(job.status)}`}
                                onClick={() => {
                                    const nextStatus: Record<Job["status"], Job["status"]> = {
                                        New: "Applied",
                                        Applied: "Interviewing",
                                        Interviewing: "Rejected",
                                        Rejected: "New",
                                    };
                                    onStatusChange(job.id, nextStatus[job.status]);
                                }}
                            >
                                {job.status}
                            </Badge>
                        </div>

                        {/* Details */}
                        <div className="space-y-2 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                                <MapPin className="h-3 w-3" />
                                <span>{job.location}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <DollarSign className="h-3 w-3" />
                                <span>{job.salary || "Not specified"}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock className="h-3 w-3" />
                                <span>{job.type} • {moment(job.postedAt).fromNow()}</span>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="pt-4 flex items-center justify-between border-t border-border/50 mt-4">
                            <Button
                                variant="ghost"
                                size="sm"
                                className="text-muted-foreground hover:text-primary gap-2 pl-0"
                                onClick={() => window.open(job.url, "_blank")}
                            >
                                <ExternalLink className="h-4 w-4" />
                                View Job
                            </Button>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="text-muted-foreground hover:text-destructive transition-colors"
                                onClick={() => onDelete(job.id)}
                            >
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </Card>
            ))}
        </div>
    );
};
