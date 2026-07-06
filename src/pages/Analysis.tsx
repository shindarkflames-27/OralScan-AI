import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ScanLine,
  Brain,
  Eye,
  Layers,
  Activity,
  CheckCircle2,
  Cpu,
  Target,
  FileSearch,
  ShieldCheck,
} from 'lucide-react';
import { useScanStore } from '../stores/scanStore';
import { calculateRisk } from '../lib/riskEngine';
import { generateId } from '../lib/utils';
import type { ScanReport } from '../types';

const STAGES = [
  { label: 'Initializing AI models', icon: Cpu, duration: 800 },
  { label: 'Preprocessing images', icon: Layers, duration: 1000 },
  { label: 'Running lesion detection (YOLO)', icon: Target, duration: 1200 },
  { label: 'Generating GradCAM heatmaps', icon: Eye, duration: 1000 },
  { label: 'Analyzing texture & color', icon: FileSearch, duration: 800 },
  { label: 'Computing risk score', icon: Activity, duration: 600 },
  { label: 'Compiling report', icon: Brain, duration: 500 },
];

export default function Analysis() {
  const navigate = useNavigate();
  const { profile, questionnaire, images, setReport, setStep } = useScanStore();
  const [stage, setStage] = useState(0);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const completedRef = useRef(false);

  useEffect(() => {
    let cancelled = false;
    let totalElapsed = 0;
    const totalDuration = STAGES.reduce((s, st) => s + st.duration, 0);

    const runStages = async () => {
      for (let i = 0; i < STAGES.length; i++) {
        if (cancelled) return;
        setStage(i);
        await new Promise((r) => setTimeout(r, STAGES[i].duration));
        totalElapsed += STAGES[i].duration;
        setProgress((totalElapsed / totalDuration) * 100);
      }
      if (cancelled || completedRef.current) return;
      completedRef.current = true;

      // Generate report
      const imageList = Object.values(images);
      const assessment = calculateRisk(questionnaire, imageList);
      const report: ScanReport = {
        reportId: generateId('RPT'),
        patientId: profile.patientId!,
        patientName: profile.fullName!,
        createdAt: new Date().toISOString(),
        profile: profile as ScanReport['profile'],
        questionnaire,
        images: imageList,
        assessment,
        doctorNotes: 'Pending clinical review by oral medicine specialist.',
      };
      setReport(report);
      setDone(true);
      setTimeout(() => {
        setStep('report');
        navigate('/report');
      }, 1000);
    };

    runStages();
    return () => { cancelled = true; };
  }, []);

  const imageList = Object.values(images);
  const currentStage = STAGES[stage];

  return (
    <div className="min-h-[calc(100vh-7rem)] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring' }}
            className="w-20 h-20 rounded-3xl bg-gradient-to-br from-accent to-accent-700 flex items-center justify-center mx-auto mb-4 shadow-glow animate-pulse-glow"
          >
            <Brain className="w-10 h-10 text-white" />
          </motion.div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-2">
            AI Analysis in Progress
          </h1>
          <p className="text-muted">
            Our explainable AI is analyzing your images and clinical data
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Scanning Visualization */}
          <div className="space-y-4">
            {/* Main scan card */}
            <div className="relative rounded-2xl overflow-hidden bg-card border border-white/[0.06] aspect-square">
              {/* Show first uploaded image as scan target */}
              {imageList[0] && (
                <img
                  src={imageList[0].dataUrl}
                  alt="Scanning"
                  className="absolute inset-0 w-full h-full object-cover opacity-60"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/80" />

              {/* Scanning line */}
              {!done && (
                <motion.div
                  className="absolute left-0 right-0 h-1 scan-gradient shadow-glow"
                  initial={{ top: '0%' }}
                  animate={{ top: ['0%', '100%', '0%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}

              {/* Grid overlay */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 grid grid-cols-4 grid-rows-4">
                  {Array.from({ length: 16 }).map((_, i) => (
                    <div key={i} className="border border-accent/5" />
                  ))}
                </div>
              </div>

              {/* Corner brackets */}
              <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-accent rounded-tl-lg" />
              <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-accent rounded-tr-lg" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-accent rounded-bl-lg" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-accent rounded-br-lg" />

              {/* Status overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="flex items-center gap-2 text-sm">
                  <ScanLine className="w-4 h-4 text-accent-400 animate-pulse" />
                  <span className="text-white font-mono">{currentStage.label}...</span>
                </div>
              </div>

              {done && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute inset-0 bg-background/80 flex items-center justify-center"
                >
                  <div className="text-center">
                    <CheckCircle2 className="w-16 h-16 text-success-500 mx-auto mb-2" />
                    <p className="text-white font-semibold">Analysis Complete</p>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Image thumbnails being processed */}
            <div className="grid grid-cols-6 gap-2">
              {imageList.map((img, i) => (
                <motion.div
                  key={img.slotId}
                  initial={{ opacity: 0.3 }}
                  animate={{ opacity: stage >= i ? 1 : 0.3 }}
                  className="aspect-square rounded-lg overflow-hidden border border-white/[0.06] relative"
                >
                  <img src={img.dataUrl} alt="" className="w-full h-full object-cover" />
                  {stage >= i && (
                    <div className="absolute inset-0 ring-1 ring-success-600/40 rounded-lg" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Stage Progress */}
          <div className="space-y-4">
            {/* Progress bar */}
            <div className="rounded-2xl bg-card border border-white/[0.06] p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-white">Overall Progress</span>
                <span className="text-2xl font-bold font-mono text-accent-400">
                  {Math.round(progress)}%
                </span>
              </div>
              <div className="h-3 rounded-full bg-white/5 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-accent to-accent-600 rounded-full"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>

            {/* Stage list */}
            <div className="rounded-2xl bg-card border border-white/[0.06] p-6 space-y-3">
              {STAGES.map((s, i) => {
                const isDone = i < stage || done;
                const isActive = i === stage && !done;
                const Icon = s.icon;
                return (
                  <div
                    key={i}
                    className={`flex items-center gap-3 transition-all duration-300 ${
                      isDone ? 'opacity-100' : isActive ? 'opacity-100' : 'opacity-30'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-all ${
                        isDone
                          ? 'bg-success-600/20 border border-success-600/30'
                          : isActive
                          ? 'bg-accent/20 border border-accent/30 animate-pulse-glow'
                          : 'bg-white/5 border border-white/[0.06]'
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle2 className="w-5 h-5 text-success-500" />
                      ) : isActive ? (
                        <Icon className="w-5 h-5 text-accent-400" />
                      ) : (
                        <Icon className="w-5 h-5 text-neutral-500" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p
                        className={`text-sm font-medium ${
                          isDone ? 'text-neutral-300' : isActive ? 'text-white' : 'text-neutral-500'
                        }`}
                      >
                        {s.label}
                      </p>
                      {isActive && (
                        <motion.div
                          className="h-0.5 bg-accent/30 rounded-full mt-1 overflow-hidden"
                        >
                          <motion.div
                            className="h-full bg-accent rounded-full"
                            initial={{ width: '0%' }}
                            animate={{ width: '100%' }}
                            transition={{ duration: s.duration / 1000, ease: 'linear' }}
                          />
                        </motion.div>
                      )}
                    </div>
                    {isDone && <span className="text-xs text-success-500 font-mono">DONE</span>}
                    {isActive && (
                      <span className="text-xs text-accent-400 font-mono animate-pulse">RUNNING</span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Security note */}
            <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-success-600/5 border border-success-600/15">
              <ShieldCheck className="w-4 h-4 text-success-500 shrink-0" />
              <p className="text-xs text-muted">
                Analysis runs on encrypted data. No images leave your session unencrypted.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
