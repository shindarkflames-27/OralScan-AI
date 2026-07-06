import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, LogOut, LayoutDashboard, MessageCircle, ShieldCheck, AlertTriangle } from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';
import { useScanStore } from '../../stores/scanStore';
import { cn } from '../../lib/utils';

const stepFlow = [
  { path: '/onboarding', label: 'Onboarding' },
  { path: '/questionnaire', label: 'Questionnaire' },
  { path: '/capture', label: 'Images' },
  { path: '/analysis', label: 'Analysis' },
  { path: '/report', label: 'Report' },
  { path: '/dashboard', label: 'Dashboard' },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const logout = useAuthStore((s) => s.logout);
  const resetScan = useScanStore((s) => s.resetScan);
  const currentReport = useScanStore((s) => s.currentReport);

  const activeIndex = stepFlow.findIndex((s) => location.pathname.startsWith(s.path));

  const handleLogout = () => {
    logout();
    resetScan();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Disclaimer Banner */}
      <div className="bg-accent/10 border-b border-accent/20 px-4 py-2">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs text-accent-300">
          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
          <p className="leading-tight">
            OralScan AI is an AI-assisted oral pre-cancer screening and triage platform. It does not diagnose oral cancer or replace examination by a qualified dentist or oral medicine specialist.
          </p>
        </div>
      </div>

      {/* Top Nav */}
      <header className="border-b border-white/[0.06] bg-card/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/dashboard" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent to-accent-700 flex items-center justify-center shadow-glow-sm group-hover:shadow-glow transition-all">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <span className="font-display font-bold text-white text-lg leading-none">OralScan</span>
              <span className="font-display font-bold text-accent text-lg leading-none"> AI</span>
            </div>
          </Link>

          {/* Step Progress */}
          {activeIndex >= 0 && (
            <div className="hidden md:flex items-center gap-1">
              {stepFlow.map((step, i) => (
                <div key={step.path} className="flex items-center">
                  <div
                    className={cn(
                      'h-1.5 rounded-full transition-all duration-500',
                      i === activeIndex ? 'w-12 bg-accent' : i < activeIndex ? 'w-6 bg-accent/40' : 'w-6 bg-white/10',
                    )}
                  />
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2">
            {currentReport && (
              <Link
                to="/chatbot"
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-neutral-300 hover:text-white hover:bg-white/5 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span className="hidden sm:inline">AI Assistant</span>
              </Link>
            )}
            {currentReport && (
              <Link
                to="/dashboard"
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-neutral-300 hover:text-white hover:bg-white/5 transition-all"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span className="hidden sm:inline">Dashboard</span>
              </Link>
            )}
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-neutral-400">
              <ShieldCheck className="w-4 h-4 text-success-500" />
              <span className="hidden sm:inline">Secure</span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-neutral-400 hover:text-accent-400 hover:bg-accent/5 transition-all"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="h-full"
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
}
