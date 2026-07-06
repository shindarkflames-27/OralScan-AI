import { useRef, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Camera,
  CheckCircle2,
  XCircle,
  RefreshCw,
  AlertTriangle,
  ArrowRight,
  ImageIcon,
  ScanLine,
  Zap,
} from 'lucide-react';
import { useScanStore } from '../stores/scanStore';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { cn } from '../lib/utils';
import type { ImageSlotId, UploadedImage } from '../types';

interface SlotConfig {
  id: ImageSlotId;
  label: string;
  description: string;
  icon: string;
}

const SLOTS: SlotConfig[] = [
  { id: 'upper-palate', label: 'Upper Palate', description: 'Roof of mouth', icon: '⬒' },
  { id: 'floor-of-mouth', label: 'Floor of Mouth', description: 'Under tongue area', icon: '⬓' },
  { id: 'left-buccal', label: 'Left Buccal Mucosa', description: 'Inner left cheek', icon: '◧' },
  { id: 'right-buccal', label: 'Right Buccal Mucosa', description: 'Inner right cheek', icon: '◨' },
  { id: 'tongue', label: 'Tongue', description: 'Top surface', icon: '◉' },
  { id: 'under-tongue', label: 'Under Tongue', description: 'Ventral surface', icon: '◎' },
];

export default function ImageCapture() {
  const navigate = useNavigate();
  const { images, setImage, removeImage, setStep } = useScanStore();
  const [activeSlot, setActiveSlot] = useState<ImageSlotId | null>(null);
  const [validating, setValidating] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const acceptedCount = SLOTS.filter((s) => images[s.id]?.status === 'accepted').length;
  const allAccepted = acceptedCount === 6;

  const validateImage = useCallback((file: File, slotId: ImageSlotId): Promise<UploadedImage> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        const img = new Image();
        img.onload = () => {
          // Simulated quality checks
          const blur = Math.random() * 100;
          const brightness = 40 + Math.random() * 50;
          const focus = 50 + Math.random() * 50;
          const resolution = `${img.width}×${img.height}`;

          // Check for duplicates (same dataUrl already used)
          const isDuplicate = Object.values(images).some(
            (existing) => existing.dataUrl === dataUrl && existing.slotId !== slotId,
          );

          const issues: string[] = [];
          if (blur < 30) issues.push('Image too blurry');
          if (brightness < 30) issues.push('Insufficient lighting');
          if (brightness > 90) issues.push('Image overexposed');
          if (focus < 45) issues.push('Out of focus');
          if (img.width < 300 || img.height < 300) issues.push('Resolution too low');
          if (isDuplicate) issues.push('Duplicate image detected');

          const status: UploadedImage['status'] = issues.length > 0 ? 'rejected' : 'accepted';

          resolve({
            slotId,
            label: SLOTS.find((s) => s.id === slotId)!.label,
            dataUrl,
            status,
            rejectionReason: issues.length > 0 ? issues.join(', ') : undefined,
            qualityMetrics: {
              blur: Math.round(blur),
              brightness: Math.round(brightness),
              focus: Math.round(focus),
              resolution,
            },
          });
        };
        img.src = dataUrl;
      };
      reader.readAsDataURL(file);
    });
  }, [images]);

  const handleFileSelect = async (file: File) => {
    if (!activeSlot) return;
    setValidating(true);
    const result = await validateImage(file, activeSlot);
    setImage(result);
    setValidating(false);
    setActiveSlot(null);
  };

  const handleGenerateReport = () => {
    setStep('analysis');
    navigate('/analysis');
  };

  return (
    <div className="min-h-[calc(100vh-7rem)] p-4 sm:p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-4">
          <Camera className="w-4 h-4 text-accent-400" />
          <span className="text-sm font-semibold text-accent-300">Image Capture</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-3">
          Upload 6 Oral Cavity Images
        </h1>
        <p className="text-muted max-w-2xl mx-auto">
          Capture clear, well-lit images of each area. Our AI validates quality before analysis.
        </p>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted">Images accepted: {acceptedCount} / 6</span>
          <Badge variant={allAccepted ? 'success' : 'warning'}>
            {allAccepted ? 'All Ready' : `${6 - acceptedCount} remaining`}
          </Badge>
        </div>
        <div className="h-2 rounded-full bg-white/5 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-accent to-accent-600 rounded-full"
            animate={{ width: `${(acceptedCount / 6) * 100}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
      </div>

      {/* Upload Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {SLOTS.map((slot, idx) => {
          const img = images[slot.id];
          const isAccepted = img?.status === 'accepted';
          const isRejected = img?.status === 'rejected';

          return (
            <motion.div
              key={slot.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <Card
                className={cn(
                  'p-5 h-full transition-all duration-300',
                  isAccepted && 'border-success-600/30',
                  isRejected && 'border-accent/30',
                )}
              >
                {/* Slot Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-lg">
                      {slot.icon}
                    </div>
                    <div>
                      <p className="text-xs text-muted">Image {idx + 1}</p>
                      <h3 className="font-semibold text-white text-sm">{slot.label}</h3>
                    </div>
                  </div>
                  {isAccepted && <CheckCircle2 className="w-5 h-5 text-success-500" />}
                  {isRejected && <XCircle className="w-5 h-5 text-accent-400" />}
                </div>

                {/* Preview / Upload Area */}
                {img ? (
                  <div className="space-y-3">
                    <div className="relative rounded-xl overflow-hidden aspect-video bg-black/40">
                      <img src={img.dataUrl} alt={slot.label} className="w-full h-full object-cover" />
                      {isAccepted && (
                        <div className="absolute inset-0 ring-2 ring-success-600/40 rounded-xl pointer-events-none" />
                      )}
                      {isRejected && (
                        <div className="absolute inset-0 ring-2 ring-accent/40 rounded-xl pointer-events-none" />
                      )}
                      {validating && activeSlot === slot.id && (
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                          <div className="text-center">
                            <ScanLine className="w-8 h-8 text-accent-400 mx-auto mb-2 animate-pulse" />
                            <p className="text-xs text-white">Validating...</p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Quality Metrics */}
                    {isAccepted && (
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <Metric label="Focus" value={`${img.qualityMetrics.focus}%`} good={img.qualityMetrics.focus > 50} />
                        <Metric label="Brightness" value={`${img.qualityMetrics.brightness}%`} good={img.qualityMetrics.brightness > 30 && img.qualityMetrics.brightness < 90} />
                        <Metric label="Sharpness" value={`${img.qualityMetrics.blur}%`} good={img.qualityMetrics.blur > 30} />
                        <Metric label="Resolution" value={img.qualityMetrics.resolution} good={true} />
                      </div>
                    )}

                    {isRejected && (
                      <div className="flex items-start gap-2 p-3 rounded-lg bg-accent/10 border border-accent/20">
                        <AlertTriangle className="w-4 h-4 text-accent-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-xs font-semibold text-accent-300">Retake Required</p>
                          <p className="text-xs text-muted mt-0.5">{img.rejectionReason}</p>
                        </div>
                      </div>
                    )}

                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={() => {
                        removeImage(slot.id);
                        setActiveSlot(slot.id);
                        setTimeout(() => fileInputRef.current?.click(), 100);
                      }}
                    >
                      <RefreshCw className="w-3.5 h-3.5 mr-2" />
                      {isAccepted ? 'Retake' : 'Re-upload'}
                    </Button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setActiveSlot(slot.id);
                      fileInputRef.current?.click();
                    }}
                    className="w-full aspect-video rounded-xl border-2 border-dashed border-white/10 hover:border-accent/40 hover:bg-accent/5 transition-all flex flex-col items-center justify-center gap-2 group"
                  >
                    <div className="w-12 h-12 rounded-full bg-white/5 group-hover:bg-accent/10 flex items-center justify-center transition-colors">
                      <Camera className="w-6 h-6 text-neutral-400 group-hover:text-accent-400 transition-colors" />
                    </div>
                    <p className="text-sm font-medium text-neutral-400 group-hover:text-white transition-colors">
                      Upload Image
                    </p>
                    <p className="text-xs text-muted">{slot.description}</p>
                  </button>
                )}
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFileSelect(file);
          e.target.value = '';
        }}
      />

      {/* Generate Report */}
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="flex-1 text-center sm:text-left">
          <p className="text-sm text-muted">
            {allAccepted
              ? 'All 6 images validated. Ready to generate your AI analysis report.'
              : `Upload and validate all 6 images to proceed. ${6 - acceptedCount} image(s) remaining.`}
          </p>
        </div>
        <Button
          size="xl"
          onClick={handleGenerateReport}
          disabled={!allAccepted}
          className="w-full sm:w-auto"
        >
          <Zap className="w-5 h-5 mr-2" />
          Generate Report
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </div>

      {/* Tips */}
      <Card className="mt-6 p-5">
        <div className="flex items-start gap-3">
          <ImageIcon className="w-5 h-5 text-info mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-white mb-1">Image Guidelines</p>
            <ul className="text-xs text-muted space-y-1">
              <li>• Ensure good lighting — avoid shadows and glare</li>
              <li>• Keep the camera steady for sharp focus</li>
              <li>• Minimum resolution: 300×300 pixels</li>
              <li>• Each image must be unique — no duplicates</li>
              <li>• Capture the specific area clearly in frame</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}

function Metric({ label, value, good }: { label: string; value: string; good: boolean }) {
  return (
    <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-white/[0.03]">
      <span className="text-muted">{label}</span>
      <span className={cn('font-mono font-semibold', good ? 'text-success-500' : 'text-accent-400')}>
        {value}
      </span>
    </div>
  );
}
