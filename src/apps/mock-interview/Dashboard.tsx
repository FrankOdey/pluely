import { useState } from "react";
import { PageLayout } from "@/layouts";
import { Button, Card, Badge, Empty } from "@/components";
import { InterviewSession } from "./types";
import { Video, Plus, Calendar, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import moment from "moment";

const MOCK_SESSIONS: InterviewSession[] = [
    {
        id: "1",
        type: "Behavioral",
        date: new Date(Date.now() - 86400000).toISOString(),
        status: "Completed",
        score: 85,
        topic: "Leadership Principles",
    },
    {
        id: "2",
        type: "Technical",
        date: new Date(Date.now() - 172800000).toISOString(),
        status: "Completed",
        score: 92,
        topic: "React & System Design",
    },
];

const MockInterviewDashboard = () => {
    const [sessions] = useState<InterviewSession[]>(MOCK_SESSIONS);
    const navigate = useNavigate();

    const handleStartNew = () => {
        const newId = Date.now().toString();
        // Default to a general topic or prompt user (simplification for now)
        navigate(`/mock-interview/session/${newId}`, { state: { topic: "General Behavioral Interview" } });
    };

    return (
        <PageLayout
            title="Mock Interview"
            description="Practice with an AI interviewer to ace your next role"
            rightSlot={
                <Button className="gap-2" onClick={handleStartNew}>
                    <Plus className="h-4 w-4" />
                    New Session
                </Button>
            }
        >
            <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className="p-6 space-y-2 bg-primary/5 border-primary/20">
                        <h3 className="text-sm font-medium text-muted-foreground">Total Sessions</h3>
                        <p className="text-2xl font-bold">{sessions.length}</p>
                    </Card>
                    <Card className="p-6 space-y-2">
                        <h3 className="text-sm font-medium text-muted-foreground">Average Score</h3>
                        <p className="text-2xl font-bold">88.5</p>
                    </Card>
                    <Card className="p-6 space-y-2">
                        <h3 className="text-sm font-medium text-muted-foreground">Practice Time</h3>
                        <p className="text-2xl font-bold">1.5h</p>
                    </Card>
                </div>

                <div>
                    <h2 className="text-lg font-semibold mb-4">Recent Sessions</h2>
                    {sessions.length === 0 ? (
                        <Empty
                            isLoading={false}
                            icon={Video}
                            title="No interviews yet"
                            description="Start your first mock interview to get feedback"
                        />
                    ) : (
                        <div className="grid gap-4">
                            {sessions.map((session) => (
                                <Card
                                    key={session.id}
                                    className="p-4 flex items-center justify-between hover:border-primary/50 transition-colors cursor-pointer"
                                    onClick={() => navigate(`/mock-interview/session/${session.id}`, { state: { topic: session.topic } })}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="p-2 bg-muted rounded-lg">
                                            <Video className="h-6 w-6 text-muted-foreground" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold">{session.type} Interview</h3>
                                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                <Calendar className="h-3 w-3" />
                                                <span>{moment(session.date).format("MMM D, YYYY")}</span>
                                                <span>•</span>
                                                <span>{session.topic}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        {session.score && (
                                            <Badge variant="secondary" className="text-sm">
                                                Score: {session.score}
                                            </Badge>
                                        )}
                                        <Badge variant={session.status === "Completed" ? "default" : "outline"}>
                                            {session.status}
                                        </Badge>
                                        <ArrowRight className="h-4 w-4 text-muted-foreground" />
                                    </div>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </PageLayout>
    );
};

export default MockInterviewDashboard;
