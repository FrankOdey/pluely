import { useState } from "react";
import { PageLayout } from "@/layouts";
import { JobFilters } from "./components/JobFilters";
import { JobTable } from "./components/JobTable";
import { Job } from "./types";
import { Button, Empty } from "@/components";
import { BriefcaseIcon, Plus } from "lucide-react";

const MOCK_JOBS: Job[] = [
    {
        id: "1",
        title: "Senior Frontend Engineer",
        company: "TechCorp",
        location: "San Francisco, CA",
        type: "Remote",
        salary: "$160k - $200k",
        status: "New",
        postedAt: new Date().toISOString(),
        url: "https://linkedin.com",
    },
    {
        id: "2",
        title: "Full Stack Developer",
        company: "StartupAI",
        location: "New York, NY",
        type: "Hybrid",
        salary: "$140k - $180k",
        status: "Applied",
        postedAt: new Date(Date.now() - 86400000).toISOString(),
        url: "https://indeed.com",
    },
    {
        id: "3",
        title: "Software Engineer II",
        company: "BigData Inc",
        location: "Austin, TX",
        type: "On-site",
        status: "Interviewing",
        postedAt: new Date(Date.now() - 172800000).toISOString(),
        url: "https://glassdoor.com",
    },
];

const JobAgentDashboard = () => {
    const [jobs, setJobs] = useState<Job[]>(MOCK_JOBS);
    const [search, setSearch] = useState("");

    const handleDelete = (id: string) => {
        setJobs(jobs.filter((job) => job.id !== id));
    };

    const handleStatusChange = (id: string, status: Job["status"]) => {
        setJobs(
            jobs.map((job) => (job.id === id ? { ...job, status } : job))
        );
    };

    const filteredJobs = jobs.filter(
        (job) =>
            job.title.toLowerCase().includes(search.toLowerCase()) ||
            job.company.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <PageLayout
            title="Job Agent"
            description="Track and manage your job applications"
            rightSlot={
                <Button className="gap-2">
                    <Plus className="h-4 w-4" />
                    Add Job
                </Button>
            }
        >
            <div className="flex flex-col h-full">
                <JobFilters search={search} onSearchChange={setSearch} />

                {filteredJobs.length === 0 ? (
                    <Empty
                        isLoading={false}
                        icon={BriefcaseIcon}
                        title="No jobs found"
                        description={
                            search
                                ? "Try adjusting your search terms"
                                : "Start by adding a job to track"
                        }
                    />
                ) : (
                    <JobTable
                        jobs={filteredJobs}
                        onDelete={handleDelete}
                        onStatusChange={handleStatusChange}
                    />
                )}
            </div>
        </PageLayout>
    );
};

export default JobAgentDashboard;
