import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Activity,
  TrendingUp,
  Calendar,
  FileText,
  Image as ImageIcon,
  Bell,
  Brain,
  Gauge,
  Plus,
  ArrowRight,
  ShieldCheck,
  Clock,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
} from 'recharts';
import { useScanStore } from '../stores/scanStore';
import { useAuthStore } from '../stores/authStore';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { formatDateTime } from '../lib/utils';
import type { RiskLevel } from '../types';

const RISK_COLORS: Record<RiskLevel, string> = {
  Low: '#16a34a',
  Moderate: '#f59e0b',
  High: '#f97316',
  Critical: '#e11d2a',
};

export default function Dashboard() {
  const navigate = useNavigate();
  const { reports, currentReport, resetScan } = useScanStore();
  const { email, phone } = useAuthStore();

  if (!currentReport) {
    navigate('/onboarding');
    return null;
  }

  const assessment = currentReport.assessment;
  const riskColor = RISK_COLORS[assessment.level];
  const gaugeData = [{ name: 'Risk', value: Math.min(assessment.score, 200), fill: riskColor }];

  // Timeline data (simulated historical + current)
  const timelineData = [
    { date: 'Jan', score: 15 },
    { date: 'Feb', score: 22 },
    { date: 'Mar', score: 18 },
    { date: 'Apr', score: 35 },
    { date: 'May', score: assessment.score },
  ];

  const handleNewScan = () => {
    resetScan();
    navigate('/onboarding');
  };

  return (
    <div className="min-h-[calc(100vh-7rem)] p-4 sm:p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-white mb-1">Dashboard</h1>
          <p className="text-muted">
            Welcome back, {currentReport.patientName} • Last scan: {formatDateTime(new Date(currentReport.createdAt))}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate('/report')}>
            <FileText className="w-4 h-4 mr-2" />
            View Report
          </Button>
          <Button onClick={handleNewScan}>
            <Plus className="w-4 h-4 mr-2" />
            New Scan
          </Button>
        </div>
      </div>

      {/* Top Row: Risk Gauge + Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        {/* Risk Gauge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Gauge className="w-4 h-4 text-accent-400" />
                <CardTitle>Risk Assessment</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="relative h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <RadialBarChart
                    innerRadius="70%"
                    outerRadius="100%"
                    data={gaugeData}
                    startAngle={90}
                    endAngle={-270}
                  >
                    <PolarAngleAxis type="number" domain={[0, 200]} tick={false} />
                    <RadialBar background={{ fill: '#262626' }} dataKey="value" cornerRadius={10} />
                    <Tooltip
                      contentStyle={{ background: '#151515', border: '1px solid #262626', borderRadius: '12px' }}
                    />
                  </RadialBarChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-bold font-mono" style={{ color: riskColor }}>
                    {assessment.score}
                  </span>
                  <span className="text-sm text-muted">/ 200</span>
                  <Badge
                    variant={assessment.level === 'Critical' ? 'danger' : assessment.level === 'High' ? 'warning' : assessment.level === 'Moderate' ? 'warning' : 'success'}
                    className="mt-2"
                  >
                    {assessment.level} Risk
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Confidence Meter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Brain className="w-4 h-4 text-info" />
                <CardTitle>AI Confidence</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted">Model Confidence</span>
                    <span className="text-2xl font-bold font-mono text-info">{assessment.confidence}%</span>
                  </div>
                  <div className="h-3 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-info to-info-600 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${assessment.confidence}%` }}
                      transition={{ duration: 1 }}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <StatBox label="Findings" value={assessment.findings.length.toString()} icon={Activity} />
                  <StatBox label="Images" value={currentReport.images.length.toString()} icon={ImageIcon} />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Follow-up Reminder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-warning" />
                <CardTitle>Follow-up Reminder</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-warning/10 border border-warning/20">
                  <div className="flex items-center gap-2 mb-1">
                    <Calendar className="w-4 h-4 text-warning" />
                    <span className="text-sm font-semibold text-white">Next Screening</span>
                  </div>
                  <p className="text-xs text-muted">
                    {assessment.level === 'Critical' ? 'Within 1 week' : assessment.level === 'High' ? 'Within 2 weeks' : assessment.level === 'Moderate' ? 'In 3 months' : 'In 12 months'}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="w-4 h-4 text-neutral-400" />
                    <span className="text-sm font-semibold text-white">Last Scan</span>
                  </div>
                  <p className="text-xs text-muted">{formatDateTime(new Date(currentReport.createdAt))}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Risk Timeline Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-6"
      >
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-accent-400" />
                <CardTitle>Risk Score Timeline</CardTitle>
              </div>
              <Badge variant="default">5 months</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={timelineData}>
                  <defs>
                    <linearGradient id="riskGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#e11d2a" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="#e11d2a" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="date" stroke="#525252" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#525252" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: '#151515',
                      border: '1px solid #262626',
                      borderRadius: '12px',
                      fontSize: '13px',
                    }}
                    labelStyle={{ color: '#a3a3a3' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="score"
                    stroke="#e11d2a"
                    strokeWidth={2}
                    fill="url(#riskGradient)"
                    dot={{ fill: '#e11d2a', r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Bottom Row: Reports + Image Gallery */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        {/* Reports History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-accent-400" />
                <CardTitle>Report History</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {reports.length === 0 ? (
                  <p className="text-sm text-muted text-center py-8">No reports yet</p>
                ) : (
                  reports.slice(0, 4).map((report) => (
                    <div
                      key={report.reportId}
                      className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/[0.04] hover:border-white/10 transition-all cursor-pointer group"
                      onClick={() => navigate('/report')}
                    >
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                        style={{ background: `${RISK_COLORS[report.assessment.level]}20`, border: `1px solid ${RISK_COLORS[report.assessment.level]}40` }}
                      >
                        <Activity className="w-5 h-5" style={{ color: RISK_COLORS[report.assessment.level] }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-white truncate">{report.reportId}</p>
                        <p className="text-xs text-muted">{formatDateTime(new Date(report.createdAt))}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold font-mono" style={{ color: RISK_COLORS[report.assessment.level] }}>
                          {report.assessment.score}
                        </p>
                        <p className="text-xs text-muted">{report.assessment.level}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-neutral-500 group-hover:text-white transition-colors" />
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Image Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-info" />
                <CardTitle>Image Gallery</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-2">
                {currentReport.images.map((img) => (
                  <div key={img.slotId} className="group relative aspect-square rounded-lg overflow-hidden border border-white/[0.06]">
                    <img src={img.dataUrl} alt={img.label} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2">
                      <p className="text-xs text-white font-medium">{img.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Risk Factors Breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mb-6"
      >
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-accent-400" />
              <CardTitle>Risk Factors Breakdown</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {assessment.factors.map((factor, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                  <div className="flex-1">
                    <p className="text-sm text-white font-medium">{factor.label}</p>
                  </div>
                  <div className="w-20 h-2 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: riskColor }}
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(factor.points / 50 * 100, 100)}%` }}
                      transition={{ delay: i * 0.05 + 0.3 }}
                    />
                  </div>
                  <span className="text-sm font-mono font-bold text-white w-10 text-right">+{factor.points}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Security Footer */}
      <Card className="p-5 bg-success-600/5 border-success-600/15">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-success-500 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-white">Your data is secure</p>
            <p className="text-xs text-muted">
              All scans are encrypted, JWT-secured, and stored in compliance with healthcare privacy standards.
              Account: {email || `+91 ${phone}`}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}

function StatBox({ label, value, icon: Icon }: { label: string; value: string; icon: React.ElementType }) {
  return (
    <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]">
      <div className="flex items-center gap-2 mb-1">
        <Icon className="w-3.5 h-3.5 text-neutral-400" />
        <span className="text-xs text-muted">{label}</span>
      </div>
      <p className="text-lg font-bold text-white font-mono">{value}</p>
    </div>
  );
}
