import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  X, 
  Cpu, 
  Sliders, 
  Layers, 
  FileText, 
  User, 
  Search, 
  Clock, 
  ImageIcon,
  Compass,
  CheckCircle2
} from "lucide-react";

export interface TourStep {
  title: string;
  description: string;
  view: "home" | "chat" | "studio" | "workflow" | "documents" | "marketplace" | "profile" | "history";
  highlightText: string;
}

export const TOUR_STEPS: TourStep[] = [
  {
    title: "Welcome to Arcene AI Hub!",
    description: "Welcome to your high-performance workspace control center. This unified dashboard maps compile nodes, active subscriber limits, and connects local carrier wallets directly inside the sandbox.",
    view: "home",
    highlightText: "Here you can check real-time pipeline status, multi-model compute latencies, and local MTN & Airtel billing limits."
  },
  {
    title: "AI Specialist Chat",
    description: "Meet your expert AI workforce. You can instantly converse with specialized model weights, swap agent templates mid-conversation, and trigger deep contextual computations in real-time.",
    view: "chat",
    highlightText: "Access pre-trained agents like Code Compilers, SEO Copywriters, and Business Consultants instantly."
  },
  {
    title: "Conversation Ledger",
    description: "Every brainstorm, query, and output is documented inside your history log sheets. Run instant searches across old transcripts, pin priority threads, and resume previous sessions in seconds.",
    view: "history",
    highlightText: "Your chat history is persisted across sessions so you never lose high-consequence insights."
  },
  {
    title: "Creative Multi-Media Studio",
    description: "Design high-fidelity visual assets, raw photo styles, and synthetic deep video loops. Adjust creative prompt weights, test custom style seeds, and generate cinematic media render streams.",
    view: "studio",
    highlightText: "Generate photographic mockups, custom designs, and drone cinematics matched automatically."
  },
  {
    title: "Smart Pipelines Orchestrator",
    description: "Chain logical tasks sequentially. Pipe raw text input across multiple specialized agents—such as summarizing a briefing document, translating it to spanish, and formulating an optimized marketing post—with a single run.",
    view: "workflow",
    highlightText: "Create automated chains that transform rough briefing summaries into beautiful public assets."
  },
  {
    title: "Doc OCR Takeaways Compiler",
    description: "Upload long business blueprints, financial plans, or raw text blocks. Arcene digitizes pages instantly, pulling essential bullet points, core projections, and critical highlights in seconds.",
    view: "documents",
    highlightText: "Compress hours of physical study into readable briefs."
  },
  {
    title: "Specialist Agents Marketplace",
    description: "Browse and instantly activate specialized model bundles trained on industry-specific objectives (e.g., Legal Counselors, Fitness Structurers, Code Refactorers). Expand your agent capabilities with 1-click integrations.",
    view: "marketplace",
    highlightText: "Enhance your toolbox with bespoke specialized models designed for specific tasks."
  },
  {
    title: "Carrier Wallet / Account Portal",
    description: "Arcene bypasses standard play limits by connecting direct local carrier APIs like MTN MoMo and Airtel Money. Upload transaction credentials to buy unlimited PRO quotas instantly.",
    view: "profile",
    highlightText: "Configure custom language sets, update security passwords, and toggle subscription nodes directly."
  }
];

interface TourGuideProps {
  isActive: boolean;
  onClose: () => void;
  theme: string;
  emulatorView: string;
  setEmulatorView: (view: any) => void;
  userName?: string;
}

export function TourGuide({
  isActive,
  onClose,
  theme,
  emulatorView,
  setEmulatorView,
  userName = "Operator"
}: TourGuideProps) {
  const [currentStep, setCurrentStep] = React.useState(0);

  // Auto sync view on step change
  React.useEffect(() => {
    if (isActive && TOUR_STEPS[currentStep]) {
      setEmulatorView(TOUR_STEPS[currentStep].view);
    }
  }, [currentStep, isActive, setEmulatorView]);

  if (!isActive) return null;

  const stepInfo = TOUR_STEPS[currentStep];
  const isDark = theme === "dark";
  const progressPercent = ((currentStep + 1) / TOUR_STEPS.length) * 100;

  const handleNext = () => {
    if (currentStep < TOUR_STEPS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      // Completed!
      onClose();
      setCurrentStep(0);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSkip = () => {
    onClose();
    setCurrentStep(0);
  };

  // Get active view icon
  const getStepIcon = (view: string) => {
    switch (view) {
      case "home": return <Sliders className="w-5 h-5 text-purple-400" />;
      case "chat": return <Cpu className="w-5 h-5 text-indigo-400" />;
      case "history": return <Clock className="w-5 h-5 text-pink-400" />;
      case "studio": return <ImageIcon className="w-5 h-5 text-fuchsia-400" />;
      case "workflow": return <Layers className="w-5 h-5 text-violet-400" />;
      case "documents": return <FileText className="w-5 h-5 text-teal-400" />;
      case "marketplace": return <Search className="w-5 h-5 text-amber-400" />;
      case "profile": return <User className="w-5 h-5 text-sky-400" />;
      default: return <Compass className="w-5 h-5 text-purple-405" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in pointer-events-none">
      <div className="absolute inset-0 pointer-events-auto" onClick={handleSkip} />
      
      {/* Tour Dialog Box */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className={`relative max-w-lg w-full rounded-3xl border shadow-2xl p-6 md:p-8 overflow-hidden pointer-events-auto ${
          isDark 
            ? "bg-[#0b0f19]/95 border-purple-500/30 text-white shadow-purple-950/20" 
            : "bg-white/95 border-slate-200/80 text-slate-800 shadow-slate-200/50"
        }`}
        id="interactive-tour-modal-container"
      >
        {/* Progress path banner */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-slate-800/10">
          <div 
            className="h-full bg-gradient-to-r from-purple-500 via-indigo-500 to-teal-400 transition-all duration-300" 
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Top Close / Skip */}
        <div className="flex items-center justify-between mb-5 select-none mt-2">
          <div className="flex items-center gap-2">
            <span className="p-1 px-2.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider bg-purple-500/10 text-purple-400 border border-purple-500/20">
              Onboarding Module
            </span>
            <span className="text-[10px] uppercase font-mono text-slate-450 font-bold">
              Step {currentStep + 1} of {TOUR_STEPS.length}
            </span>
          </div>
          <button 
            onClick={handleSkip}
            className={`p-1.5 rounded-lg border transition ${
              isDark 
                ? "border-slate-800 bg-slate-900/40 hover:bg-slate-900 text-slate-400 hover:text-white" 
                : "border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-black"
            }`}
            title="Skip Guide Tour"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Active Stage Presentation */}
        <div className="space-y-4 text-left">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center border shrink-0 ${
              isDark ? "bg-purple-950/20 border-purple-800/30" : "bg-purple-50 border-purple-100"
            }`}>
              {getStepIcon(stepInfo.view)}
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-extrabold tracking-tight flex items-center gap-1.5 leading-snug">
                <span>{stepInfo.title}</span>
                {currentStep === 0 && <Sparkles className="w-4 h-4 text-amber-400 fill-amber-400/20 animate-pulse" />}
              </h3>
              <p className={`text-[10px] font-mono uppercase tracking-wide font-semibold ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                Simulating View: <span className="text-purple-500 underline decoration-purple-500/40">{stepInfo.view}</span>
              </p>
            </div>
          </div>

          <p className={`text-xs leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`}>
            {stepInfo.description}
          </p>

          {/* Highlight Callout Box */}
          <div className={`p-3.5 rounded-2xl border text-xs leading-relaxed ${
            isDark 
              ? "bg-[#0d1321]/80 border-slate-800 text-slate-305" 
              : "bg-slate-50 border-slate-150 text-slate-700"
          }`}>
            <span className="text-[9px] uppercase font-mono font-extrabold tracking-wider text-purple-400 block mb-1">
              ⭐ Insider Tip for {userName}
            </span>
            <span className="text-xs">
              {stepInfo.highlightText}
            </span>
          </div>
        </div>

        {/* Footer Navigation controls */}
        <div className="flex items-center justify-between border-t border-slate-800/10 pt-5 mt-6">
          <button 
            onClick={handleSkip}
            className={`text-xs font-semibold py-2 px-3.5 rounded-xl transition ${
              isDark ? "text-slate-450 hover:text-white hover:bg-slate-900/40" : "text-slate-500 hover:text-black hover:bg-slate-100"
            }`}
          >
            Skip Guide
          </button>

          <div className="flex items-center gap-2">
            {currentStep > 0 && (
              <button
                onClick={handleBack}
                className={`flex items-center gap-2 py-2 px-3.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  isDark 
                    ? "border-slate-800 bg-slate-900/40 hover:bg-slate-900 text-slate-300 hover:text-white" 
                    : "border-slate-200 bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900"
                }`}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back
              </button>
            )}

            <button
              onClick={handleNext}
              className="flex items-center gap-2 py-2 px-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-550 hover:to-indigo-550 text-white font-bold text-xs rounded-xl shadow-lg shadow-purple-600/15 cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <span>{currentStep === TOUR_STEPS.length - 1 ? "Finish Guide" : "Next Step"}</span>
              {currentStep === TOUR_STEPS.length - 1 ? (
                <CheckCircle2 className="w-3.5 h-3.5" />
              ) : (
                <ArrowRight className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
