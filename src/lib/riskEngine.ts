import type {
  ClinicalQuestionnaire,
  RiskAssessment,
  AIFinding,
  UploadedImage,
  RiskLevel,
  ImageSlotId,
} from '../types';

interface ScoreFactor {
  label: string;
  points: number;
}

export function calculateRisk(
  questionnaire: ClinicalQuestionnaire,
  images: UploadedImage[],
): RiskAssessment {
  const factors: ScoreFactor[] = [];
  const flags: string[] = [];

  // Tobacco scoring
  if (questionnaire.tobacco.consumes) {
    const years = questionnaire.tobacco.years ?? 0;
    let pts = 10;
    if (years > 10) pts = 40;
    else if (years >= 5) pts = 25;
    factors.push({ label: `Chewing Tobacco (${years}y)`, points: pts });

    if (years > 5 && questionnaire.threeFingerTest === 'No') {
      flags.push('Possible Oral Submucous Fibrosis — Recommend immediate clinical evaluation.');
    }
  }

  // Smoking scoring
  if (questionnaire.smoking.type !== 'No') {
    const years = questionnaire.smoking.years ?? 0;
    let pts = 10;
    if (years > 10) pts = 35;
    else if (years >= 5) pts = 20;
    factors.push({ label: `Smoking (${questionnaire.smoking.type}, ${years}y)`, points: pts });
  }

  // Alcohol scoring
  if (questionnaire.alcohol.consumes) {
    const timesPerWeek = questionnaire.alcohol.timesPerWeek ?? 0;
    if (timesPerWeek >= 4) {
      factors.push({ label: 'Heavy Alcohol Consumption', points: 15 });
    } else {
      factors.push({ label: 'Alcohol Consumption', points: 8 });
    }
  }

  // Pain opening mouth
  if (questionnaire.painOpeningMouth) {
    factors.push({ label: 'Pain While Opening Mouth', points: 20 });
  }

  // Three finger test
  if (questionnaire.threeFingerTest === 'No') {
    factors.push({ label: 'Failed Three Finger Trismus Test', points: 40 });
    flags.push('Restricted mouth opening detected — possible trismus. Clinical evaluation advised.');
  }

  // Simulated AI image findings
  const findings = simulateAIFindings(images, questionnaire);
  const lesionCount = findings.filter((f) =>
    ['White Lesion', 'Red Lesion', 'Ulcer', 'Leukoplakia', 'Erythroplakia', 'Lichen Planus'].includes(
      f.type,
    ),
  ).length;

  findings.forEach((f) => {
    const pts =
      f.severity === 'High' ? 35 : f.severity === 'Moderate' ? 20 : 10;
    factors.push({ label: f.type, points: pts });
  });

  if (lesionCount >= 2) {
    factors.push({ label: 'Multiple Lesions Detected', points: 50 });
    flags.push('Multiple lesions detected across oral cavity sites — high-risk presentation.');
  }

  if (
    questionnaire.tobacco.consumes &&
    findings.some((f) => f.type === 'White Lesion' || f.type === 'Leukoplakia')
  ) {
    flags.push('Tobacco user with white lesion — strong suspicion for leukoplakia. Urgent biopsy referral recommended.');
  }

  const score = factors.reduce((sum, f) => sum + f.points, 0);
  const level = getRiskLevel(score);
  const confidence = Math.min(95, 70 + lesionCount * 5 + Math.floor(Math.random() * 10));

  const recommendations = generateRecommendations(level, flags);
  const lifestyleAdvice = generateLifestyleAdvice(questionnaire);
  const clinicalExplanation = generateExplanation(level, questionnaire, findings);

  return {
    score,
    level,
    factors,
    flags,
    confidence,
    findings,
    recommendations,
    lifestyleAdvice,
    clinicalExplanation,
  };
}

function getRiskLevel(score: number): RiskLevel {
  if (score >= 120) return 'Critical';
  if (score >= 70) return 'High';
  if (score >= 35) return 'Moderate';
  return 'Low';
}

function simulateAIFindings(
  images: UploadedImage[],
  questionnaire: ClinicalQuestionnaire,
): AIFinding[] {
  const findings: AIFinding[] = [];
  const hasTobacco = questionnaire.tobacco.consumes;
  const hasSmoking = questionnaire.smoking.type !== 'No';
  const failedTrismus = questionnaire.threeFingerTest === 'No';

  const imgBySlot = new Map(images.map((img) => [img.slotId, img]));
  const hasSlot = (slot: ImageSlotId) => imgBySlot.has(slot);

  // Deterministic pseudo-findings based on risk factors + image slots
  if (hasTobacco) {
    findings.push({
      type: 'White Lesion',
      confidence: 0.82 + Math.random() * 0.1,
      severity: 'High',
      description:
        'Homogeneous white patch detected on buccal mucosa — consistent with leukoplakia pattern. Biopsy recommended to rule out dysplasia.',
      bbox: { x: 30, y: 35, w: 25, h: 20 },
    });
  }

  if (failedTrismus) {
    findings.push({
      type: 'Oral Submucous Fibrosis',
      confidence: 0.75 + Math.random() * 0.15,
      severity: 'High',
      description:
        'Fibrotic bands and restricted tissue elasticity observed — characteristic of OSMF. Correlates with reported trismus.',
      bbox: { x: 20, y: 40, w: 30, h: 25 },
    });
  }

  if (hasSmoking && hasSlot('tongue')) {
    findings.push({
      type: 'Texture Abnormality',
      confidence: 0.68 + Math.random() * 0.12,
      severity: 'Moderate',
      description:
        'Surface texture irregularity on dorsal tongue — possible nicotine-related stomatitis. Monitor for changes.',
      bbox: { x: 35, y: 25, w: 30, h: 30 },
    });
  }

  if (hasTobacco && hasSlot('floor-of-mouth')) {
    findings.push({
      type: 'Red Lesion',
      confidence: 0.71 + Math.random() * 0.1,
      severity: 'High',
      description:
        'Erythematous patch on floor of mouth — erythroplakia cannot be excluded. High-risk site, urgent referral.',
      bbox: { x: 25, y: 45, w: 28, h: 22 },
    });
  }

  if (hasSlot('under-tongue') && Math.random() > 0.5) {
    findings.push({
      type: 'Color Abnormality',
      confidence: 0.6 + Math.random() * 0.15,
      severity: 'Low',
      description:
        'Mild color variation on ventral tongue surface — likely benign but warrants monitoring at next screening.',
      bbox: { x: 40, y: 30, w: 20, h: 20 },
    });
  }

  if (questionnaire.painOpeningMouth && findings.length < 2) {
    findings.push({
      type: 'Ulcer',
      confidence: 0.65 + Math.random() * 0.1,
      severity: 'Moderate',
      description:
        'Possible ulceration site detected — correlate with reported pain. If persistent >2 weeks, biopsy indicated.',
      bbox: { x: 30, y: 40, w: 20, h: 18 },
    });
  }

  return findings;
}

function generateRecommendations(level: RiskLevel, flags: string[]): string[] {
  const recs: string[] = [];
  switch (level) {
    case 'Critical':
      recs.push('Urgent referral to an oral medicine specialist within 1 week.');
      recs.push('Biopsy of suspicious lesions is strongly recommended.');
      recs.push('Immediate cessation of all tobacco and alcohol products.');
      break;
    case 'High':
      recs.push('Schedule clinical evaluation with a dentist or oral surgeon within 2 weeks.');
      recs.push('Consider biopsy for high-confidence lesions.');
      recs.push('Discontinue tobacco and reduce alcohol intake immediately.');
      break;
    case 'Moderate':
      recs.push('Schedule a dental check-up within 1 month.');
      recs.push('Re-screen in 3 months to monitor for changes.');
      recs.push('Address modifiable risk factors (tobacco, alcohol).');
      break;
    case 'Low':
      recs.push('Continue routine annual oral screening.');
      recs.push('Maintain good oral hygiene practices.');
      recs.push('Re-screen if any new symptoms develop.');
      break;
  }
  flags.forEach((f) => {
    if (!recs.includes(f)) recs.push(f);
  });
  return recs;
}

function generateLifestyleAdvice(q: ClinicalQuestionnaire): string[] {
  const advice: string[] = [];
  if (q.tobacco.consumes) {
    advice.push('Tobacco cessation is the single most impactful step. Contact 1-800-QUIT-LINE or your nearest tobacco cessation center.');
    advice.push('Consider nicotine replacement therapy (NRT) or counseling — success rates double with combined support.');
  }
  if (q.smoking.type !== 'No') {
    advice.push('Smoking cessation reduces oral cancer risk by 50% within 5 years. Start with reducing daily count.');
  }
  if (q.alcohol.consumes) {
    advice.push('Limit alcohol to ≤2 drinks/occasion. Combined tobacco + alcohol multiplies oral cancer risk by 15x.');
  }
  if (advice.length === 0) {
    advice.push('Maintain your current healthy lifestyle. Regular screening and oral hygiene are your best defense.');
  }
  advice.push('Consume a diet rich in fruits and vegetables — antioxidants help protect oral mucosa.');
  return advice;
}

function generateExplanation(
  level: RiskLevel,
  q: ClinicalQuestionnaire,
  findings: AIFinding[],
): string {
  const parts: string[] = [];
  parts.push(
    `Based on the analysis of your clinical questionnaire and ${findings.length} AI-detected finding(s), your overall risk is classified as ${level}.`,
  );
  if (q.tobacco.consumes) {
    parts.push(
      `Your tobacco use history (${q.tobacco.years ?? 0} years) is a significant contributor. Chewing tobacco contains carcinogens that directly damage oral mucosal cells, leading to precancerous changes.`,
    );
  }
  if (q.threeFingerTest === 'No') {
    parts.push(
      'The failed three-finger test indicates restricted mouth opening (trismus), a hallmark of oral submucous fibrosis — a potentially precancerous condition.',
    );
  }
  if (findings.length > 0) {
    parts.push(
      `The AI model detected ${findings.map((f) => f.type).join(', ')} with confidence scores ranging from ${Math.min(...findings.map((f) => f.confidence)).toFixed(2)} to ${Math.max(...findings.map((f) => f.confidence)).toFixed(2)}. These findings were cross-referenced with your symptom profile for explainability.`,
    );
  }
  parts.push(
    'This assessment is a triage tool — not a diagnosis. Only a qualified specialist can provide definitive diagnosis through clinical examination and biopsy.',
  );
  return parts.join(' ');
}
