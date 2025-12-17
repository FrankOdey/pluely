import { Card, Button } from "@/components";
import { Resume } from "../types";
import { FileText, Edit, Trash2, Calendar } from "lucide-react";
import moment from "moment";
import { useNavigate } from "react-router-dom";

interface ResumeCardProps {
    resume: Resume;
    onDelete: (id: string) => void;
}

export const ResumeCard = ({ resume, onDelete }: ResumeCardProps) => {
    const navigate = useNavigate();

    return (
        <Card className="p-4 flex flex-col gap-4 hover:border-primary/50 transition-all group relative">
            <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                        <FileText className="h-6 w-6" />
                    </div>
                    <div>
                        <h3 className="font-semibold text-sm lg:text-base line-clamp-1">
                            {resume.title}
                        </h3>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                            <Calendar className="h-3 w-3" />
                            <span>
                                Edited {moment(resume.lastModified).fromNow()}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-2 mt-2">
                <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 gap-2"
                    onClick={() => navigate(`/resume-builder/edit/${resume.id}`)}
                >
                    <Edit className="h-3 w-3" />
                    Edit
                </Button>
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                    onClick={(e) => {
                        e.stopPropagation();
                        onDelete(resume.id);
                    }}
                >
                    <Trash2 className="h-4 w-4" />
                </Button>
            </div>
        </Card>
    );
};
