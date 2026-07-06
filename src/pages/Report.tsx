import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import QRCode from 'qrcode';
import {
  FileText,
  Download,
  Printer,
  Share2,
  User,
  Activity,
  Cigarette,
  Wine,
  Hand,
  AlertTriangle,
  Image as ImageIcon,
  Brain,
  Target,
  Lightbulb,
  Building2,
  Stethoscope,
  ArrowRight,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { useScanStore } from '../stores/scanStore';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { cn, formatDateTime } from '../lib/utils';
import type { RiskLevel } from '../types';

const RISK_COLORS: Record<RiskLevel, { bg: string; text: string; border: string; bar: string }> = {
  Low: { bg: 'bg-success-600/10', text: 'text-success-500', border: 'border-success-600/30', bar: 'from-success-600 to-success-500' },
  Moderate: { bg: 'bg-warning/10', text: 'text-warning', border: 'border-warning/30', bar: 'from-warning to-yellow-500' },
  High: { bg: 'bg-orange-500/10', text: 'text-orange-400', border: 'border-orange-500/30', bar: 'from-orange-500 to-accent' },
  Critical: { bg: 'bg-accent/10', text: 'text-accent-400', border: 'border-accent/30', bar: 'from-accent to-accent-700' },
};

export default function Report() {
  const navigate = useNavigate();
  const { currentReport, setStep } = useScanStore();
  const [qrUrl, setQrUrl] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!currentReport) {
      navigate('/dashboard');
      return;
    }
    const qrData = JSON.stringify({
      reportId: currentReport.reportId,
      patientId: currentReport.patientId,
      risk: currentReport.assessment.level,
      date: currentReport.createdAt,
    });
    QRCode.toDataURL(qrData, { width: 200, margin: 1, color: { dark: '#e11d2a', light: '#090909' } })
      .then(setQrUrl)
      .catch(() => {});
  }, [currentReport]);

  if (!currentReport) return null;

  const { profile, questionnaire, assessment, images, reportId, createdAt } = currentReport;
  const riskColor = RISK_COLORS[assessment.level];

  const handleDownload = () => {
    window.print();
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'OralScan AI Report',
          text: `OralScan AI Screening Report - Risk: ${assessment.level}`,
          url: window.location.href,
        });
      } catch {}
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const handleGoToDashboard = () => {
    setStep('dashboard');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-[calc(100vh-7rem)] p-4 sm:p-6 max-w-5xl mx-auto">
      {/* Report Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <FileText className="w-5 h-5 text-accent-400" />
              <span className="text-sm font-semibold text-accent-400 uppercase tracking-wider">Screening Report</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">AI Analysis Report</h1>
            <p className="text-muted mt-1 font-mono text-sm">{reportId} • {formatDateTime(new Date(createdAt))}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleDownload}>
              <Download className="w-4 h-4 mr-2" />
              PDF
            </Button>
            <Button variant="outline" size="sm" onClick={() => window.print()}>
              <Printer className="w-4 h-4 mr-2" />
              Print
            </Button>
            <Button variant="outline" size="sm" onClick={handleShare}>
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>
        </div>

        {/* Risk Score Banner */}
        <Card className={cn('p-6 border-2', riskColor.border, riskColor.bg)}>
          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* Risk Gauge */}
            <div className="relative w-32 h-32 shrink-0">
              <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                <circle cx="60" cy="60" r="50" fill="none" stroke="#262626" strokeWidth="10" />
                <motion.circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 50}
                  initial={{ strokeDashoffset: 2 * Math.PI * 50 }}
                  animate={{ strokeDashoffset: 2 * Math.PI * 50 * (1 - Math.min(assessment.score, 200) / 200) }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  className={riskColor.text}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className={cn('text-3xl font-bold font-mono', riskColor.text)}>{assessment.score}</span>
                <span className="text-xs text-muted">Risk Score</span>
              </div>
            </div>

            <div className="flex-1 text-center sm:text-left">
              <p className="text-sm text-muted mb-1">Risk Category</p>
              <h2 className={cn('font-display text-3xl font-bold mb-2', riskColor.text)}>
                {assessment.level}
              </h2>
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <Badge variant="accent">Confidence: {assessment.confidence}%</Badge>
                <Badge variant="default">{assessment.findings.length} findings</Badge>
              </div>
            </div>

            {/* QR Code */}
            {qrUrl && (
              <div className="shrink-0 text-center">
                <img src={qrUrl} alt="QR Code" className="w-24 h-24 rounded-xl border border-white/10 mx-auto" />
                <p className="text-xs text-muted mt-1">Scan to verify</p>
              </div>
            )}
          </div>
        </Card>
      </motion.div>

      <div className="space-y-6">
        {/* Patient Information */}
        <Section icon={User} title="Patient Information">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <InfoItem label="Patient ID" value={profile.patientId} mono />
            <InfoItem label="Name" value={profile.fullName} />
            <InfoItem label="Phone" value={`+91 ${profile.phone}`} />
            <InfoItem label="Age" value={`${profile.age} years`} />
            <InfoItem label="Gender" value={profile.gender} />
            <InfoItem label="State" value={profile.state} />
          </div>
        </Section>

        {/* Questionnaire Summary */}
        <Section icon={Activity} title="Questionnaire Summary">
          <div className="space-y-3">
            <SummaryRow icon={Cigarette} label="Chewing Tobacco" value={questionnaire.tobacco.consumes ? `Yes — ${questionnaire.tobacco.years}y, ${questionnaire.tobacco.timesPerDay}/day, ${questionnaire.tobacco.preferredProduct} (${questionnaire.tobacco.sideUsed})` : 'No'} positive={questionnaire.tobacco.consumes} />
            <SummaryRow icon={Cigarette} label="Smoking" value={questionnaire.smoking.type === 'No' ? 'No' : `${questionnaire.smoking.type} — ${questionnaire.smoking.years}y, ${questionnaire.smoking.quantityPerDay}/day`} positive={questionnaire.smoking.type !== 'No'} />
            <SummaryRow icon={Wine} label="Alcohol" value={questionnaire.alcohol.consumes ? `Yes — ${questionnaire.alcohol.years}y, ${questionnaire.alcohol.timesPerWeek}/week` : 'No'} positive={questionnaire.alcohol.consumes} />
            <SummaryRow icon={AlertTriangle} label="Pain Opening Mouth" value={questionnaire.painOpeningMouth ? 'Yes' : 'No'} positive={questionnaire.painOpeningMouth} />
            <SummaryRow icon={Hand} label="Three Finger Test" value={questionnaire.threeFingerTest} positive={questionnaire.threeFingerTest === 'No'} />
            {questionnaire.notes && (
              <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                <p className="text-xs text-muted mb-1">Patient Notes</p>
                <p className="text-sm text-neutral-200">{questionnaire.notes}</p>
              </div>
            )}
          </div>
        </Section>

        {/* Risk Factors Breakdown */}
        <Section icon={Target} title="Risk Factor Analysis">
          <div className="space-y-2">
            {assessment.factors.map((factor, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]"
              >
                <div className="flex-1">
                  <p className="text-sm text-white font-medium">{factor.label}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-24 h-2 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      className={cn('h-full rounded-full bg-gradient-to-r', riskColor.bar)}
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(factor.points / 50 * 100, 100)}%` }}
                      transition={{ delay: i * 0.05 + 0.2 }}
                    />
                  </div>
                  <span className="text-sm font-mono font-bold text-white w-10 text-right">+{factor.points}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* AI Findings with Heatmaps */}
        <Section icon={Brain} title="AI Findings & Heatmaps">
          {assessment.findings.length === 0 ? (
            <div className="text-center py-8">
              <CheckCircle2 className="w-12 h-12 text-success-500 mx-auto mb-3" />
              <p className="text-white font-semibold">No suspicious lesions detected</p>
              <p className="text-sm text-muted mt-1">AI model found no significant abnormalities in the submitted images.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {assessment.findings.map((finding, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className={cn(
                        'w-2 h-2 rounded-full',
                        finding.severity === 'High' ? 'bg-accent' : finding.severity === 'Moderate' ? 'bg-warning' : 'bg-success-500',
                      )} />
                      <h4 className="font-semibold text-white">{finding.type}</h4>
                    </div>
                    <Badge variant={finding.severity === 'High' ? 'danger' : finding.severity === 'Moderate' ? 'warning' : 'success'}>
                      {finding.severity} • {(finding.confidence * 100).toFixed(0)}%
                    </Badge>
                  </div>
                  <p className="text-sm text-muted leading-relaxed">{finding.description}</p>

                  {/* Simulated heatmap visualization */}
                  {finding.bbox && images[i % images.length] && (
                    <div className="mt-3 relative rounded-lg overflow-hidden">
                      <div className="relative aspect-video">
                        <img src={images[i % images.length].dataUrl} alt="" className="w-full h-full object-cover opacity-70" />
                        {/* Heatmap overlay */}
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 0.6 }}
                          transition={{ delay: 0.3 }}
                          className="absolute rounded-lg"
                          style={{
                            left: `${finding.bbox.x}%`,
                            top: `${finding.bbox.y}%`,
                            width: `${finding.bbox.w}%`,
                            height: `${finding.bbox.h}%`,
                            background: 'radial-gradient(circle, rgba(225,29,42,0.6) 0%, rgba(225,29,42,0.1) 70%, transparent 100%)',
                          }}
                        />
                        {/* Bounding box */}
                        <motion.div
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ delay: 0.4 }}
                          className="absolute border-2 border-accent rounded-lg"
                          style={{
                            left: `${finding.bbox.x}%`,
                            top: `${finding.bbox.y}%`,
                            width: `${finding.bbox.w}%`,
                            height: `${finding.bbox.h}%`,
                          }}
                        >
                          <span className="absolute -top-6 left-0 text-xs bg-accent text-white px-2 py-0.5 rounded font-mono">
                            {finding.type} {(finding.confidence * 100).toFixed(0)}%
                          </span>
                        </motion.div>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </Section>

        {/* Clinical Explanation */}
        <Section icon={Stethoscope} title="Clinical Explanation">
          <p className="text-sm text-neutral-200 leading-relaxed">{assessment.clinicalExplanation}</p>
          {assessment.flags.length > 0 && (
            <div className="mt-4 space-y-2">
              {assessment.flags.map((flag, i) => (
                <div key={i} className="flex items-start gap-2 p-3 rounded-lg bg-accent/10 border border-accent/20">
                  <AlertTriangle className="w-4 h-4 text-accent-400 mt-0.5 shrink-0" />
                  <p className="text-sm text-accent-200">{flag}</p>
                </div>
              ))}
            </div>
          )}
        </Section>

        {/* Recommendations */}
        <Section icon={Lightbulb} title="Recommendations">
          <div className="space-y-2">
            {assessment.recommendations.map((rec, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                <CheckCircle2 className="w-5 h-5 text-success-500 mt-0.5 shrink-0" />
                <p className="text-sm text-neutral-200">{rec}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Lifestyle Advice */}
        <Section icon={Activity} title="Lifestyle Advice">
          <div className="space-y-2">
            {assessment.lifestyleAdvice.map((advice, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-info/5 border border-info/15">
                <Lightbulb className="w-5 h-5 text-info mt-0.5 shrink-0" />
                <p className="text-sm text-neutral-200">{advice}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Hospital Recommendation */}
        <Section icon={Building2} title="Hospital Recommendation">
          <div className="p-4 rounded-xl bg-gradient-to-r from-accent/10 to-transparent border border-accent/20">
            <p className="text-sm text-neutral-200 mb-2">
              Based on your location ({profile.state}) and risk level ({assessment.level}), we recommend:
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-accent-400" />
                <p className="text-sm text-white font-semibold">
                  {assessment.level === 'Critical' || assessment.level === 'High'
                    ? `Nearest Oral Cancer Treatment Center in ${profile.state}`
                    : `Government Dental College & Hospital in ${profile.state}`}
                </p>
              </div>
              <p className="text-xs text-muted">
                {assessment.level === 'Critical'
                  ? 'Urgent: Visit within 1 week. Call ahead for an oral medicine specialist appointment.'
                  : assessment.level === 'High'
                  ? 'Schedule appointment within 2 weeks.'
                  : assessment.level === 'Moderate'
                  ? 'Schedule a routine dental check-up within 1 month.'
                  : 'Continue annual oral screening at your nearest dental clinic.'}
              </p>
            </div>
          </div>
        </Section>

        {/* Image Quality */}
        <Section icon={ImageIcon} title="Image Quality Assessment">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {images.map((img) => (
              <div key={img.slotId} className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-white font-medium">{img.label}</span>
                  {img.status === 'accepted' ? (
                    <CheckCircle2 className="w-4 h-4 text-success-500" />
                  ) : (
                    <XCircle className="w-4 h-4 text-accent-400" />
                  )}
                </div>
                <div className="text-xs text-muted space-y-0.5">
                  <p>Focus: {img.qualityMetrics.focus}%</p>
                  <p>Brightness: {img.qualityMetrics.brightness}%</p>
                  <p>Resolution: {img.qualityMetrics.resolution}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Doctor Notes */}
        <Section icon={Stethoscope} title="Doctor Notes">
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]">
            <p className="text-sm text-muted italic">{currentReport.doctorNotes}</p>
            <p className="text-xs text-muted-foreground mt-2">— Pending review by oral medicine specialist</p>
          </div>
        </Section>

        {/* Disclaimer */}
        <Card className="p-5 border-accent/20 bg-accent/5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-accent-400 mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-accent-300 mb-1">Important Disclaimer</p>
              <p className="text-xs text-accent-200 leading-relaxed">
                OralScan AI is an AI-assisted oral pre-cancer screening and triage platform. It is intended to identify potentially suspicious oral lesions and prioritize clinical follow-up. It does not diagnose oral cancer or replace examination by a qualified dentist or oral medicine specialist. All findings should be confirmed through clinical examination and biopsy where indicated.
              </p>
            </div>
          </div>
        </Card>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Button size="lg" className="flex-1" onClick={handleGoToDashboard}>
            View Dashboard
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
          <Button variant="outline" size="lg" onClick={() => navigate('/chatbot')}>
            Ask AI Assistant
          </Button>
        </div>
      </div>

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}

function Section({ icon: Icon, title, children }: { icon: React.ElementType; title: string; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
              <Icon className="w-4 h-4 text-accent-400" />
            </div>
            <CardTitle>{title}</CardTitle>
          </div>
        </CardHeader>
        <CardContent>{children}</CardContent>
      </Card>
    </motion.div>
  );
}

function InfoItem({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]">
      <p className="text-xs text-muted uppercase tracking-wider mb-1">{label}</p>
      <p className={cn('text-white font-semibold', mono && 'font-mono')}>{value}</p>
    </div>
  );
}

function SummaryRow({ icon: Icon, label, value, positive }: { icon: React.ElementType; label: string; value: string; positive: boolean }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]">
      <div className={cn(
        'w-9 h-9 rounded-lg flex items-center justify-center shrink-0',
        positive ? 'bg-accent/10 border border-accent/20' : 'bg-success-600/10 border border-success-600/20',
      )}>
        <Icon className={cn('w-4 h-4', positive ? 'text-accent-400' : 'text-success-500')} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-muted">{label}</p>
        <p className="text-sm text-white font-medium truncate">{value}</p>
      </div>
    </div>
  );
}
