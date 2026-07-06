import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Cigarette,
  Wine,
  AlertCircle,
  Hand,
  StickyNote,
  ArrowRight,
  ArrowLeft,
  Check,
  X,
  HelpCircle,
  Loader2,
} from 'lucide-react';
import { useScanStore } from '../stores/scanStore';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { cn } from '../lib/utils';
import type { SmokingUse } from '../types';

const QUESTIONS = [
  'tobacco',
  'smoking',
  'alcohol',
  'pain',
  'trismus',
  'notes',
] as const;

const TOTAL = QUESTIONS.length;

export default function Questionnaire() {
  const navigate = useNavigate();
  const { questionnaire, updateQuestionnaire, setStep: setFlowStep } = useScanStore();
  const [step, setStep] = useState(0);

  const handleNext = () => {
    if (step < TOTAL - 1) {
      setStep(step + 1);
    } else {
      setFlowStep('images');
      navigate('/capture');
    }
  };

  const handlePrev = () => {
    if (step > 0) setStep(step - 1);
  };

  const canProceed = () => {
    const q = questionnaire;
    switch (QUESTIONS[step]) {
      case 'tobacco':
        if (q.tobacco.consumes) {
          return !!(q.tobacco.years && q.tobacco.timesPerDay && q.tobacco.preferredProduct && q.tobacco.sideUsed);
        }
        return true;
      case 'smoking':
        if (q.smoking.type !== 'No') {
          return !!(q.smoking.years && q.smoking.quantityPerDay !== undefined && q.smoking.quitAttempts !== undefined);
        }
        return true;
      case 'alcohol':
        if (q.alcohol.consumes) {
          return !!(q.alcohol.years && q.alcohol.timesPerWeek);
        }
        return true;
      case 'pain':
        return true;
      case 'trismus':
        return q.threeFingerTest !== 'Not Sure' || true;
      case 'notes':
        return true;
      default:
        return false;
    }
  };

  const questionConfig = [
    {
      icon: Cigarette,
      title: 'Do you consume chewable tobacco?',
      subtitle: 'Examples: Gutka, Khaini, Betel Nut, Pan Masala',
    },
    {
      icon: Cigarette,
      title: 'Do you smoke?',
      subtitle: 'Cigarettes, Beedis, or both',
    },
    {
      icon: Wine,
      title: 'Do you consume alcohol?',
      subtitle: 'Including beer, wine, and spirits',
    },
    {
      icon: AlertCircle,
      title: 'Do you experience pain while opening your mouth?',
      subtitle: 'Any discomfort or restricted sensation',
    },
    {
      icon: Hand,
      title: 'Three Finger Trismus Test',
      subtitle: 'Can you comfortably fit three fingers vertically between your teeth?',
    },
    {
      icon: StickyNote,
      title: 'Optional Notes',
      subtitle: 'Any additional symptoms or concerns you want to share',
    },
  ];

  const current = questionConfig[step];
  const Icon = current.icon;

  return (
    <div className="min-h-[calc(100vh-7rem)] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-2xl">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-muted font-medium">
              Clinical Questionnaire • {step + 1} of {TOTAL}
            </span>
            <span className="text-sm text-accent-400 font-semibold">
              {Math.round(((step + 1) / TOTAL) * 100)}%
            </span>
          </div>
          <div className="h-2 rounded-full bg-white/5 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-accent to-accent-600 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${((step + 1) / TOTAL) * 100}%` }}
              transition={{ duration: 0.4 }}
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

              {/* TOBACCO */}
              {QUESTIONS[step] === 'tobacco' && (
                <div className="space-y-4">
                  <YesNo
                    value={questionnaire.tobacco.consumes}
                    onChange={(v) => updateQuestionnaire({ tobacco: { ...questionnaire.tobacco, consumes: v } })}
                  />
                  {questionnaire.tobacco.consumes && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="space-y-4 pt-2"
                    >
                      <div className="grid grid-cols-2 gap-3">
                        <Field label="Years of use">
                          <Input
                            type="number"
                            placeholder="e.g. 5"
                            value={questionnaire.tobacco.years ?? ''}
                            onChange={(e) => updateQuestionnaire({ tobacco: { ...questionnaire.tobacco, years: parseInt(e.target.value) || undefined } })}
                          />
                        </Field>
                        <Field label="Times per day">
                          <Input
                            type="number"
                            placeholder="e.g. 3"
                            value={questionnaire.tobacco.timesPerDay ?? ''}
                            onChange={(e) => updateQuestionnaire({ tobacco: { ...questionnaire.tobacco, timesPerDay: parseInt(e.target.value) || undefined } })}
                          />
                        </Field>
                      </div>
                      <Field label="Preferred product">
                        <select
                          className="w-full h-12 px-4 rounded-xl bg-neutral-100 text-neutral-900 border border-neutral-200 focus:outline-none focus:border-accent"
                          value={questionnaire.tobacco.preferredProduct ?? ''}
                          onChange={(e) => updateQuestionnaire({ tobacco: { ...questionnaire.tobacco, preferredProduct: e.target.value } })}
                        >
                          <option value="">Select product</option>
                          <option value="Gutka">Gutka</option>
                          <option value="Khaini">Khaini</option>
                          <option value="Betel Nut">Betel Nut</option>
                          <option value="Pan Masala">Pan Masala</option>
                          <option value="Other">Other</option>
                        </select>
                      </Field>
                      <Field label="Side used">
                        <div className="grid grid-cols-3 gap-2">
                          {['Left', 'Right', 'Both'].map((s) => (
                            <button
                              key={s}
                              onClick={() => updateQuestionnaire({ tobacco: { ...questionnaire.tobacco, sideUsed: s } })}
                              className={cn(
                                'h-11 rounded-xl border-2 text-sm font-semibold transition-all',
                                questionnaire.tobacco.sideUsed === s
                                  ? 'border-accent bg-accent/10 text-white'
                                  : 'border-white/[0.06] text-neutral-400 hover:text-white',
                              )}
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      </Field>
                    </motion.div>
                  )}
                </div>
              )}

              {/* SMOKING */}
              {QUESTIONS[step] === 'smoking' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {(['No', 'Cigarette', 'Beedi', 'Both'] as SmokingUse['type'][]).map((t) => (
                      <button
                        key={t}
                        onClick={() => updateQuestionnaire({ smoking: { ...questionnaire.smoking, type: t } })}
                        className={cn(
                          'h-14 rounded-xl border-2 text-sm font-semibold transition-all',
                          questionnaire.smoking.type === t
                            ? 'border-accent bg-accent/10 text-white'
                            : 'border-white/[0.06] text-neutral-400 hover:text-white',
                        )}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                  {questionnaire.smoking.type !== 'No' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="space-y-4 pt-2"
                    >
                      <div className="grid grid-cols-2 gap-3">
                        <Field label="Years smoking">
                          <Input
                            type="number"
                            placeholder="e.g. 10"
                            value={questionnaire.smoking.years ?? ''}
                            onChange={(e) => updateQuestionnaire({ smoking: { ...questionnaire.smoking, years: parseInt(e.target.value) || undefined } })}
                          />
                        </Field>
                        <Field label="Quantity per day">
                          <Input
                            type="number"
                            placeholder="e.g. 5"
                            value={questionnaire.smoking.quantityPerDay ?? ''}
                            onChange={(e) => updateQuestionnaire({ smoking: { ...questionnaire.smoking, quantityPerDay: parseInt(e.target.value) || undefined } })}
                          />
                        </Field>
                      </div>
                      <Field label="Quit attempts">
                        <Input
                          type="number"
                          placeholder="e.g. 2"
                          value={questionnaire.smoking.quitAttempts ?? ''}
                          onChange={(e) => updateQuestionnaire({ smoking: { ...questionnaire.smoking, quitAttempts: parseInt(e.target.value) || undefined } })}
                        />
                      </Field>
                    </motion.div>
                  )}
                </div>
              )}

              {/* ALCOHOL */}
              {QUESTIONS[step] === 'alcohol' && (
                <div className="space-y-4">
                  <YesNo
                    value={questionnaire.alcohol.consumes}
                    onChange={(v) => updateQuestionnaire({ alcohol: { ...questionnaire.alcohol, consumes: v } })}
                  />
                  {questionnaire.alcohol.consumes && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="space-y-4 pt-2"
                    >
                      <div className="grid grid-cols-2 gap-3">
                        <Field label="Years of consumption">
                          <Input
                            type="number"
                            placeholder="e.g. 8"
                            value={questionnaire.alcohol.years ?? ''}
                            onChange={(e) => updateQuestionnaire({ alcohol: { ...questionnaire.alcohol, years: parseInt(e.target.value) || undefined } })}
                          />
                        </Field>
                        <Field label="Times per week">
                          <Input
                            type="number"
                            placeholder="e.g. 3"
                            value={questionnaire.alcohol.timesPerWeek ?? ''}
                            onChange={(e) => updateQuestionnaire({ alcohol: { ...questionnaire.alcohol, timesPerWeek: parseInt(e.target.value) || undefined } })}
                          />
                        </Field>
                      </div>
                    </motion.div>
                  )}
                </div>
              )}

              {/* PAIN */}
              {QUESTIONS[step] === 'pain' && (
                <YesNo
                  value={questionnaire.painOpeningMouth}
                  onChange={(v) => updateQuestionnaire({ painOpeningMouth: v })}
                />
              )}

              {/* TRISMUS */}
              {QUESTIONS[step] === 'trismus' && (
                <div>
                  {/* Medical Illustration */}
                  <div className="mb-6 p-6 rounded-2xl bg-gradient-to-br from-white/[0.03] to-transparent border border-white/[0.06]">
                    <svg viewBox="0 0 200 120" className="w-full max-w-xs mx-auto">
                      {/* Face outline */}
                      <ellipse cx="100" cy="60" rx="55" ry="50" fill="none" stroke="#404040" strokeWidth="2" />
                      {/* Mouth */}
                      <ellipse cx="100" cy="70" rx="30" ry="8" fill="#1a1a1a" stroke="#525252" strokeWidth="1.5" />
                      {/* Three fingers */}
                      <rect x="88" y="55" width="6" height="30" rx="3" fill="#e11d2a" opacity="0.8" />
                      <rect x="97" y="53" width="6" height="32" rx="3" fill="#e11d2a" opacity="0.9" />
                      <rect x="106" y="55" width="6" height="30" rx="3" fill="#e11d2a" opacity="0.8" />
                      {/* Labels */}
                      <text x="100" y="105" textAnchor="middle" fill="#a3a3a3" fontSize="8" fontFamily="sans-serif">
                        Three fingers between teeth
                      </text>
                    </svg>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { val: 'Yes' as const, icon: Check, color: 'success' },
                      { val: 'No' as const, icon: X, color: 'danger' },
                      { val: 'Not Sure' as const, icon: HelpCircle, color: 'warning' },
                    ].map((opt) => (
                      <button
                        key={opt.val}
                        onClick={() => updateQuestionnaire({ threeFingerTest: opt.val })}
                        className={cn(
                          'h-20 rounded-xl border-2 transition-all flex flex-col items-center justify-center gap-2',
                          questionnaire.threeFingerTest === opt.val
                            ? 'border-accent bg-accent/10 text-white'
                            : 'border-white/[0.06] bg-white/[0.02] text-neutral-400 hover:text-white',
                        )}
                      >
                        <opt.icon className="w-6 h-6" />
                        <span className="font-semibold text-sm">{opt.val}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* NOTES */}
              {QUESTIONS[step] === 'notes' && (
                <div>
                  <Textarea
                    rows={6}
                    placeholder="e.g. I've noticed a white patch on my left cheek for the past 2 months. It doesn't hurt but hasn't gone away..."
                    value={questionnaire.notes}
                    onChange={(e) => updateQuestionnaire({ notes: e.target.value })}
                  />
                  <p className="text-xs text-muted mt-2">This field is optional. Skip if you have nothing to add.</p>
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
            <Button size="lg" className="flex-1" onClick={handleNext} disabled={!canProceed()}>
              {step === TOTAL - 1 ? 'Continue to Image Capture' : 'Next'}
              {step === TOTAL - 1 ? <ArrowRight className="w-4 h-4 ml-2" /> : <ArrowRight className="w-4 h-4 ml-2" />}
            </Button>
          </div>
        </Card>

        <div className="flex items-center justify-center gap-2 mt-4">
          <Loader2 className="w-3.5 h-3.5 text-muted animate-spin" />
          <p className="text-xs text-muted">Answers are auto-saved securely</p>
        </div>
      </div>
    </div>
  );
}

function YesNo({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <button
        onClick={() => onChange(true)}
        className={cn(
          'h-16 rounded-xl border-2 transition-all flex items-center justify-center gap-2 font-bold text-lg',
          value
            ? 'border-accent bg-accent/10 text-white shadow-glow-sm'
            : 'border-white/[0.06] text-neutral-400 hover:text-white',
        )}
      >
        <Check className="w-5 h-5" />
        YES
      </button>
      <button
        onClick={() => onChange(false)}
        className={cn(
          'h-16 rounded-xl border-2 transition-all flex items-center justify-center gap-2 font-bold text-lg',
          !value
            ? 'border-accent bg-accent/10 text-white shadow-glow-sm'
            : 'border-white/[0.06] text-neutral-400 hover:text-white',
        )}
      >
        <X className="w-5 h-5" />
        NO
      </button>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm text-neutral-300 mb-1.5 font-medium">{label}</label>
      {children}
    </div>
  );
}
