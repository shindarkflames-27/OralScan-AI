import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Phone,
  Calendar,
  Users,
  MapPin,
  Check,
  ArrowRight,
  ArrowLeft,
  Edit3,
  Search,
  ChevronDown,
  Fingerprint,
} from 'lucide-react';
import { useScanStore } from '../stores/scanStore';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { cn, generateId, formatDateTime } from '../lib/utils';
import type { Gender } from '../types';

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu', 'Delhi',
  'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry',
];

const TOTAL_STEPS = 5;

export default function Onboarding() {
  const navigate = useNavigate();
  const { profile, updateProfile, setStep, onboardingStep, setOnboardingStep } = useScanStore();
  const [showSummary, setShowSummary] = useState(false);
  const [editing, setEditing] = useState(false);
  const [stateSearch, setStateSearch] = useState('');
  const [stateOpen, setStateOpen] = useState(false);

  const step = onboardingStep;

  const canProceed = () => {
    switch (step) {
      case 0: return (profile.fullName?.trim().length ?? 0) >= 2;
      case 1: return /^\d{10}$/.test(profile.phone ?? '');
      case 2: return profile.age !== undefined && profile.age >= 18 && profile.age <= 120;
      case 3: return !!profile.gender;
      case 4: return !!profile.state;
      default: return false;
    }
  };

  const handleNext = () => {
    if (step < TOTAL_STEPS - 1) {
      setOnboardingStep(step + 1);
    } else {
      if (!profile.patientId) {
        updateProfile({ patientId: generateId('PT'), createdAt: new Date().toISOString() });
      }
      setShowSummary(true);
    }
  };

  const handlePrev = () => {
    if (step > 0) setOnboardingStep(step - 1);
  };

  const handleConfirm = () => {
    setStep('questionnaire');
    navigate('/questionnaire');
  };

  const filteredStates = INDIAN_STATES.filter((s) =>
    s.toLowerCase().includes(stateSearch.toLowerCase()),
  );

  const stepConfig = [
    { icon: User, title: 'What is your full name?', subtitle: 'Enter your legal name as it appears on your ID' },
    { icon: Phone, title: 'What is your phone number?', subtitle: 'We use this for follow-up reminders' },
    { icon: Calendar, title: 'How old are you?', subtitle: 'You must be 18 or older to use OralScan AI' },
    { icon: Users, title: 'What is your gender?', subtitle: 'This helps personalize your screening' },
    { icon: MapPin, title: 'Which state are you from?', subtitle: 'For regional hospital recommendations' },
  ];

  if (showSummary && profile.patientId) {
    return (
      <div className="min-h-[calc(100vh-7rem)] flex items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-2xl"
        >
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1, type: 'spring' }}
              className="w-16 h-16 rounded-2xl bg-success-600/20 border border-success-600/30 flex items-center justify-center mx-auto mb-4"
            >
              <Check className="w-8 h-8 text-success-500" />
            </motion.div>
            <h1 className="font-display text-3xl font-bold text-white mb-2">Patient Profile Created</h1>
            <p className="text-muted">Please review your information before continuing</p>
          </div>

          <Card className="overflow-hidden">
            <div className="bg-gradient-to-r from-accent/10 to-transparent p-6 border-b border-white/[0.06]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-accent/20 border border-accent/30 flex items-center justify-center">
                    <Fingerprint className="w-6 h-6 text-accent-400" />
                  </div>
                  <div>
                    <p className="text-xs text-muted uppercase tracking-wider">Patient ID</p>
                    <p className="font-mono font-bold text-white text-lg">{profile.patientId}</p>
                  </div>
                </div>
                <Badge variant="accent">Active</Badge>
              </div>
            </div>

            <CardContent className="p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: 'Full Name', value: profile.fullName, icon: User },
                  { label: 'Phone', value: `+91 ${profile.phone}`, icon: Phone },
                  { label: 'Age', value: `${profile.age} years`, icon: Calendar },
                  { label: 'Gender', value: profile.gender, icon: Users },
                  { label: 'State', value: profile.state, icon: MapPin },
                  { label: 'Date & Time', value: formatDateTime(new Date(profile.createdAt ?? Date.now())), icon: Calendar },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-neutral-400" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-muted uppercase tracking-wider">{item.label}</p>
                      <p className="text-white font-semibold truncate">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {editing && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-4 space-y-3"
                >
                  <Input
                    placeholder="Full Name"
                    value={profile.fullName ?? ''}
                    onChange={(e) => updateProfile({ fullName: e.target.value })}
                  />
                  <Input
                    placeholder="Phone (10 digits)"
                    maxLength={10}
                    value={profile.phone ?? ''}
                    onChange={(e) => updateProfile({ phone: e.target.value.replace(/\D/g, '') })}
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <Input
                      type="number"
                      placeholder="Age"
                      value={profile.age ?? ''}
                      onChange={(e) => updateProfile({ age: parseInt(e.target.value) || undefined })}
                    />
                    <select
                      className="h-12 px-4 rounded-xl bg-neutral-100 text-neutral-900 border border-neutral-200 focus:outline-none focus:border-accent"
                      value={profile.gender ?? ''}
                      onChange={(e) => updateProfile({ gender: e.target.value as Gender })}
                    >
                      <option value="">Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </motion.div>
              )}
            </CardContent>

            <div className="p-6 pt-0 flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setEditing(!editing)}
              >
                <Edit3 className="w-4 h-4 mr-2" />
                {editing ? 'Done Editing' : 'Edit Details'}
              </Button>
              <Button className="flex-1" size="lg" onClick={handleConfirm}>
                Continue to Questionnaire
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    );
  }

  const current = stepConfig[step];
  const Icon = current.icon;

  return (
    <div className="min-h-[calc(100vh-7rem)] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-xl">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-muted font-medium">Step {step + 1} of {TOTAL_STEPS}</span>
            <span className="text-sm text-accent-400 font-semibold">{Math.round(((step + 1) / TOTAL_STEPS) * 100)}%</span>
          </div>
          <div className="h-2 rounded-full bg-white/5 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-accent to-accent-600 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${((step + 1) / TOTAL_STEPS) * 100}%` }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            />
          </div>
        </div>

        <Card className="p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
            >
              <div className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-6">
                <Icon className="w-7 h-7 text-accent-400" />
              </div>
              <h2 className="font-display text-2xl font-bold text-white mb-2">{current.title}</h2>
              <p className="text-muted mb-6">{current.subtitle}</p>

              {/* Step Content */}
              {step === 0 && (
                <Input
                  placeholder="e.g. Rajesh Kumar"
                  className="h-14 text-lg"
                  value={profile.fullName ?? ''}
                  onChange={(e) => updateProfile({ fullName: e.target.value })}
                  autoFocus
                />
              )}

              {step === 1 && (
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-1 text-muted-foreground">
                    <span className="text-sm font-medium">+91</span>
                  </div>
                  <Input
                    type="tel"
                    placeholder="9876543210"
                    className="pl-16 h-14 text-lg font-mono tracking-wider"
                    maxLength={10}
                    value={profile.phone ?? ''}
                    onChange={(e) => updateProfile({ phone: e.target.value.replace(/\D/g, '') })}
                    autoFocus
                  />
                  {/^\d{10}$/.test(profile.phone ?? '') && (
                    <Check className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-success-500" />
                  )}
                </div>
              )}

              {step === 2 && (
                <div>
                  <Input
                    type="number"
                    placeholder="e.g. 35"
                    className="h-14 text-lg"
                    value={profile.age ?? ''}
                    onChange={(e) => {
                      const val = parseInt(e.target.value);
                      updateProfile({ age: isNaN(val) ? undefined : val });
                    }}
                    autoFocus
                  />
                  {profile.age !== undefined && (profile.age < 18 || profile.age > 120) && (
                    <p className="text-xs text-accent-400 mt-2">Age must be between 18 and 120</p>
                  )}
                </div>
              )}

              {step === 3 && (
                <div className="grid grid-cols-3 gap-3">
                  {(['Male', 'Female', 'Other'] as Gender[]).map((g) => (
                    <button
                      key={g}
                      onClick={() => updateProfile({ gender: g })}
                      className={cn(
                        'h-20 rounded-xl border-2 transition-all duration-200 flex flex-col items-center justify-center gap-2',
                        profile.gender === g
                          ? 'border-accent bg-accent/10 text-white'
                          : 'border-white/[0.06] bg-white/[0.02] text-neutral-400 hover:border-white/20 hover:text-white',
                      )}
                    >
                      <Users className="w-6 h-6" />
                      <span className="font-semibold text-sm">{g}</span>
                    </button>
                  ))}
                </div>
              )}

              {step === 4 && (
                <div className="relative">
                  <button
                    onClick={() => setStateOpen(!stateOpen)}
                    className="w-full h-14 px-4 rounded-xl bg-neutral-100 text-neutral-900 text-left border border-neutral-200 flex items-center justify-between"
                  >
                    <span className={cn(profile.state ? 'text-white' : 'text-muted-foreground')}>
                      {profile.state || 'Select your state...'}
                    </span>
                    <ChevronDown className={cn('w-5 h-5 text-muted-foreground transition-transform', stateOpen && 'rotate-180')} />
                  </button>
                  {stateOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute top-full mt-2 w-full glass-card rounded-xl border border-white/[0.08] shadow-card-hover z-50 max-h-64 overflow-hidden"
                    >
                      <div className="p-3 border-b border-white/[0.06]">
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <input
                            autoFocus
                            placeholder="Search states..."
                            className="w-full h-10 pl-10 pr-3 rounded-lg bg-neutral-100 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-accent/20"
                            value={stateSearch}
                            onChange={(e) => setStateSearch(e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="max-h-48 overflow-y-auto no-scrollbar">
                        {filteredStates.map((s) => (
                          <button
                            key={s}
                            onClick={() => {
                              updateProfile({ state: s });
                              setStateOpen(false);
                              setStateSearch('');
                            }}
                            className="w-full px-4 py-3 text-left text-sm text-neutral-300 hover:bg-white/5 hover:text-white transition-colors flex items-center justify-between"
                          >
                            {s}
                            {profile.state === s && <Check className="w-4 h-4 text-accent-400" />}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex gap-3 mt-8">
            {step > 0 && (
              <Button variant="outline" size="lg" onClick={handlePrev}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>
            )}
            <Button
              size="lg"
              className="flex-1"
              onClick={handleNext}
              disabled={!canProceed()}
            >
              {step === TOTAL_STEPS - 1 ? 'Create Profile' : 'Next'}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </Card>

        <p className="text-center text-xs text-muted mt-4">
          Your answers are saved automatically and securely.
        </p>
      </div>
    </div>
  );
}
