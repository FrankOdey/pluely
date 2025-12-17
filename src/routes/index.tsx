import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import {
  Dashboard,
  SystemPrompts,
  Settings,
  DevSpace,
  Shortcuts,
  Audio,
  Screenshot,
  Responses,
} from "@/pages";
import App from "@/apps/copilot/app";
import Chats from "@/apps/copilot/chats";
import ViewChat from "@/apps/copilot/chats/components/View";
import JobAgentDashboard from "@/apps/job-agent/Dashboard";
import ResumeDashboard from "@/apps/resume-builder/Dashboard";
import ResumeEditor from "@/apps/resume-builder/Editor";
import MockInterviewDashboard from "@/apps/mock-interview/Dashboard";
import MockInterviewSession from "@/apps/mock-interview/Session";
import KnowledgeBaseDashboard from "@/apps/knowledge-base/Dashboard";
import { DashboardLayout } from "@/layouts";

export default function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<App />} />
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/job-agent" element={<JobAgentDashboard />} />
          <Route path="/resume-builder" element={<ResumeDashboard />} />
          <Route path="/resume-builder/edit/:id" element={<ResumeEditor />} />
          <Route path="/mock-interview" element={<MockInterviewDashboard />} />
          <Route path="/mock-interview/session/:id" element={<MockInterviewSession />} />
          <Route path="/chats" element={<Chats />} />
          <Route path="/knowledge-base" element={<KnowledgeBaseDashboard />} />
          <Route path="/system-prompts" element={<SystemPrompts />} />
          <Route path="/chats/view/:conversationId" element={<ViewChat />} />
          <Route path="/shortcuts" element={<Shortcuts />} />
          <Route path="/screenshot" element={<Screenshot />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/audio" element={<Audio />} />
          <Route path="/responses" element={<Responses />} />
          <Route path="/dev-space" element={<DevSpace />} />
        </Route>
      </Routes>
    </Router>
  );
}
