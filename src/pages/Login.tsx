import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Activity,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  AlertTriangle,
  KeyRound,
  CheckCircle2,
} from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import { useScanStore } from '../stores/scanStore';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { cn } from '../lib/utils';

const emailSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});
type EmailForm = z.infer<typeof emailSchema>;

const phoneSchema = z.object({
  phone: z.string().regex(/^\d{10}$/, 'Enter a valid 10-digit phone number'),
});
type PhoneForm = z.infer<typeof phoneSchema>;

type Tab = 'email' | 'phone';

export default function Login() {
  const [tab, setTab] = useState<Tab>('email');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [forgotMode, setForgotMode] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);
  const setStep = useScanStore((s) => s.setStep);

  const emailForm = useForm<EmailForm>({
    resolver: zodResolver(emailSchema),
    defaultValues: { email: '', password: '' },
  });

  const phoneForm = useForm<PhoneForm>({
    resolver: zodResolver(phoneSchema),
    defaultValues: { phone: '' },
  });

  const handleEmailLogin = (data: EmailForm) => {
    setLoading(true);
    setTimeout(() => {
      login({ method: 'email', email: data.email, rememberMe });
      setStep('onboarding');
      navigate('/onboarding');
    }, 800);
  };

  const handleSendOtp = (data: PhoneForm) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setOtpSent(true);
    }, 800);
    void data;
  };

  const handleVerifyOtp = () => {
    if (otp.length !== 6) return;
    setLoading(true);
    setTimeout(() => {
      const phone = phoneForm.getValues('phone');
      login({ method: 'phone', phone, rememberMe });
      setStep('onboarding');
      navigate('/onboarding');
    }, 800);
  };

  const handleForgot = () => {
    if (!forgotEmail) return;
    setForgotSent(true);
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Brand Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-950/40 via-background to-background" />
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-accent to-accent-700 flex items-center justify-center shadow-glow">
              <Activity className="w-7 h-7 text-white" />
            </div>
            <div>
              <span className="font-display font-bold text-white text-2xl">OralScan</span>
              <span className="font-display font-bold text-accent text-2xl"> AI</span>
            </div>
          </div>

          <div className="space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-display text-4xl xl:text-5xl font-bold text-white leading-tight"
            >
              AI-Powered Oral Pre-Cancer Screening & Smart Triage
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg text-neutral-400 max-w-md leading-relaxed"
            >
              Early detection saves lives. Upload, analyze, and triage oral lesions with explainable AI — in minutes.
            </motion.p>
            <div className="flex flex-wrap gap-3 pt-2">
              {['Explainable AI', 'GradCAM Heatmaps', 'Risk Scoring', 'Multilingual'].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 rounded-full text-sm font-medium bg-white/5 border border-white/10 text-neutral-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-6 text-sm text-neutral-500">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-success-500" />
              HIPAA-Ready
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-success-500" />
              JWT Secured
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-success-500" />
              Encrypted
            </div>
          </div>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-accent to-accent-700 flex items-center justify-center shadow-glow">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="font-display font-bold text-white text-xl">OralScan</span>
              <span className="font-display font-bold text-accent text-xl"> AI</span>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {forgotMode ? (
              <motion.div
                key="forgot"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="font-display text-2xl font-bold text-white mb-2">Reset Password</h2>
                <p className="text-muted mb-6">Enter your email to receive a reset link.</p>

                {forgotSent ? (
                  <div className="glass-card p-6 text-center space-y-3">
                    <CheckCircle2 className="w-12 h-12 text-success-500 mx-auto" />
                    <p className="text-white font-semibold">Reset link sent!</p>
                    <p className="text-sm text-muted">Check your email for instructions.</p>
                    <Button variant="secondary" className="w-full mt-4" onClick={() => { setForgotMode(false); setForgotSent(false); }}>
                      Back to Login
                    </Button>
                  </div>
                ) : (
                <div className="space-y-4">
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      type="email"
                      placeholder="Email address"
                      className="pl-12"
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                    />
                  </div>
                  <Button className="w-full" size="lg" onClick={handleForgot}>
                    <KeyRound className="w-4 h-4 mr-2" />
                    Send Reset Link
                  </Button>
                  <button
                    onClick={() => setForgotMode(false)}
                    className="w-full text-sm text-muted hover:text-white transition-colors"
                  >
                    Back to Login
                  </button>
                </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="login"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="font-display text-2xl font-bold text-white mb-2">Welcome back</h2>
                <p className="text-muted mb-6">Sign in to your OralScan AI account</p>

                {/* Tabs */}
                <div className="flex gap-1 p-1 rounded-xl bg-card border border-white/[0.06] mb-6">
                  {(['email', 'phone'] as Tab[]).map((t) => (
                    <button
                      key={t}
                      onClick={() => { setTab(t); setOtpSent(false); }}
                      className={cn(
                        'flex-1 h-10 rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-2',
                        tab === t
                          ? 'bg-accent text-white shadow-glow-sm'
                          : 'text-neutral-400 hover:text-white',
                      )}
                    >
                      {t === 'email' ? <Mail className="w-4 h-4" /> : <Phone className="w-4 h-4" />}
                      {t === 'email' ? 'Email' : 'Phone OTP'}
                    </button>
                  ))}
                </div>

                {tab === 'email' ? (
                  <form onSubmit={emailForm.handleSubmit(handleEmailLogin)} className="space-y-4">
                    <div>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                          type="email"
                          placeholder="Email address"
                          className="pl-12"
                          {...emailForm.register('email')}
                        />
                      </div>
                      {emailForm.formState.errors.email && (
                        <p className="text-xs text-accent-400 mt-1.5 ml-1">{emailForm.formState.errors.email.message}</p>
                      )}
                    </div>
                    <div>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Password"
                          className="pl-12 pr-12"
                          {...emailForm.register('password')}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-white"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                      {emailForm.formState.errors.password && (
                        <p className="text-xs text-accent-400 mt-1.5 ml-1">{emailForm.formState.errors.password.message}</p>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <button
                          type="button"
                          onClick={() => setRememberMe(!rememberMe)}
                          className={cn(
                            'w-5 h-5 rounded-md border flex items-center justify-center transition-all',
                            rememberMe ? 'bg-accent border-accent' : 'border-border-light bg-transparent',
                          )}
                        >
                          {rememberMe && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                        </button>
                        <span className="text-sm text-neutral-300">Remember me</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => setForgotMode(true)}
                        className="text-sm text-accent-400 hover:text-accent-300 transition-colors"
                      >
                        Forgot password?
                      </button>
                    </div>
                    <Button type="submit" size="lg" className="w-full" disabled={loading}>
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Signing in...
                        </span>
                      ) : (
                        <>
                          Sign In
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </form>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                          type="tel"
                          placeholder="10-digit phone number"
                          className="pl-12"
                          maxLength={10}
                          disabled={otpSent}
                          {...phoneForm.register('phone')}
                        />
                      </div>
                      {phoneForm.formState.errors.phone && (
                        <p className="text-xs text-accent-400 mt-1.5 ml-1">{phoneForm.formState.errors.phone.message}</p>
                      )}
                    </div>

                    {otpSent && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="space-y-2"
                      >
                        <label className="text-sm text-neutral-300">Enter 6-digit OTP</label>
                        <Input
                          type="text"
                          placeholder="------"
                          className="text-center text-2xl tracking-[0.5em] font-mono"
                          maxLength={6}
                          value={otp}
                          onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                        />
                        <p className="text-xs text-muted">OTP sent to +91 {phoneForm.getValues('phone')}</p>
                      </motion.div>
                    )}

                    {!otpSent ? (
                      <Button
                        size="lg"
                        className="w-full"
                        onClick={() => phoneForm.handleSubmit(handleSendOtp)()}
                        disabled={loading}
                      >
                        {loading ? (
                          <span className="flex items-center gap-2">
                            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Sending OTP...
                          </span>
                        ) : (
                          <>
                            Send OTP
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </>
                        )}
                      </Button>
                    ) : (
                      <Button size="lg" className="w-full" onClick={handleVerifyOtp} disabled={loading || otp.length !== 6}>
                        {loading ? (
                          <span className="flex items-center gap-2">
                            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Verifying...
                          </span>
                        ) : (
                          <>
                            Verify & Sign In
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </>
                        )}
                      </Button>
                    )}
                  </div>
                )}

                {/* Consent */}
                <div className="mt-6 p-4 rounded-xl bg-card border border-white/[0.06]">
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-success-500 mt-0.5 shrink-0" />
                    <p className="text-xs text-muted leading-relaxed">
                      By signing in, you consent to OralScan AI's privacy policy and terms of service. Your data is encrypted and stored securely.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Disclaimer */}
          <div className="mt-6 flex items-start gap-2.5 p-3 rounded-xl bg-accent/5 border border-accent/15">
            <AlertTriangle className="w-4 h-4 text-accent-400 mt-0.5 shrink-0" />
            <p className="text-xs text-accent-300 leading-relaxed">
              OralScan AI is a screening tool, not a diagnostic device. It does not replace professional dental examination.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
