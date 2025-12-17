import { PageLayout } from "@/layouts";

const Dashboard = () => {
  return (
    <PageLayout
      title="Dashboard"
      description="Welcome to Syntra. Your all-in-one AI workspace."
    >
      <div className="flex flex-col gap-6">
        <div className="text-muted-foreground text-sm">Select an app from the sidebar to get started.</div>
      </div>
    </PageLayout>
  );
};

export default Dashboard;
