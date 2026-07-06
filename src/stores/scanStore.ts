import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  PatientProfile,
  ClinicalQuestionnaire,
  UploadedImage,
  ScanReport,
} from '../types';
import { generateId } from '../lib/utils';

interface ScanState {
  step: 'onboarding' | 'questionnaire' | 'images' | 'analysis' | 'report' | 'dashboard';
  onboardingStep: number;
  profile: Partial<PatientProfile>;
  questionnaire: ClinicalQuestionnaire;
  images: Record<string, UploadedImage>;
  currentReport: ScanReport | null;
  reports: ScanReport[];

  setStep: (step: ScanState['step']) => void;
  setOnboardingStep: (n: number) => void;
  updateProfile: (data: Partial<PatientProfile>) => void;
  resetProfile: () => void;
  updateQuestionnaire: (data: Partial<ClinicalQuestionnaire>) => void;
  setImage: (img: UploadedImage) => void;
  removeImage: (slotId: string) => void;
  setReport: (report: ScanReport) => void;
  resetScan: () => void;
}

const defaultQuestionnaire: ClinicalQuestionnaire = {
  tobacco: { consumes: false },
  smoking: { type: 'No' },
  alcohol: { consumes: false },
  painOpeningMouth: false,
  threeFingerTest: 'Not Sure',
  notes: '',
};

export const useScanStore = create<ScanState>()(
  persist(
    (set) => ({
      step: 'onboarding',
      onboardingStep: 0,
      profile: {},
      questionnaire: defaultQuestionnaire,
      images: {},
      currentReport: null,
      reports: [],

      setStep: (step) => set({ step }),
      setOnboardingStep: (n) => set({ onboardingStep: n }),
      updateProfile: (data) =>
        set((s) => ({ profile: { ...s.profile, ...data } })),
      resetProfile: () => set({ profile: {} }),
      updateQuestionnaire: (data) =>
        set((s) => ({ questionnaire: { ...s.questionnaire, ...data } })),
      setImage: (img) =>
        set((s) => ({ images: { ...s.images, [img.slotId]: img } })),
      removeImage: (slotId) =>
        set((s) => {
          const next = { ...s.images };
          delete next[slotId];
          return { images: next };
        }),
      setReport: (report) =>
        set((s) => ({ currentReport: report, reports: [report, ...s.reports] })),
      resetScan: () =>
        set({
          step: 'onboarding',
          onboardingStep: 0,
          profile: {},
          questionnaire: defaultQuestionnaire,
          images: {},
          currentReport: null,
        }),
    }),
    { name: 'oralscan-data' },
  ),
);

export { generateId };
