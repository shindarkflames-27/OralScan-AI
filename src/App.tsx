import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useAuthStore } from './stores/authStore';
import { useScanStore } from './stores/scanStore';
import Login from './pages/Login';
import Onboarding from './pages/Onboarding';
import Questionnaire from './pages/Questionnaire';
import ImageCapture from './pages/ImageCapture';
import Analysis from './pages/Analysis';
import Report from './pages/Report';
import Dashboard from './pages/Dashboard';
import Chatbot from './pages/Chatbot';
import AppLayout from './components/layout/AppLayout';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

function FlowRoute({ children }: { children: React.ReactNode }) {
  const step = useScanStore((s) => s.step);
  void children;
  const stepRoutes: Record<string, string> = {
    onboarding: '/onboarding',
    questionnaire: '/questionnaire',
    images: '/capture',
    analysis: '/analysis',
    report: '/report',
    dashboard: '/dashboard',
  };
  return <Navigate to={stepRoutes[step] || '/onboarding'} replace />;
}

function AppRoutes() {
  return (
    <AnimatePresence mode="wait">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/onboarding"
          element={
            <ProtectedRoute>
              <AppLayout>
                <Onboarding />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/questionnaire"
          element={
            <ProtectedRoute>
              <AppLayout>
                <Questionnaire />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/capture"
          element={
            <ProtectedRoute>
              <AppLayout>
                <ImageCapture />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/analysis"
          element={
            <ProtectedRoute>
              <AppLayout>
                <Analysis />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/report"
          element={
            <ProtectedRoute>
              <AppLayout>
                <Report />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <AppLayout>
                <Dashboard />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/chatbot"
          element={
            <ProtectedRoute>
              <AppLayout>
                <Chatbot />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<FlowRoute><></></FlowRoute>} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
