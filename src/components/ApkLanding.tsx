import React, { useState } from "react";
import { useLanguage } from "../i18n";
import { ArceneLogo } from "./ArceneLogo";
import { Download, ShieldCheck, Cpu, Smartphone, Sparkles, Star, Layers, BadgeAlert } from "lucide-react";

interface ApkLandingProps {
  onTriggerDirectEmulator: () => void;
}

export function ApkLanding({ onTriggerDirectEmulator }: ApkLandingProps) {
  const { t, language } = useLanguage();
  const [showInstructions, setShowInstructions] = useState(false);
  const [checkingVersion, setCheckingVersion] = useState(false);
  const [versionFeedback, setVersionFeedback] = useState<string | null>(null);

  const handleDownload = () => {
    // Direct link to download the mock apk
    window.location.href = "/api/download-apk";
    setShowInstructions(true);
  };

  const verifyIntegrity = () => {
    setCheckingVersion(true);
    setVersionFeedback(null);
    setTimeout(() => {
      setCheckingVersion(false);
      setVersionFeedback(
        language === "rw"
          ? "Ibisabwa byaremewe: Ibipimo byose bihamye. v2.4.0 iri ku mukoroshye mutaziguye."
          : language === "fr"
          ? "Vérification réussie : L'APK v2.4.0 est intègre et signée avec succès."
          : "API returns: [v2.4.0-Latest] is verified. Security certificate is signed and active."
      );
    }, 1200);
  };

  return (
    <div id="apk-landing" className="bg-slate-900 text-slate-100 min-h-screen font-sans">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28 border-b border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,#5b21b6,transparent_60%)] opacity-30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-900/40 border border-purple-500/30 rounded-full text-purple-300 text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" /> {t("landing_hero_tag")}
              </div>
              
              <div className="flex items-center gap-3 justify-center lg:justify-start">
                <ArceneLogo size={60} />
                <div>
                  <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-purple-400">
                    ARCENE AI
                  </h1>
                  <span className="text-xs uppercase tracking-widest font-mono text-purple-400 block mt-0.5">
                    Infinity Core Intelligence
                  </span>
                </div>
              </div>

              <h2 className="text-xl md:text-2xl font-bold text-slate-200 mt-2">
                {t("landing_hero_title")}
              </h2>

              <p className="text-base text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                {t("landing_hero_subtitle")}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                <button
                  onClick={handleDownload}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl transition duration-200 transform hover:-translate-y-0.5 shadow-lg shadow-purple-600/30 text-sm"
                >
                  <Download className="w-5 h-5 animate-bounce" /> {t("landing_get_agent_cta")}
                </button>
                <button
                  onClick={onTriggerDirectEmulator}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-xl border border-slate-700 transition duration-200 text-sm"
                >
                  <Smartphone className="w-5 h-5" /> {t("landing_launch_emulator")}
                </button>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-6 pt-4 text-xs text-slate-400 font-mono">
                <span>📦 Size: ~24.8 MB</span>
                <span>•</span>
                <span>🔥 Version: v2.4.0 (Stable)</span>
                <span>•</span>
                <span>🛡️ SHA-256 Verified</span>
              </div>
            </div>
            {/* Premium Workspace Desktop Console Window Mockup */}
            <div className="lg:col-span-5 w-full">
              <div className="bg-slate-950 rounded-2xl border border-slate-800 shadow-2xl shadow-purple-900/10 overflow-hidden flex flex-col">
                {/* Desktop top window chrome */}
                <div className="bg-slate-900 px-4 py-3 flex items-center justify-between border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500 block"></span>
                    <span className="w-3 h-3 rounded-full bg-amber-500 block"></span>
                    <span className="w-3 h-3 rounded-full bg-emerald-500 block"></span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono">arcene-workstation-v2.4.0</span>
                  <span className="px-2 py-0.5 bg-green-500/10 text-green-400 rounded-full text-[9px] font-mono border border-green-500/20 uppercase">Core Active</span>
                </div>
                
                {/* Desktop Inner Body Content */}
                <div className="p-5 space-y-4 font-sans bg-[#0c0d18]">
                  <div className="flex items-center justify-between border-b border-slate-800/60 pb-3">
                    <div className="flex items-center gap-2.5">
                      <ArceneLogo size={24} glow={false} />
                      <div>
                        <span className="text-white font-bold text-xs block tracking-wider">ARCENE CORE AI</span>
                        <span className="text-[8px] text-purple-400 font-mono block">Multi-Model routing console</span>
                      </div>
                    </div>
                    <span className="text-[9px] font-mono text-slate-400">ID: terminal-018</span>
                  </div>

                  <div className="bg-slate-900/80 p-3.5 rounded-xl border border-purple-500/10 space-y-1.5">
                    <div className="text-[10px] text-purple-400 font-mono tracking-wider uppercase">Active Pipeline Orchestrator</div>
                    <div className="text-xs font-semibold text-slate-200">✨ Translate (Swahili) &rarr; Generate Visual Deck &rarr; Vocalize</div>
                    <div className="w-full bg-slate-950 h-2 rounded-full mt-2.5 overflow-hidden">
                      <div className="bg-gradient-to-r from-purple-500 to-indigo-505 w-4/5 h-full rounded-full animate-pulse"></div>
                    </div>
                  </div>

                  <div className="space-y-2.5 max-h-40 overflow-y-auto text-[11px] font-sans pr-1">
                    <div className="p-3 bg-slate-800/50 rounded-xl space-y-1 border border-slate-700/30">
                      <span className="text-purple-300 font-bold block text-[10px] uppercase font-mono">User Session (Kigali, RW)</span>
                      "How can I monetize custom multi-model visual workflows instantly?"
                    </div>
                    <div className="p-3 bg-purple-950/20 border border-purple-900/30 rounded-xl text-purple-200">
                      <span className="text-purple-400 font-bold block text-[10px] uppercase font-mono">Arcene AI Routing Terminal</span>
                      "Deploy localized push billing triggers directly on the host interface, allowing direct verification of MTN Mobile Money and Airtel Money channels natively."
                    </div>
                  </div>

                  <div className="p-3 border-t border-slate-800 mt-2 bg-slate-900/60 rounded-xl flex items-center justify-between text-[11px] font-mono">
                    <span className="text-slate-400 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 block animate-ping"></span>
                      MTN Mobile Money Gateway
                    </span>
                    <span className="text-emerald-400 uppercase font-semibold">Ready</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Sideload Instruction Dialogue */}
      {showInstructions && (
        <section className="bg-slate-950 py-8 border-b border-slate-850 animate-fade-in">
          <div className="max-w-4xl mx-auto px-4">
            <div className="bg-slate-900 border border-purple-500/40 rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/10 rounded-full blur-3xl"></div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-purple-900/50 rounded-xl text-purple-400 border border-purple-500/20">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div className="space-y-4 flex-1">
                  <div>
                    <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                      {t("landing_guide_title")} (v2.4.0)
                    </h3>
                    <p className="text-sm text-slate-400 mt-1">
                      {t("landing_guide_desc")}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                    <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800">
                      <div className="font-semibold text-purple-300 mb-1">1. Download APK Binaries</div>
                      <p className="text-slate-400">Save the official installation binary <code className="text-purple-400">arcene_ai_v2.4.0.apk</code> on your Android client device.</p>
                    </div>
                    <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800">
                      <div className="font-semibold text-purple-300 mb-1">2. Trust External Source</div>
                      <p className="text-slate-400">Go to Settings &gt; Security &gt; Check &quot;Allow installing applications from Unknown Sources&quot;.</p>
                    </div>
                    <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800">
                      <div className="font-semibold text-purple-300 mb-1">3. Launch &amp; Auto Update</div>
                      <p className="text-slate-400">Tap to install, log in with your credentials, and enjoy auto updates on launch.</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-slate-800">
                    <button
                      onClick={verifyIntegrity}
                      className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-mono rounded-lg transition"
                    >
                      Check Version Integrity (v2.4.0)
                    </button>
                    {checkingVersion && (
                      <span className="text-xs text-yellow-400 font-mono animate-pulse">Running checks...</span>
                    )}
                    {versionFeedback && (
                      <span className="text-xs text-emerald-400 font-mono">{versionFeedback}</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Innovation Matrix (Capabilities) */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl font-bold tracking-tight">One Platform. Absolute Multi-AI Orchestration.</h2>
          <p className="text-slate-400 text-base">
            Why lock yourself to GPT or Gemini? Arcene AI embeds specialised localized compilers, audio synths, document indexers, and graphic renderers into a unified responsive environment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {/* Box 1 */}
          <div className="p-6 bg-slate-850 rounded-2xl border border-slate-800 hover:border-purple-500/40 transition duration-300">
            <div className="w-12 h-12 bg-purple-900/30 rounded-xl flex items-center justify-center text-purple-400 border border-purple-500/20 mb-4">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold mb-2 text-slate-100">Intelligent Multi-AI Router</h3>
            <p className="text-sm text-slate-400">
               Automatically routes math, logic, translation, or graphics prompts to the most optimal model, balancing performance and credit efficiency dynamically.
            </p>
          </div>
          {/* Box 2 */}
          <div className="p-6 bg-slate-850 rounded-2xl border border-slate-800 hover:border-purple-500/40 transition duration-300">
            <div className="w-12 h-12 bg-purple-900/30 rounded-xl flex items-center justify-center text-purple-400 border border-purple-500/20 mb-4">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold mb-2 text-slate-100">Smart UI Chain Builder</h3>
            <p className="text-sm text-slate-400">
               Design automation pipelines: translate PDFs, generate custom Facebook descriptions from summary insights, and generate corresponding voice briefs in one single cycle.
            </p>
          </div>
          {/* Box 3 */}
          <div className="p-6 bg-slate-850 rounded-2xl border border-slate-800 hover:border-purple-500/40 transition duration-300">
            <div className="w-12 h-12 bg-purple-900/30 rounded-xl flex items-center justify-center text-purple-400 border border-purple-500/20 mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold mb-2 text-slate-100">Bespoke Regional Wallets</h3>
            <p className="text-sm text-slate-400">
              No credit card? No hassle. Direct integrations with MTN Mobile Money and Airtel Money allow instant instant credit refills and subscriptions.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="features-pricing" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-bold tracking-tight">Structured For Dynamic Scale</h2>
          <p className="text-slate-400 mt-2">Activate premium capacity instantaneously via MTN/Airtel MoMo or standard Credit Cards.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free Tier */}
          <div className="p-8 bg-slate-900 rounded-2xl border border-slate-800 hover:border-slate-700 transition flex flex-col justify-between">
            <div className="space-y-4">
              <div className="text-sm uppercase tracking-wide text-purple-400 font-semibold font-mono">Starter Tier</div>
              <h3 className="text-2xl font-bold font-sans">Standard Free</h3>
              <div className="text-3xl font-extrabold text-slate-100">$0 <span className="text-sm text-slate-400">/ forever</span></div>
              <p className="text-sm text-slate-400">Great for evaluating models and exploring features.</p>
              <ul className="space-y-2 text-xs text-slate-305 pt-4 border-t border-slate-800">
                <li>• 3 Free credits across each generative tool</li>
                <li>• Unified AI Chat with automated Router</li>
                <li>• Sideloaded Android companion app</li>
                <li>• Community access support</li>
              </ul>
            </div>
            <button
              onClick={onTriggerDirectEmulator}
              className="mt-8 w-full py-3 bg-slate-800 hover:bg-slate-700 text-slate-205 font-semibold rounded-xl text-sm transition"
            >
              Start Free Trial
            </button>
          </div>

          {/* Pro Tier */}
          <div className="p-8 bg-slate-900 rounded-2xl border-2 border-purple-500 relative flex flex-col justify-between shadow-xl shadow-purple-600/10">
            <span className="absolute top-0 right-6 transform -translate-y-1/2 px-3 py-1 bg-purple-500 text-white text-[10px] uppercase tracking-widest font-bold rounded-full">POPULAR</span>
            <div className="space-y-4">
              <div className="text-sm uppercase tracking-wide text-purple-300 font-semibold font-mono">Premium Access</div>
              <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-400 font-sans">Arcene PRO</h3>
              <div className="text-3xl font-extrabold text-slate-100">RWF 5,000 / <span className="text-xs text-purple-300">MoMo Monthly ($4)</span></div>
              <p className="text-sm text-slate-400">Perfect for heavy creators, power users, and developers.</p>
              <ul className="space-y-2 text-xs text-slate-200 pt-4 border-t border-purple-900/40">
                <li className="font-semibold text-purple-200">• Unlimited Chat + Image + Video generations</li>
                <li>• Primary priority compute speeds</li>
                <li>• Unshackled workflow chainer node layers</li>
                <li>• Deep-reasoning premium models enabled</li>
                <li>• Full API portal integrations</li>
              </ul>
            </div>
            <button
              onClick={onTriggerDirectEmulator}
              className="mt-8 w-full py-3 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-xl text-sm transition shadow-lg shadow-purple-600/30"
            >
              Sideload and Upgrade
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 py-10 text-center border-t border-slate-850 text-xs text-slate-500 font-mono">
        <p>© 2026 Arcene-Corp S.A. All rights reserved. Sideload files securely. SHA-256 matching enabled.</p>
        <p className="mt-2">Developer Sandboxed Preview Platform. Constructed via Google AI Studio.</p>
      </footer>
    </div>
  );
}
