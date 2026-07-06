import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send,
  Bot,
  User,
  Globe,
  Sparkles,
  AlertTriangle,
  Search,
  ExternalLink,
  BookOpen,
  Loader2,
} from 'lucide-react';
import { useScanStore } from '../stores/scanStore';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { cn } from '../lib/utils';
import {
  DISEASE_KNOWLEDGE_BASE,
  searchDiseases,
  formatDiseaseInfo,
  type DiseaseInfo,
} from '../lib/diseaseKnowledge';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  sources?: { title: string; snippet: string; url: string }[];
  diseaseInfo?: DiseaseInfo;
  isSearching?: boolean;
}

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'te', label: 'తెలుగు' },
  { code: 'ta', label: 'தமிழ்' },
  { code: 'kn', label: 'ಕನ್ನಡ' },
  { code: 'ml', label: 'മലയാളം' },
  { code: 'mr', label: 'मराठी' },
  { code: 'gu', label: 'ગુજરાતી' },
  { code: 'bn', label: 'বাংলা' },
];

const SUGGESTIONS = [
  'Explain my risk score',
  'What is leukoplakia?',
  'What is oral submucous fibrosis?',
  'How can I quit tobacco?',
  'What are the symptoms of oral cancer?',
  'What do the heatmaps show?',
  'Tell me about erythroplakia',
  'What is lichen planus?',
];

async function searchWeb(query: string): Promise<{ results: { title: string; snippet: string; url: string }[]; wikiInfo: { title: string; extract: string } | null }> {
  try {
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
    const apiUrl = `${supabaseUrl}/functions/v1/ai-search`;
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${anonKey}`,
        apikey: anonKey,
      },
      body: JSON.stringify({ query }),
    });
    if (!response.ok) throw new Error('Search failed');
    return await response.json();
  } catch {
    return { results: [], wikiInfo: null };
  }
}

function generateLocalResponse(query: string, report: ReturnType<typeof useScanStore.getState>['currentReport'], lang: string): { content: string; diseaseInfo?: DiseaseInfo } {
  const q = query.toLowerCase();
  const isHindi = lang === 'hi';

  // Check for disease queries first
  const diseases = searchDiseases(query);
  if (diseases.length > 0) {
    const disease = diseases[0];
    return {
      content: formatDiseaseInfo(disease),
      diseaseInfo: disease,
    };
  }

  // Check for specific disease names
  for (const [key, info] of Object.entries(DISEASE_KNOWLEDGE_BASE)) {
    if (q.includes(key) || info.aka.some((aka) => q.includes(aka.toLowerCase()))) {
      return {
        content: formatDiseaseInfo(info),
        diseaseInfo: info,
      };
    }
  }

  // Risk score
  if (q.includes('risk') || q.includes('score') || q.includes('my report')) {
    if (report) {
      const a = report.assessment;
      return {
        content: isHindi
          ? `आपका रिस्क स्कोर ${a.score} है, जिसे "${a.level}" श्रेणी में वर्गीकृत किया गया है।\n\n**मुख्य कारक:**\n${a.factors.map(f => `• ${f.label}: +${f.points}`).join('\n')}\n\n**अनुशंसा:**\n${a.recommendations.map(r => `• ${r}`).join('\n')}`
          : `Your risk score is **${a.score}**, classified as **"${a.level}"** risk.\n\n**Key Contributing Factors:**\n${a.factors.map(f => `• ${f.label}: +${f.points} points`).join('\n')}\n\n**Recommendations:**\n${a.recommendations.map(r => `• ${r}`).join('\n')}`,
      };
    }
  }

  // Quit tobacco
  if (q.includes('quit') || q.includes('stop tobacco') || q.includes('tobacco cessation') || q.includes('how to stop')) {
    return {
      content: isHindi
        ? `**तंबाकू छोड़ने के लिए संपूर्ण गाइड:**\n\n1. **निकोटीन रिप्लेसमेंट थेरेपी (NRT):** निकोटीन पैच, गम, या लोजेंग का उपयोग करें\n2. **हेल्पलाइन:** टोबैको सेसेशन हेल्पलाइन पर कॉल करें\n3. **परामर्श:** व्यवहारिक थेरेपी और सहायता समूह जुड़ें\n4. **ट्रिगर्स से बचें:** उन स्थितियों से बचें जहां आप तंबाकू उपयोग करते हैं\n5. **धीरे-धीरे कम करें:** दैनिक उपयोग को धीरे-धीरे घटाएं\n6. **विकल्प खोजें:** मसालेदार चीज़ चबाने के बजाय स्वस्थ विकल्प चुनें\n7. **सपोर्ट सिस्टम:** परिवार और दोस्तों से सहायता लें\n8. **एक्सरसाइज:** तनाव कम करने के लिए नियमित व्यायाम करें\n\n**तंबाकू छोड़ने के फायदे:**\n• 20 मिनट में: रक्तचाप सामान्य होता है\n• 24 घंटे में: हार्ट अटैक का जोखिम कम\n• 1 साल में: कोरोनरी हार्ट डिज़ीज़ का जोखिम आधा\n• 5 साल में: ओरल कैंसर का जोखिम 50% कम\n• 10 साल में: फेफड़े का कैंसर का जोखिम आधा`
        : `**Complete Guide to Quitting Tobacco:**\n\n1. **Nicotine Replacement Therapy (NRT):** Use nicotine patches, gum, or lozenges to manage cravings\n2. **Helpline:** Call the National Tobacco Cessation Quitline\n3. **Counseling:** Join behavioral therapy and support groups\n4. **Avoid Triggers:** Identify and avoid situations where you use tobacco\n5. **Gradual Reduction:** Slowly decrease daily usage\n6. **Find Alternatives:** Chew healthy substitutes instead of gutka/khaini\n7. **Support System:** Enlist family and friends for support\n8. **Exercise:** Regular physical activity reduces stress and cravings\n\n**Benefits of Quitting:**\n• Within 20 minutes: Blood pressure normalizes\n• Within 24 hours: Heart attack risk decreases\n• Within 1 year: Coronary heart disease risk halves\n• Within 5 years: Oral cancer risk drops by 50%\n• Within 10 years: Lung cancer risk halves`,
    };
  }

  // Heatmap explanation
  if (q.includes('heatmap') || q.includes('gradcam') || q.includes('heat map')) {
    return {
      content: `**Understanding AI Heatmaps (GradCAM):**\n\n**What are Heatmaps?**\nGradCAM (Gradient-weighted Class Activation Mapping) heatmaps show which regions of your oral images the AI model focused on when making its predictions.\n\n**How to Read Them:**\n• **Red areas:** High importance — the AI found these regions most suspicious\n• **Yellow/Orange areas:** Moderate importance\n• **Blue/Green areas:** Low importance — normal tissue\n\n**Why They Matter:**\n1. **Explainability:** They make AI decisions transparent — you can see WHERE the model looked\n2. **Clinical Trust:** Doctors can verify if the AI focused on the right areas\n3. **Quality Check:** If the heatmap focuses on irrelevant areas (like lips instead of mucosa), the finding may be unreliable\n4. **Bounding Boxes:** The colored boxes show the exact location of detected lesions with confidence scores\n\n**In Your Report:**\nEach finding has an associated heatmap overlay on the corresponding image, showing the exact area the AI flagged as suspicious.`,
    };
  }

  // Three finger test
  if (q.includes('three finger') || q.includes('trismus') || q.includes('mouth opening')) {
    return {
      content: `**Three Finger Trismus Test:**\n\n**What is it?**\nA simple self-screening test for restricted mouth opening (trismus). Normal mouth opening should allow three fingers (index, middle, ring) to fit vertically between your upper and lower teeth.\n\n**How to Test:**\n1. Open your mouth as wide as comfortably possible\n2. Try to insert three fingers vertically between your front teeth\n3. If all three fit easily — normal (pass)\n4. If only two fit — mild restriction\n5. If only one or none — significant trismus (fail)\n\n**What Does a Failed Test Mean?**\n• **Trismus** — restricted mouth opening\n• Strong indicator of **Oral Submucous Fibrosis (OSMF)** — a potentially precancerous condition\n• May also indicate: infection, trauma, TMJ disorders, or post-surgical scarring\n• In tobacco/gutka users, it strongly suggests OSMF\n\n**What to Do?**\nIf you failed the test, seek clinical evaluation immediately. OSMF is progressive and early intervention can halt the disease.`,
    };
  }

  // Symptoms
  if (q.includes('symptom') || q.includes('sign') || q.includes('how do i know')) {
    return {
      content: `**Oral Cancer Symptoms — What to Watch For:**\n\n**Early Signs (may be painless):**\n1. White or red patch on the gums, tongue, tonsil, or lining of mouth\n2. A sore or ulcer that does not heal within 2 weeks\n3. A lump or thickening in the cheek or neck\n4. Persistent soreness or feeling something is caught in the throat\n\n**Advanced Signs:**\n5. Difficulty chewing or swallowing\n6. Difficulty moving jaw or tongue\n7. Numbness in the mouth or tongue\n8. Loosening of teeth or pain around teeth\n9. Voice changes or persistent sore throat\n10. Weight loss without explanation\n11. Ear pain (referred pain)\n12. Bleeding in the mouth without cause\n\n**Red Flags — See a Doctor Immediately:**\n• Any ulcer lasting more than 2 weeks\n• Any white or red patch that doesn't go away\n• Any lump in the mouth or neck\n• Difficulty opening mouth fully\n\n**Remember:** Early detection increases 5-year survival from 30% to 80-90%. Don't wait — get screened!`,
    };
  }

  // Prevention
  if (q.includes('prevent') || q.includes('reduce risk') || q.includes('avoid')) {
    return {
      content: `**Oral Cancer Prevention — Complete Guide:**\n\n**1. Eliminate Tobacco (Most Important)**\n• Stop all forms: chewing, smoking, gutka, khaini, pan masala\n• Tobacco causes 80-90% of oral cancers\n• Risk drops 50% within 5 years of quitting\n\n**2. Limit Alcohol**\n• Heavy drinking increases risk 5-6x\n• Tobacco + alcohol = 15x risk (multiplicative)\n• Limit to ≤2 drinks per occasion\n\n**3. Avoid Areca Nut / Betel Quid**\n• Supari, gutka, pan masala all contain areca nut\n• Areca nut is a Group 1 carcinogen (WHO)\n• Directly causes OSMF and oral cancer\n\n**4. Eat a Healthy Diet**\n• Fruits and vegetables rich in antioxidants (vitamins A, C, E)\n• Beta-carotene and lycopene protect oral mucosa\n• Avoid very hot, spicy, or processed foods\n\n**5. Maintain Oral Hygiene**\n• Brush twice daily, floss daily\n• Fix ill-fitting dentures or rough teeth\n• Regular dental check-ups every 6 months\n\n**6. Get Screened Regularly**\n• Annual oral cancer screening\n• Monthly self-examination\n• Use tools like OralScan AI for early detection\n\n**7. HPV Vaccination**\n• HPV-16 is linked to oral cancer (especially base of tongue, tonsils)\n• HPV vaccination (Gardasil) can prevent infection\n\n**8. Sun Protection**\n• Use SPF lip balm for lip cancer prevention\n• Avoid excessive sun exposure`,
    };
  }

  // Hello
  if (q.includes('hello') || q.includes('hi') || q.includes('hey') || q.includes('namaste')) {
    return {
      content: isHindi
        ? 'नमस्ते! मैं OralScan AI असिस्टेंट हूं। मैं आपकी रिपोर्ट, ओरल बीमारियों, रिस्क फैक्टर, और तंबाकू छोड़ने के बारे में जानकारी दे सकता हूं। मैं वेब पर भी खोज कर अधिक जानकारी प्राप्त कर सकता हूं। कोई भी सवाल पूछें!'
        : 'Hello! I am your OralScan AI Assistant. I can explain your report, oral diseases, risk factors, and tobacco cessation. I can also search the web for additional information. Ask me anything about oral health!',
    };
  }

  // Default — will trigger web search
  return {
    content: isHindi
      ? 'मुझे आपके प्रश्न के बारे में अधिक जानकारी खोजने दें...'
      : 'Let me search for more information on that topic...',
  };
}

function needsWebSearch(query: string, localResponse: string): boolean {
  const q = query.toLowerCase();
  // If the local response is just the "let me search" fallback, always search
  if (localResponse.includes('Let me search') || localResponse.includes('खोजने दें')) {
    return true;
  }
  // Also search for queries that seem to ask for current/latest info
  if (q.includes('latest') || q.includes('news') || q.includes('recent') || q.includes('current') || q.includes('2024') || q.includes('2025') || q.includes('2026')) {
    return true;
  }
  // Search for treatment centers/hospitals
  if (q.includes('hospital') || q.includes('clinic') || q.includes('near me') || q.includes('doctor near')) {
    return true;
  }
  return false;
}

export default function Chatbot() {
  const { currentReport } = useScanStore();
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: currentReport
        ? `Hello! I'm your **OralScan AI Assistant**. I can see your latest report shows **"${currentReport.assessment.level}"** risk with a score of **${currentReport.assessment.score}**.\n\nI can:\n• Explain your report and risk factors\n• Provide detailed information about oral diseases (leukoplakia, erythroplakia, OSMF, lichen planus, oral cancer, and more)\n• Search the web for the latest oral health information\n• Help with tobacco cessation guidance\n• Answer any oral health question\n\nAsk me anything!`
        : 'Hello! I am your **OralScan AI Assistant**. I can provide detailed information about oral diseases, risk factors, symptoms, prevention, and treatment. I can also search the web for the latest information. Ask me anything about oral health!',
    },
  ]);
  const [input, setInput] = useState('');
  const [lang, setLang] = useState('en');
  const [langOpen, setLangOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const handleSend = async (text?: string) => {
    const message = text ?? input;
    if (!message.trim()) return;

    setMessages((prev) => [...prev, { role: 'user', content: message }]);
    setInput('');
    setTyping(true);

    // First, generate local response
    const local = generateLocalResponse(message, currentReport, lang);
    const shouldSearch = needsWebSearch(message, local.content);

    if (shouldSearch) {
      // Show searching indicator
      setTyping(false);
      setMessages((prev) => [...prev, { role: 'assistant', content: 'Searching the web for the latest information...', isSearching: true }]);

      // Perform web search
      const searchResult = await searchWeb(message);

      // Remove the searching message
      setMessages((prev) => prev.filter((m) => !m.isSearching));

      if (searchResult.results.length > 0 || searchResult.wikiInfo) {
        let webContent = '';

        if (searchResult.wikiInfo) {
          webContent += `**${searchResult.wikiInfo.title}**\n\n${searchResult.wikiInfo.extract}\n\n`;
        }

        // If we also have a local disease match, include it
        if (local.diseaseInfo) {
          webContent = formatDiseaseInfo(local.diseaseInfo) + '\n\n---\n\n' + webContent;
        }

        if (searchResult.results.length > 0) {
          webContent += `**Web Search Results:**\n\n`;
          searchResult.results.forEach((r, i) => {
            webContent += `${i + 1}. **${r.title}**\n   ${r.snippet}\n   Source: ${r.url}\n\n`;
          });
        }

        setMessages((prev) => [...prev, {
          role: 'assistant',
          content: webContent || local.content,
          sources: searchResult.results,
          diseaseInfo: local.diseaseInfo,
        }]);
        setTyping(false);
        return;
      }
    }

    // Use local response (with a small delay for natural feel)
    await new Promise((r) => setTimeout(r, 600 + Math.random() * 400));

    setMessages((prev) => [...prev, {
      role: 'assistant',
      content: local.content,
      diseaseInfo: local.diseaseInfo,
    }]);
    setTyping(false);
  };

  const currentLang = LANGUAGES.find((l) => l.code === lang);

  const renderContent = (content: string) => {
    // Simple markdown-like rendering
    const lines = content.split('\n');
    return lines.map((line, i) => {
      if (line.startsWith('**') && line.endsWith('**')) {
        return <p key={i} className="font-bold text-white mt-2 mb-1">{line.slice(2, -2)}</p>;
      }
      if (line.startsWith('• ') || line.match(/^\d+\.\s/)) {
        return <p key={i} className="ml-3 text-sm leading-relaxed">{line}</p>;
      }
      if (line.startsWith('---')) {
        return <hr key={i} className="my-3 border-white/10" />;
      }
      if (line.startsWith('Source: ')) {
        return <p key={i} className="ml-3 text-xs text-info break-all">{line}</p>;
      }
      if (line.trim() === '') {
        return <div key={i} className="h-2" />;
      }
      // Inline bold
      const parts = line.split(/\*\*(.*?)\*\*/g);
      return (
        <p key={i} className="text-sm leading-relaxed">
          {parts.map((part, j) =>
            j % 2 === 1 ? <span key={j} className="font-bold text-white">{part}</span> : part
          )}
        </p>
      );
    });
  };

  return (
    <div className="min-h-[calc(100vh-7rem)] p-4 sm:p-6 max-w-4xl mx-auto flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-accent to-accent-700 flex items-center justify-center shadow-glow-sm">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-display text-xl font-bold text-white">AI Assistant</h1>
            <p className="text-xs text-muted flex items-center gap-1">
              <Search className="w-3 h-3" /> Web-Enabled • Multilingual • 24/7
            </p>
          </div>
        </div>

        {/* Language Selector */}
        <div className="relative">
          <button
            onClick={() => setLangOpen(!langOpen)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-card border border-white/[0.06] text-sm text-white hover:bg-card-elevated transition-all"
          >
            <Globe className="w-4 h-4 text-accent-400" />
            {currentLang?.label}
          </button>
          {langOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-full right-0 mt-2 w-48 glass-card rounded-xl border border-white/[0.08] shadow-card-hover z-50 p-2"
            >
              {LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  onClick={() => { setLang(l.code); setLangOpen(false); }}
                  className={cn(
                    'w-full px-3 py-2 rounded-lg text-left text-sm transition-colors',
                    lang === l.code ? 'bg-accent/10 text-accent-300' : 'text-neutral-300 hover:bg-white/5',
                  )}
                >
                  {l.label}
                </button>
              ))}
            </motion.div>
          )}
        </div>
      </div>

      {/* Chat Container */}
      <Card className="flex-1 flex flex-col overflow-hidden">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 min-h-[400px]">
          <AnimatePresence>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn('flex gap-3', msg.role === 'user' && 'flex-row-reverse')}
              >
                <div
                  className={cn(
                    'w-9 h-9 rounded-xl flex items-center justify-center shrink-0',
                    msg.role === 'assistant'
                      ? 'bg-gradient-to-br from-accent to-accent-700'
                      : 'bg-white/5 border border-white/10',
                  )}
                >
                  {msg.role === 'assistant' ? (
                    msg.isSearching ? <Loader2 className="w-5 h-5 text-white animate-spin" /> : <Bot className="w-5 h-5 text-white" />
                  ) : (
                    <User className="w-5 h-5 text-neutral-300" />
                  )}
                </div>
                <div
                  className={cn(
                    'max-w-[85%] rounded-2xl px-4 py-3',
                    msg.role === 'assistant'
                      ? 'bg-white/[0.03] border border-white/[0.06] text-neutral-100'
                      : 'bg-accent/10 border border-accent/20 text-white',
                  )}
                >
                  {msg.isSearching ? (
                    <div className="flex items-center gap-2">
                      <Loader2 className="w-4 h-4 text-accent-400 animate-spin" />
                      <span className="text-sm text-muted">{msg.content}</span>
                    </div>
                  ) : (
                    <div className="space-y-0.5">
                      {renderContent(msg.content)}
                      {msg.sources && msg.sources.length > 0 && (
                        <div className="mt-3 pt-3 border-t border-white/10">
                          <p className="text-xs text-muted flex items-center gap-1 mb-2">
                            <ExternalLink className="w-3 h-3" /> Sources:
                          </p>
                          {msg.sources.map((src, j) => (
                            <a
                              key={j}
                              href={src.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block text-xs text-info hover:text-info-600 truncate mb-1"
                            >
                              {j + 1}. {src.title}
                            </a>
                          ))}
                        </div>
                      )}
                      {msg.diseaseInfo && (
                        <div className="mt-3 pt-3 border-t border-white/10">
                          <p className="text-xs text-muted flex items-center gap-1">
                            <BookOpen className="w-3 h-3" /> Detailed disease information provided from OralScan knowledge base
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {typing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex gap-3"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent to-accent-700 flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl px-4 py-3 flex items-center gap-1">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-2 h-2 rounded-full bg-accent-400"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                  />
                ))}
              </div>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggestions */}
        {messages.length <= 1 && (
          <div className="px-4 sm:px-6 pb-3">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-accent-400" />
              <span className="text-xs text-muted">Suggested questions — tap to ask</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => handleSend(s)}
                  className="px-3 py-1.5 rounded-full text-xs bg-white/5 border border-white/10 text-neutral-300 hover:bg-accent/10 hover:border-accent/20 hover:text-white transition-all"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="p-4 border-t border-white/[0.06]">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about any oral disease, symptom, treatment, or your report..."
              className="flex-1 h-12 px-4 rounded-xl bg-neutral-100 text-neutral-900 placeholder:text-neutral-400 border border-neutral-200 focus:outline-none focus:border-accent"
            />
            <Button size="icon" onClick={() => handleSend()} disabled={!input.trim()}>
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </Card>

      {/* Disclaimer */}
      <div className="flex items-start gap-2 mt-3 p-3 rounded-xl bg-accent/5 border border-accent/15">
        <AlertTriangle className="w-4 h-4 text-accent-400 mt-0.5 shrink-0" />
        <p className="text-xs text-accent-300">
          AI Assistant provides general information and web search results, not medical advice. Always consult a qualified dentist or oral medicine specialist for diagnosis and treatment.
        </p>
      </div>
    </div>
  );
}
