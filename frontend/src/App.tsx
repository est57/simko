import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AuthLayout from './layouts/AuthLayout';
import LoginPage from './features/auth/LoginPage';

import { useAuthStore } from './stores/useAuthStore';
import OrganizationsPage from './features/organization/OrganizationsPage';
import OrganizationDetail from './features/organization/OrganizationDetail';
import TemplatesPage from './features/documents/TemplatesPage';
import TemplateEditor from './features/documents/TemplateEditor';
import DocumentsPage from './features/documents/DocumentsPage';
import DocumentEditor from './features/documents/DocumentEditor';
import LettersPage from './features/letters/LettersPage';
import MeetingsPage from './features/meetings/MeetingsPage';
import ActivitiesPage from './features/activities/ActivitiesPage';
import DashboardPage from './features/dashboard/DashboardPage';
import UsersPage from './features/users/UsersPage';

// Protected Route Component
const ProtectedRoute = ({ children }: { children: any }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  if (!isAuthenticated) return <Navigate to="/auth/login" replace />;
  return children;
};


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/auth" element={<AuthLayout />}>
          <Route path="login" element={<LoginPage />} />
        </Route>

        <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/users" element={<ProtectedRoute><UsersPage /></ProtectedRoute>} />
        <Route path="/organizations" element={<ProtectedRoute><OrganizationsPage /></ProtectedRoute>} />
        <Route path="/organizations/:id" element={<ProtectedRoute><OrganizationDetail /></ProtectedRoute>} />

        <Route path="/templates" element={<ProtectedRoute><TemplatesPage /></ProtectedRoute>} />
        <Route path="/templates/:id" element={<ProtectedRoute><TemplateEditor /></ProtectedRoute>} />

        <Route path="/documents" element={<ProtectedRoute><DocumentsPage /></ProtectedRoute>} />
        <Route path="/documents/:id" element={<ProtectedRoute><DocumentEditor /></ProtectedRoute>} />

        <Route path="/letters" element={<ProtectedRoute><LettersPage /></ProtectedRoute>} />

        <Route path="/meetings" element={<ProtectedRoute><MeetingsPage /></ProtectedRoute>} />

        <Route path="/activities" element={<ProtectedRoute><ActivitiesPage /></ProtectedRoute>} />

        <Route path="/" element={<Navigate to="/auth/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
