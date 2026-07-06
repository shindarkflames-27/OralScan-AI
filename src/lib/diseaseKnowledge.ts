export interface DiseaseInfo {
  name: string;
  aka: string[];
  category: string;
  summary: string;
  points: { label: string; detail: string }[];
  riskFactors: string[];
  symptoms: string[];
  prevention: string[];
  treatment: string[];
  severity: 'Low' | 'Moderate' | 'High' | 'Critical';
}

export const DISEASE_KNOWLEDGE_BASE: Record<string, DiseaseInfo> = {
  leukoplakia: {
    name: 'Leukoplakia',
    aka: ['White Patch', 'Oral Leukoplakia', 'Homogeneous Leukoplakia'],
    category: 'Potentially Malignant Disorder',
    summary:
      'A white patch or plaque on the oral mucosa that cannot be scraped off and cannot be attributed to any other disease. It is the most common potentially malignant oral disorder.',
    points: [
      { label: 'What it is', detail: 'A firm, white or greyish patch on the tongue, gums, floor of mouth, or inner cheeks that cannot be wiped away. It is caused by chronic irritation, most commonly from tobacco.' },
      { label: 'Prevalence', detail: 'Affects 1-5% of the global population. Prevalence is much higher (up to 25%) among tobacco and betel nut users in South Asia.' },
      { label: 'Malignant transformation', detail: 'Transformation rate to oral cancer ranges from 1% to 20% depending on subtype. Non-homogeneous (speckled/verrucous) leukoplakia has the highest risk.' },
      { label: 'Subtypes', detail: 'Homogeneous (uniform white, lower risk), Non-homogeneous (speckled red-white, higher risk), Proliferative verrucous leukoplakia (aggressive, very high risk).' },
      { label: 'Diagnosis', detail: 'Requires clinical examination followed by incisional biopsy. Toluidine blue staining can help identify high-risk areas for biopsy.' },
      { label: 'Key concern', detail: 'If persistent for more than 2 weeks, biopsy is mandatory. Dysplasia found on biopsy significantly increases cancer risk.' },
    ],
    riskFactors: [
      'Chewing tobacco (gutka, khaini, betel nut, pan masala)',
      'Smoking (cigarettes, beedis, cigars)',
      'Alcohol consumption (synergistic with tobacco)',
      'Chronic irritation from rough teeth or ill-fitting dentures',
      'Human Papillomavirus (HPV) infection',
      'Age over 40 years',
    ],
    symptoms: [
      'White or greyish patch on oral mucosa',
      'Patch cannot be scraped off',
      'Usually painless initially',
      'May become rough or thickened over time',
      'Can develop red spots (speckled leukoplakia)',
      'Discomfort when eating spicy foods',
    ],
    prevention: [
      'Complete cessation of all tobacco products',
      'Avoid alcohol or limit significantly',
      'Maintain good oral hygiene',
      'Fix ill-fitting dentures or rough teeth',
      'Regular oral screening every 6-12 months',
      'Eat a diet rich in fruits and vegetables (antioxidants)',
    ],
    treatment: [
      'Elimination of the causative factor (tobacco, alcohol)',
      'Surgical excision of the lesion',
      'Laser ablation or cryotherapy',
      'Topical retinoids or bleomycin in selected cases',
      'Regular follow-up every 3-6 months for recurrence monitoring',
      'Biopsy is essential before any treatment decision',
    ],
    severity: 'High',
  },

  erythroplakia: {
    name: 'Erythroplakia',
    aka: ['Red Lesion', 'Erythroplastic Lesion', 'Red Patch'],
    category: 'Potentially Malignant Disorder',
    summary:
      'A fiery red patch that cannot be attributed to any other condition. It is less common than leukoplakia but far more dangerous — up to 90% of cases show severe dysplasia or invasive carcinoma at diagnosis.',
    points: [
      { label: 'What it is', detail: 'A bright red, velvety, flat patch on the oral mucosa. It is softer than surrounding tissue and bleeds easily. Most commonly found on the floor of mouth, tongue, and soft palate.' },
      { label: 'Danger level', detail: 'The most dangerous oral potentially malignant disorder. 14-50% are invasive carcinoma at initial biopsy, and up to 90% show severe dysplasia or carcinoma in situ.' },
      { label: 'Prevalence', detail: 'Much rarer than leukoplakia (ratio approximately 1:10). Most common in individuals over 50, especially tobacco and alcohol users.' },
      { label: 'Appearance', detail: 'Smooth, granular, or velvety red surface. Borders may be well-defined or blending into surrounding mucosa. Often asymptomatic, which delays detection.' },
      { label: 'Diagnosis', detail: 'Urgent incisional biopsy is mandatory. Toluidine blue staining and vital staining can guide biopsy site selection.' },
      { label: 'Key concern', detail: 'Any red patch persisting beyond 14 days must be biopsied immediately. Delay significantly increases mortality.' },
    ],
    riskFactors: [
      'Tobacco use (all forms — chewing and smoking)',
      'Heavy alcohol consumption',
      'Combined tobacco and alcohol use (multiplicative risk)',
      'Age over 50',
      'Poor nutrition and vitamin deficiencies',
      'Chronic candidiasis',
    ],
    symptoms: [
      'Bright red, velvety patch in the mouth',
      'Patch is flat and smooth',
      'Usually painless',
      'May bleed easily when touched',
      'Often on floor of mouth, tongue, or soft palate',
      'May cause a burning sensation with spicy foods',
    ],
    prevention: [
      'Immediate cessation of all tobacco and alcohol',
      'Regular oral cancer screening',
      'Maintain excellent oral hygiene',
      'Treat chronic oral infections promptly',
      'Nutritional support with vitamins A, C, E',
      'Avoid betel nut and areca nut products',
    ],
    treatment: [
      'Immediate biopsy is essential',
      'Surgical excision with clear margins',
      'Laser excision or electrocautery',
      'Close follow-up every 1-3 months',
      'Address underlying risk factors aggressively',
      'Multidisciplinary care with oral surgeon and oncologist',
    ],
    severity: 'Critical',
  },

  osmf: {
    name: 'Oral Submucous Fibrosis (OSMF)',
    aka: ['Oral Submucous Fibrosis', 'OSMF', 'Idiopathic Sclerosing Stomatitis'],
    category: 'Potentially Malignant Disorder',
    summary:
      'A chronic, progressive condition characterized by inflammation and fibrosis of the oral mucosa, leading to progressive restriction of mouth opening. Strongly associated with areca nut and chewing tobacco use, especially in South Asia.',
    points: [
      { label: 'What it is', detail: 'Fibrous bands form in the oral mucosa, making the tissue stiff and inelastic. This progressively limits mouth opening (trismus) and causes a burning sensation.' },
      { label: 'Trismus progression', detail: 'Normal mouth opening is 35-45mm (3+ fingers). OSMF patients may progress to less than 15mm (less than 2 fingers), severely impacting eating and speech.' },
      { label: 'Three Finger Test', detail: 'A simple screening tool — if you cannot fit three fingers vertically between your upper and lower teeth, you may have trismus from OSMF and need clinical evaluation.' },
      { label: 'Malignant transformation', detail: 'Transformation rate to oral cancer is 7-13% over 10-20 years. OSMF is considered a high-risk potentially malignant disorder.' },
      { label: 'Stages', detail: 'Stage 1: Mild burning, mouth opening >30mm. Stage 2: Moderate burning, 15-30mm. Stage 3: Severe burning, <15mm, visible fibrotic bands.' },
      { label: 'Key concern', detail: 'Progressive and irreversible. Early intervention can halt progression. Late-stage disease severely compromises quality of life and increases cancer risk.' },
    ],
    riskFactors: [
      'Chewing areca nut (supari) and betel quid',
      'Gutka, khaini, and pan masala consumption',
      'Chewing tobacco products',
      'Spicy food consumption (exacerbates symptoms)',
      'Genetic predisposition (HLA-DR3, HLA-B7)',
      'Nutritional deficiencies (iron, B-complex)',
    ],
    symptoms: [
      'Burning sensation, especially with spicy foods',
      'Progressive difficulty opening mouth (trismus)',
      'Stiffness or rigidity of oral mucosa',
      'Blanching or marble-like appearance of mucosa',
      'Difficulty swallowing (dysphagia) in advanced cases',
      'Referred pain to ear',
      'Reduced salivation and dry mouth',
    ],
    prevention: [
      'Complete cessation of areca nut and tobacco',
      'Avoid gutka, khaini, and pan masala entirely',
      'Early screening if you have any chewing habit',
      'Maintain adequate nutrition (iron, B-complex vitamins)',
      'Avoid very spicy and hot foods',
      'Regular dental check-ups',
    ],
    treatment: [
      'Immediate cessation of areca nut and tobacco',
      'Intralesional corticosteroid injections (dexamethasone)',
      'Hyaluronidase or collagenase injections',
      'Physiotherapy for mouth opening exercises',
      'Surgical release of fibrotic bands in advanced cases',
      'Antioxidant supplementation (lycopene, spirulina)',
      'Long-term follow-up for malignant transformation monitoring',
    ],
    severity: 'High',
  },

  'lichen planus': {
    name: 'Oral Lichen Planus',
    aka: ['Lichen Planus', 'OLP', 'Wickham Striae'],
    category: 'Chronic Inflammatory Condition',
    summary:
      'A chronic inflammatory condition of the oral mucosa characterized by white, lacy patches or erosive lesions. It is an immune-mediated condition with a small but real risk of malignant transformation.',
    points: [
      { label: 'What it is', detail: 'An autoimmune condition where the immune system attacks the mucosal cells, causing white, lacy patterns (Wickham striae), red areas, or erosive ulcers in the mouth.' },
      { label: 'Types', detail: 'Reticular (white lacy pattern, usually painless), Erosive (painful ulcers, higher cancer risk), Atrophic (red, thin mucosa), Bullous (blister-like), Plaque (thick white patches).' },
      { label: 'Malignant transformation', detail: 'Transformation rate is 0.4-5% over 5-10 years, primarily in erosive and atrophic forms. Regular monitoring is essential.' },
      { label: 'Prevalence', detail: 'Affects 0.5-2% of the population. More common in women, typically over 40 years of age. Often coexists with skin lichen planus.' },
      { label: 'Triggers', detail: 'Stress, certain medications (NSAIDs, ACE inhibitors, beta-blockers), dental materials (amalgam), hepatitis C infection, and food sensitivities.' },
      { label: 'Key concern', detail: 'Erosive lichen planus causes significant pain and has a small malignant potential. Biopsy is needed for definitive diagnosis and to rule out dysplasia.' },
    ],
    riskFactors: [
      'Family history of autoimmune conditions',
      'Hepatitis C infection',
      'Certain medications (NSAIDs, beta-blockers)',
      'Dental amalgam restorations (controversial)',
      'Chronic stress',
      'Age over 40, more common in women',
    ],
    symptoms: [
      'White, lacy patches (Wickham striae) on cheeks or tongue',
      'Red, inflamed patches',
      'Painful erosions or ulcers',
      'Burning sensation with spicy or acidic foods',
      'Metallic taste in mouth',
      'Dry mouth sensation',
      'Gum involvement causing brushing discomfort',
    ],
    prevention: [
      'Manage stress through relaxation techniques',
      'Maintain meticulous oral hygiene',
      'Avoid spicy, acidic, and hot foods',
      'Identify and avoid trigger medications if possible',
      'Screen for hepatitis C if indicated',
      'Regular dental check-ups every 6 months',
    ],
    treatment: [
      'Topical corticosteroids (triamcinolone, fluocinonide)',
      'Systemic corticosteroids for severe cases',
      'Topical calcineurin inhibitors (tacrolimus)',
      'Retinoids in selected cases',
      'Elimination of trigger factors',
      'Biopsy for definitive diagnosis',
      'Regular monitoring every 6-12 months for malignant transformation',
    ],
    severity: 'Moderate',
  },

  'oral cancer': {
    name: 'Oral Squamous Cell Carcinoma',
    aka: ['Oral Cancer', 'Mouth Cancer', 'Squamous Cell Carcinoma'],
    category: 'Malignancy',
    summary:
      'The most common malignancy of the oral cavity, arising from the squamous epithelial cells lining the mouth. It is the sixth most common cancer worldwide and the most common cancer in Indian men.',
    points: [
      { label: 'What it is', detail: 'A malignant tumor arising from the squamous epithelium of the oral cavity. It can occur on the tongue, floor of mouth, buccal mucosa, gums, palate, and lips.' },
      { label: 'Epidemiology', detail: 'Sixth most common cancer globally. In India, it is the #1 cancer in men and #3 in women. Over 120,000 new cases in India annually.' },
      { label: 'Survival', detail: '5-year survival is 80-90% for Stage I, but drops to 30-40% for Stage IV. Early detection through screening dramatically improves outcomes.' },
      { label: 'Risk multiplication', detail: 'Tobacco + alcohol together multiply risk by 15x. Tobacco + alcohol + poor nutrition multiply risk by 30-40x.' },
      { label: 'HPV connection', detail: 'HPV-associated oral cancers (especially base of tongue, tonsils) are increasing. HPV-positive cancers have better prognosis than tobacco-related cancers.' },
      { label: 'Key concern', detail: 'Most oral cancers are detected at late stages (III/IV) due to lack of screening. AI-assisted screening like OralScan aims to catch lesions at Stage I/II.' },
    ],
    riskFactors: [
      'All forms of tobacco (chewing, smoking, smokeless)',
      'Heavy alcohol consumption',
      'Areca nut / betel quid chewing',
      'HPV infection (especially HPV-16)',
      'Chronic sun exposure (lip cancer)',
      'Poor nutrition (vitamin A, C, E deficiency)',
      'Age over 40',
      'Family history of oral cancer',
      'Immune suppression',
    ],
    symptoms: [
      'Persistent sore or ulcer that does not heal (>2 weeks)',
      'White or red patch in the mouth',
      'Lump or thickening in the cheek or neck',
      'Difficulty chewing or swallowing',
      'Difficulty moving jaw or tongue',
      'Numbness in the mouth or tongue',
      'Loosening of teeth or pain around teeth',
      'Voice changes or persistent sore throat',
      'Weight loss',
      'Ear pain (referred)',
    ],
    prevention: [
      'Complete tobacco cessation (all forms)',
      'Eliminate or severely limit alcohol',
      'Avoid areca nut and betel quid products',
      'HPV vaccination (Gardasil)',
      'Use lip balm with SPF for sun protection',
      'Eat a diet rich in fruits and vegetables',
      'Maintain excellent oral hygiene',
      'Annual oral cancer screening',
      'Self-examination of mouth monthly',
    ],
    treatment: [
      'Surgical excision of the tumor with clear margins',
      'Neck dissection if lymph nodes are involved',
      'Radiation therapy (primary or post-surgical)',
      'Chemotherapy (for advanced or metastatic disease)',
      'Targeted therapy (cetuximab) in selected cases',
      'Immunotherapy (pembrolizumab) for recurrent/metastatic',
      'Reconstructive surgery for defect rehabilitation',
      'Speech and swallowing rehabilitation',
      'Multidisciplinary care: surgeon, oncologist, radiation oncologist',
      'Long-term surveillance every 1-3 months for first 2 years',
    ],
    severity: 'Critical',
  },

  ulcer: {
    name: 'Oral Ulcer',
    aka: ['Mouth Ulcer', 'Canker Sore', 'Aphthous Ulcer', 'Oral Ulceration'],
    category: 'Lesion',
    summary:
      'A break in the oral mucosa resulting in an open sore. Most oral ulcers are benign (aphthous ulcers), but persistent ulcers (>2 weeks) require investigation to rule out malignancy.',
    points: [
      { label: 'What it is', detail: 'A localized erosion or break in the oral mucosal surface, exposing underlying tissue. Can range from small, shallow sores to deep, crater-like lesions.' },
      { label: 'Types', detail: 'Aphthous (canker sores, benign), Traumatic (from biting, dentures, hot food), Infectious (herpes, fungal), Drug-induced, and Malignant (cancer-related).' },
      { label: 'Red flag', detail: 'Any ulcer that does not heal within 2 weeks must be biopsied to rule out oral cancer. Non-healing ulcers are the most common presentation of oral cancer.' },
      { label: 'Aphthous ulcers', detail: 'Most common type. Round/oval, white/yellow center with red halo. Usually heal in 7-14 days. Triggered by stress, trauma, certain foods, and immune factors.' },
      { label: 'Size matters', detail: 'Minor aphthous (<5mm, heal in 7-10 days), Major aphthous (>5mm, heal in weeks, scar), Herpetiform (multiple tiny ulcers). Major ulcers need medical attention.' },
      { label: 'Key concern', detail: 'A persistent ulcer, especially in a tobacco user, is cancer until proven otherwise. Biopsy is essential for any ulcer lasting >14 days.' },
    ],
    riskFactors: [
      'Tobacco use (all forms)',
      'Trauma from biting, dentures, or rough teeth',
      'Stress and anxiety',
      'Nutritional deficiencies (iron, B12, folate)',
      'Immune system disorders',
      'Certain medications',
      'Gastrointestinal conditions (Crohn\'s, celiac)',
      'Hormonal changes',
    ],
    symptoms: [
      'Open sore or break in oral mucosa',
      'Pain or discomfort, especially with food',
      'White or yellow center with red border',
      'Burning sensation',
      'Difficulty eating or drinking',
      'Swelling around the ulcer',
    ],
    prevention: [
      'Avoid tobacco in all forms',
      'Maintain good oral hygiene',
      'Address nutritional deficiencies',
      'Manage stress',
      'Fix ill-fitting dentures or sharp teeth',
      'Avoid very hot, spicy, or acidic foods',
      'Use a soft-bristled toothbrush',
    ],
    treatment: [
      'Topical anesthetics (benzocaine, lidocaine)',
      'Topical corticosteroids (triamcinolone)',
      'Antimicrobial mouthwashes (chlorhexidine)',
      'Covering agents (Orabase)',
      'Nutritional supplementation if deficient',
      'Elimination of traumatic cause',
      'Biopsy if ulcer persists >2 weeks',
      'Systemic treatment for underlying conditions',
    ],
    severity: 'Moderate',
  },

  'white lesion': {
    name: 'White Lesion',
    aka: ['White Patch', 'White Spot', 'Leukoplakia-like'],
    category: 'Lesion',
    summary:
      'Any white-colored change on the oral mucosa. White lesions range from completely benign (frictional keratosis, candidiasis) to potentially malignant (leukoplakia). Clinical and histopathological evaluation is needed for definitive diagnosis.',
    points: [
      { label: 'What it is', detail: 'A visible white change on the oral mucosa that cannot be wiped away. The white color is due to thickening of the keratin layer (keratosis) or increased epithelial thickness.' },
      { label: 'Differential diagnosis', detail: 'Leukoplakia (potentially malignant), Frictional/traumatic keratosis (benign), Candidiasis (fungal, wipeable), Lichen planus, Chemical burn, Smoker\'s keratosis.' },
      { label: 'When to worry', detail: 'If the white lesion is in a high-risk site (floor of mouth, lateral/ventral tongue, soft palate), is non-homogeneous (speckled), or persists after removing irritants — biopsy is indicated.' },
      { label: 'High-risk sites', detail: 'Floor of mouth, ventral/lateral tongue, and soft palate have the highest malignant transformation rates. Lesions in these locations need urgent evaluation.' },
      { label: 'Homogeneous vs non-homogeneous', detail: 'Homogeneous (uniform white, flat) = lower risk. Non-homogeneous (speckled red-white, verrucous, nodular) = significantly higher risk of dysplasia/malignancy.' },
      { label: 'Key concern', detail: 'Any white lesion persisting beyond 2 weeks after eliminating obvious causes requires biopsy. AI detection of white lesions should always trigger clinical referral.' },
    ],
    riskFactors: [
      'Tobacco use (all forms)',
      'Alcohol consumption',
      'Chronic friction or irritation',
      'Areca nut chewing',
      'Poor oral hygiene',
      'Age over 40',
    ],
    symptoms: [
      'White or greyish patch on oral mucosa',
      'Patch cannot be scraped off (unlike candidiasis)',
      'May be smooth or rough',
      'Usually painless',
      'May become thickened over time',
      'Can develop red areas (speckled)',
    ],
    prevention: [
      'Cessation of all tobacco products',
      'Limit alcohol consumption',
      'Remove sources of chronic irritation',
      'Maintain good oral hygiene',
      'Regular oral screening',
      'Diet rich in antioxidants',
    ],
    treatment: [
      'Eliminate causative factors (tobacco, alcohol, irritation)',
      'Clinical examination and biopsy',
      'Surgical excision if dysplasia is present',
      'Laser ablation or cryotherapy',
      'Regular follow-up every 3-6 months',
      'Topical retinoids in selected cases',
    ],
    severity: 'High',
  },

  'red lesion': {
    name: 'Red Lesion',
    aka: ['Red Patch', 'Erythematous Lesion', 'Erythroplakia-like'],
    category: 'Lesion',
    summary:
      'A red-colored change on the oral mucosa. Red lesions are inherently more concerning than white lesions because a much higher percentage prove to be dysplastic or malignant. Any persistent red lesion requires urgent biopsy.',
    points: [
      { label: 'What it is', detail: 'A red, velvety or granular area on the oral mucosa. The red color is due to thinning of the epithelium, allowing underlying blood vessels to show through.' },
      { label: 'Danger level', detail: 'Red lesions are far more dangerous than white lesions. Erythroplakia has a 90% rate of severe dysplasia or carcinoma at biopsy — much higher than leukoplakia.' },
      { label: 'Differential diagnosis', detail: 'Erythroplakia (most dangerous), Erythematous candidiasis (fungal, may be wipeable), Inflammatory lesions, Vascular lesions, Early squamous cell carcinoma.' },
      { label: 'High-risk sites', detail: 'Floor of mouth, ventral tongue, soft palate, and retromolar area are the highest-risk locations for red lesions.' },
      { label: 'Appearance', detail: 'Smooth, velvety, granular, or speckled (red and white mixed). Borders may be well-defined or ill-defined. Often asymptomatic, which delays detection.' },
      { label: 'Key concern', detail: 'Any red lesion persisting beyond 14 days must be biopsied urgently. Red lesions have the highest malignant potential of all oral lesions.' },
    ],
    riskFactors: [
      'Tobacco use (all forms)',
      'Heavy alcohol consumption',
      'Combined tobacco and alcohol use',
      'Age over 50',
      'Poor nutrition',
      'Chronic candidiasis',
    ],
    symptoms: [
      'Bright red, velvety patch in the mouth',
      'Patch is flat and smooth',
      'May bleed easily',
      'Usually painless',
      'Burning sensation with spicy foods',
      'Often on floor of mouth, tongue, or soft palate',
    ],
    prevention: [
      'Immediate cessation of all tobacco',
      'Eliminate or limit alcohol',
      'Regular oral cancer screening',
      'Maintain excellent oral hygiene',
      'Treat oral infections promptly',
      'Nutritional support with vitamins',
    ],
    treatment: [
      'Urgent biopsy is mandatory',
      'Surgical excision with clear margins',
      'Laser excision',
      'Close follow-up every 1-3 months',
      'Aggressive elimination of risk factors',
      'Multidisciplinary oncology care',
    ],
    severity: 'Critical',
  },

  'texture abnormality': {
    name: 'Texture Abnormality',
    aka: ['Surface Irregularity', 'Mucosal Texture Change'],
    category: 'Finding',
    summary:
      'Any change in the surface texture of the oral mucosa, including roughness, granularity, nodularity, or loss of normal papillary pattern. While often benign, persistent texture changes warrant clinical evaluation.',
    points: [
      { label: 'What it is', detail: 'A deviation from the normal smooth, moist appearance of oral mucosa. Can include roughness, granularity, nodularity, fissuring, or loss of normal surface architecture.' },
      { label: 'Causes', detail: 'Frictional keratosis, tobacco-related changes, nicotine stomatitis, lichen planus, dysplasia, early carcinoma, fungal infections, or inflammatory conditions.' },
      { label: 'Significance', detail: 'Most texture changes are benign (especially frictional keratosis from chronic irritation). However, persistent or progressive texture changes, especially in tobacco users, need evaluation.' },
      { label: 'Nicotine stomatitis', detail: 'Seen in smokers — the palate develops white bumps with red centers (inflamed minor salivary gland ducts). Usually benign and reversible with smoking cessation.' },
      { label: 'When to worry', detail: 'If texture change is progressive, associated with color change, in a high-risk site, or in a tobacco user — clinical evaluation and possible biopsy is indicated.' },
      { label: 'Key concern', detail: 'AI-detected texture abnormalities should be correlated with clinical findings. Isolated texture changes without color changes are usually lower risk.' },
    ],
    riskFactors: [
      'Tobacco use (especially smoking)',
      'Chronic friction or irritation',
      'Hot food and beverage consumption',
      'Poor oral hygiene',
      'Ill-fitting dentures',
    ],
    symptoms: [
      'Rough or irregular surface texture',
      'Granular or nodular feel',
      'Loss of normal smooth mucosal surface',
      'May be visible as slight color variation',
      'Usually painless',
    ],
    prevention: [
      'Cessation of tobacco use',
      'Remove sources of chronic irritation',
      'Maintain good oral hygiene',
      'Regular dental check-ups',
      'Avoid extremely hot foods and beverages',
    ],
    treatment: [
      'Eliminate causative factors',
      'Clinical examination',
      'Biopsy if persistent or progressive',
      'Monitor for changes every 3-6 months',
      'Address underlying conditions',
    ],
    severity: 'Low',
  },

  'color abnormality': {
    name: 'Color Abnormality',
    aka: ['Pigmentation Change', 'Mucosal Discoloration'],
    category: 'Finding',
    summary:
      'Any change in the normal color of the oral mucosa, including redness, whiteness, dark pigmentation, or blue-grey discoloration. Most are benign, but some indicate serious conditions requiring evaluation.',
    points: [
      { label: 'What it is', detail: 'A visible change in the color of oral tissues from the normal pinkish-red of healthy mucosa. Can be white, red, dark brown, blue-grey, or black.' },
      { label: 'Benign causes', detail: 'Racial pigmentation, amalgam tattoo, melanotic macule, smoker\'s melanosis, Addison\'s disease, Peutz-Jeghers syndrome.' },
      { label: 'Concerning causes', detail: 'Leukoplakia (white), Erythroplakia (red), Melanoma (dark/black, rare but aggressive), Kaposi sarcoma (purple, HIV-related).' },
      { label: 'When to worry', detail: 'New, changing, or progressive color changes — especially dark pigmented lesions — need urgent evaluation. Oral melanoma is rare but extremely aggressive.' },
      { label: 'Smoker\'s melanosis', detail: 'Brown pigmentation from smoking, usually on gums and buccal mucosa. Benign and often reversible with smoking cessation.' },
      { label: 'Key concern', detail: 'AI-detected color abnormalities should be monitored. Any new or changing pigmented lesion requires clinical evaluation to rule out melanoma.' },
    ],
    riskFactors: [
      'Tobacco use',
      'Certain medications',
      'Genetic conditions',
      'Sun exposure (lip pigmentation)',
      'Hormonal changes',
      'Chronic inflammation',
    ],
    symptoms: [
      'Visible color change in oral mucosa',
      'May be white, red, brown, or blue-grey',
      'Usually painless',
      'May be localized or diffuse',
      'May change over time',
    ],
    prevention: [
      'Cessation of tobacco',
      'Sun protection for lips',
      'Regular oral screening',
      'Maintain good oral hygiene',
      'Monitor any existing pigmented lesions for changes',
    ],
    treatment: [
      'Clinical examination',
      'Biopsy if new, changing, or suspicious',
      'Eliminate causative factors (tobacco, medications)',
      'Monitor stable lesions every 6-12 months',
      'Surgical excision if indicated',
    ],
    severity: 'Low',
  },
};

export function searchDiseases(query: string): DiseaseInfo[] {
  const q = query.toLowerCase();
  const results: DiseaseInfo[] = [];

  for (const [key, info] of Object.entries(DISEASE_KNOWLEDGE_BASE)) {
    if (
      q.includes(key) ||
      q.includes(info.name.toLowerCase()) ||
      info.aka.some((aka) => q.includes(aka.toLowerCase())) ||
      info.category.toLowerCase().includes(q) ||
      info.symptoms.some((s) => q.includes(s.toLowerCase().split(' ')[0]))
    ) {
      results.push(info);
    }
  }

  return results;
}

export function formatDiseaseInfo(disease: DiseaseInfo): string {
  const lines: string[] = [];
  lines.push(`**${disease.name}** (${disease.category})`);
  lines.push('');
  lines.push(disease.summary);
  lines.push('');
  lines.push('**Key Information:**');
  disease.points.forEach((p, i) => {
    lines.push(`${i + 1}. **${p.label}:** ${p.detail}`);
  });
  lines.push('');
  lines.push('**Risk Factors:**');
  disease.riskFactors.forEach((r) => lines.push(`• ${r}`));
  lines.push('');
  lines.push('**Symptoms:**');
  disease.symptoms.forEach((s) => lines.push(`• ${s}`));
  lines.push('');
  lines.push('**Prevention:**');
  disease.prevention.forEach((p) => lines.push(`• ${p}`));
  lines.push('');
  lines.push('**Treatment:**');
  disease.treatment.forEach((t) => lines.push(`• ${t}`));
  return lines.join('\n');
}
