import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { DemoProvider } from './context/DemoContext';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';

// Public Pages
import { LandingPage } from './pages/LandingPage';
import { WorkspaceSelectionPage } from './pages/WorkspaceSelectionPage';

// Student Pages
import { StudentDashboard } from './pages/student/StudentDashboard';
import { StudentAuditPage } from './pages/student/StudentAuditPage';
import { StudentReportPage } from './pages/student/StudentReportPage';
import { StudentKBPage } from './pages/student/StudentKBPage';
import { StudentSettingsPage } from './pages/student/StudentSettingsPage';

// Enterprise Pages
import { EnterpriseDashboard } from './pages/enterprise/EnterpriseDashboard';
import { EnterpriseSetupPage } from './pages/enterprise/EnterpriseSetupPage';
import { EnterpriseAuditPage } from './pages/enterprise/EnterpriseAuditPage';
import { EnterpriseReportPage } from './pages/enterprise/EnterpriseReportPage';
import { EnterpriseKBPage } from './pages/enterprise/EnterpriseKBPage';
import { EnterpriseSettingsPage } from './pages/enterprise/EnterpriseSettingsPage';

// Layout Wrapper to Conditionally Render Sidebar & TopBar
const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isWorkspacePath = location.pathname.startsWith('/student') || location.pathname.startsWith('/enterprise');

  if (!isWorkspacePath) {
    return <div className="flex-1 w-full flex flex-col">{children}</div>;
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-white">
      {/* Dynamic Left Sidebar */}
      <Sidebar />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Horizontal Topbar Controls */}
        <TopBar />
        
        {/* Scrollable Page Outlet */}
        <main className="flex-1 overflow-y-auto bg-white">
          <div className="animate-fade-in">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <DemoProvider>
      <BrowserRouter>
        <AppLayout>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/workspace" element={<WorkspaceSelectionPage />} />

            {/* Student Workspace Routes */}
            <Route path="/student/dashboard" element={<StudentDashboard />} />
            <Route path="/student/audit" element={<StudentAuditPage />} />
            <Route path="/student/report/:reportId?" element={<StudentReportPage />} />
            <Route path="/student/kb" element={<StudentKBPage />} />
            <Route path="/student/settings" element={<StudentSettingsPage />} />

            {/* Enterprise Workspace Routes */}
            <Route path="/enterprise/dashboard" element={<EnterpriseDashboard />} />
            <Route path="/enterprise/setup" element={<EnterpriseSetupPage />} />
            <Route path="/enterprise/audit" element={<EnterpriseAuditPage />} />
            <Route path="/enterprise/report/:reportId?" element={<EnterpriseReportPage />} />
            <Route path="/enterprise/kb" element={<EnterpriseKBPage />} />
            <Route path="/enterprise/settings" element={<EnterpriseSettingsPage />} />

            {/* Catch-all Redirect */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppLayout>
      </BrowserRouter>
    </DemoProvider>
  );
};

export default App;
