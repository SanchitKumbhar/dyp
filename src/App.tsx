import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import ChatPage from "./pages/ChatPage";
import TasksPage from "./pages/TasksPage";
import WorkflowPage from "./pages/WorkflowPage";
import TimelinePage from "./pages/TimelinePage";
import ContributionPage from "./pages/ContributionPage";
import AIPanelPage from "./pages/AIPanelPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import WorkspaceSelectionPage from "./pages/WorkspaceSelectionPage";
import HomePage from "./pages/HomePage";
import TeamPage from "./pages/TeamPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Public Landing & Auth Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/select-workspace" element={<WorkspaceSelectionPage />} />
          
          {/* Dashboard Routes */}
          <Route
            path="/app/*"
            element={
              <DashboardLayout>
                <Routes>
                  <Route path="/" element={<ChatPage />} />
                  <Route path="/tasks" element={<TasksPage />} />
                  <Route path="/workflow" element={<WorkflowPage />} />
                  <Route path="/timeline" element={<TimelinePage />} />
                  <Route path="/dashboard" element={<ContributionPage />} />
                  <Route path="/ai-panel" element={<AIPanelPage />} />
                  <Route path="/team" element={<TeamPage />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </DashboardLayout>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
