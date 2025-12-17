import { useState } from "react";
import { PageLayout } from "@/layouts";
import { Resume } from "./types";
import { ResumeCard } from "./components/ResumeCard";
import { Button, Empty } from "@/components";
import { FileText, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

const MOCK_RESUMES: Resume[] = [
    {
        id: "1",
        title: "Senior Frontend Developer",
        lastModified: new Date().toISOString(),
        content: {
            personalInfo: {
                fullName: "John Doe",
                email: "john@example.com",
                phone: "123-456-7890",
            },
            experience: [],
            education: [],
            skills: ["React", "TypeScript", "Tailwind"],
        },
    },
    {
        id: "2",
        title: "Full Stack Engineer",
        lastModified: new Date(Date.now() - 86400000).toISOString(),
        content: {
            personalInfo: {
                fullName: "John Doe",
                email: "john@example.com",
                phone: "123-456-7890",
            },
            experience: [],
            education: [],
            skills: ["Node.js", "Rust", "PostgreSQL"],
        },
    },
];

const ResumeDashboard = () => {
    const [resumes, setResumes] = useState<Resume[]>(MOCK_RESUMES);
    const navigate = useNavigate();

    const handleDelete = (id: string) => {
        setResumes(resumes.filter((r) => r.id !== id));
    };

    const handleCreate = () => {
        const newResume: Resume = {
            id: Date.now().toString(),
            title: "Untitled Resume",
            lastModified: new Date().toISOString(),
            content: {
                personalInfo: { fullName: "", email: "", phone: "" },
                experience: [],
                education: [],
                skills: [],
            },
        };
        setResumes([newResume, ...resumes]);
        navigate(`/resume-builder/edit/${newResume.id}`);
    };

    return (
        <PageLayout
            title="Resume Builder"
            description="Create and manage your AI-tailored resumes"
            rightSlot={
                <Button className="gap-2" onClick={handleCreate}>
                    <Plus className="h-4 w-4" />
                    New Resume
                </Button>
            }
        >
            {resumes.length === 0 ? (
                <Empty
                    isLoading={false}
                    icon={FileText}
                    title="No resumes found"
                    description="Create your first resume to get started"
                />
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-8">
                    {resumes.map((resume) => (
                        <ResumeCard
                            key={resume.id}
                            resume={resume}
                            onDelete={handleDelete}
                        />
                    ))}
                </div>
            )}
        </PageLayout>
    );
};

export default ResumeDashboard;
