export type Gender = 'Male' | 'Female' | 'Other';

export type RiskLevel = 'Low' | 'Moderate' | 'High' | 'Critical';

export type ImageSlotId =
  | 'upper-palate'
  | 'floor-of-mouth'
  | 'left-buccal'
  | 'right-buccal'
  | 'tongue'
  | 'under-tongue';

export interface PatientProfile {
  patientId: string;
  fullName: string;
  phone: string;
  age: number;
  gender: Gender;
  state: string;
  createdAt: string;
}

export interface TobaccoUse {
  consumes: boolean;
  years?: number;
  timesPerDay?: number;
  preferredProduct?: string;
  sideUsed?: string;
}

export interface SmokingUse {
  type: 'No' | 'Cigarette' | 'Beedi' | 'Both';
  years?: number;
  quantityPerDay?: number;
  quitAttempts?: number;
}

export interface AlcoholUse {
  consumes: boolean;
  years?: number;
  timesPerWeek?: number;
}

export interface ClinicalQuestionnaire {
  tobacco: TobaccoUse;
  smoking: SmokingUse;
  alcohol: AlcoholUse;
  painOpeningMouth: boolean;
  threeFingerTest: 'Yes' | 'No' | 'Not Sure';
  notes: string;
}

export interface UploadedImage {
  slotId: ImageSlotId;
  label: string;
  dataUrl: string;
  status: 'pending' | 'accepted' | 'rejected';
  rejectionReason?: string;
  qualityMetrics: {
    blur: number;
    brightness: number;
    focus: number;
    resolution: string;
  };
}

export interface AIFinding {
  type: string;
  confidence: number;
  severity: 'Low' | 'Moderate' | 'High';
  description: string;
  bbox?: { x: number; y: number; w: number; h: number };
}

export interface RiskAssessment {
  score: number;
  level: RiskLevel;
  factors: { label: string; points: number }[];
  flags: string[];
  confidence: number;
  findings: AIFinding[];
  recommendations: string[];
  lifestyleAdvice: string[];
  clinicalExplanation: string;
}

export interface ScanReport {
  reportId: string;
  patientId: string;
  patientName: string;
  createdAt: string;
  profile: PatientProfile;
  questionnaire: ClinicalQuestionnaire;
  images: UploadedImage[];
  assessment: RiskAssessment;
  doctorNotes: string;
}
