import React from "react";
import {
  Sliders,
  Cpu,
  Image as ImageIcon,
  Layers,
  FileText,
  User,
  Search,
  Plus,
  X,
  Clock,
  ArrowRight,
  Edit2,
  Trash2,
  Send,
  Play,
  RefreshCw,
  Upload,
  CreditCard,
  Unlock,
  Camera,
  LogOut,
  ChevronRight,
  Pin
} from "lucide-react";
import { useLanguage, LANGUAGES } from "../i18n";
import { AGENTS, MARKETPLACE_AGENTS, PROMPTS } from "../data";
import { Agent, ChatSession, WorkflowNode, UserProfile } from "../types";

interface WorkspaceSandboxProps {
  theme: string;
  setTheme: (theme: string) => void;
  user: UserProfile | null;
  emulatorView: "home" | "chat" | "studio" | "workflow" | "documents" | "marketplace" | "profile" | "history";
  setEmulatorView: (view: "home" | "chat" | "studio" | "workflow" | "documents" | "marketplace" | "profile" | "history") => void;
  selectedAgent: Agent;
  setSelectedAgent: (agent: Agent) => void;
  chatInput: string;
  setChatInput: (input: string) => void;
  chatMessages: { sender: "user" | "ai"; content: string; time: string }[];
  isChatTyping: boolean;
  chats: ChatSession[];
  selectedChatId: string | null;
  setSelectedChatId: (id: string | null) => void;
  isRenamingChatId: string | null;
  setIsRenamingChatId: (id: string | null) => void;
  renameInputValue: string;
  setRenameInputValue: (s: string) => void;
  chatSearchQuery: string;
  setChatSearchQuery: (s: string) => void;
  isChatSidebarOpen: boolean;
  setIsChatSidebarOpen: (b: boolean) => void;
  handleSendMessage: () => void;
  createNewChatThread: (agent: Agent) => void;
  handleExportChatToPDF: (id: string) => void;
  handleRenameChat: (id: string) => void;
  handleDeleteChat: (id: string) => void;
  handleTogglePinChat: (id: string, currentPinned: boolean) => void;
  studioType: "image" | "video";
  setStudioType: (t: "image" | "video") => void;
  promptInput: string;
  setPromptInput: (s: string) => void;
  imageStyle: string;
  setImageStyle: (s: string) => void;
  handleGenerateMedia: () => void;
  isMediaCreating: boolean;
  generatedMedia: { id: string; type: "image" | "video"; prompt: string; url: string; status: "creating" | "done" }[];
  voiceText: string;
  setVoiceText: (s: string) => void;
  triggerVoiceSynthesis: () => void;
  voiceWaveActive: boolean;
  voiceLogs: string[];
  workflowInput: string;
  setWorkflowInput: (s: string) => void;
  workflowNodes: WorkflowNode[];
  workflowActiveIndex: number;
  workflowProcessing: boolean;
  handleRunWorkflow: () => void;
  handleResetWorkflow: () => void;
  uploadedDocName: string;
  uploadedDocText: string;
  setUploadedDocText: (s: string) => void;
  docSummaryLength: "short" | "medium" | "long";
  setDocSummaryLength: (len: "short" | "medium" | "long") => void;
  handleSummarizeDoc: () => void;
  isSummarizingDoc: boolean;
  docResultSummary: string;
  marketSearchQuery: string;
  setMarketSearchQuery: (s: string) => void;
  installedMarketAgentIds: string[];
  handleInstallAgent: (id: string) => void;
  profileAvatar: string;
  profileName: string;
  setProfileName: (s: string) => void;
  profilePassword: string;
  setProfilePassword: (s: string) => void;
  profileError: string;
  profileSaveSuccess: boolean;
  isUpdatingProfile: boolean;
  handleUpdateProfile: (e: React.FormEvent) => void;
  handleAvatarFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleLanguageChange: (code: any) => void;
  setShowUpgradeModal: (b: boolean) => void;
  handleSignOut: () => void;
  triggerManualTour?: () => void;
}

export function WorkspaceSandbox({
  theme,
  setTheme,
  user,
  emulatorView,
  setEmulatorView,
  selectedAgent,
  setSelectedAgent,
  chatInput,
  setChatInput,
  chatMessages,
  isChatTyping,
  chats,
  selectedChatId,
  setSelectedChatId,
  isRenamingChatId,
  setIsRenamingChatId,
  renameInputValue,
  setRenameInputValue,
  chatSearchQuery,
  setChatSearchQuery,
  isChatSidebarOpen,
  setIsChatSidebarOpen,
  handleSendMessage,
  createNewChatThread,
  handleExportChatToPDF,
  handleRenameChat,
  handleDeleteChat,
  handleTogglePinChat,
  studioType,
  setStudioType,
  promptInput,
  setPromptInput,
  imageStyle,
  setImageStyle,
  handleGenerateMedia,
  isMediaCreating,
  generatedMedia,
  voiceText,
  setVoiceText,
  triggerVoiceSynthesis,
  voiceWaveActive,
  voiceLogs,
  workflowInput,
  setWorkflowInput,
  workflowNodes,
  workflowActiveIndex,
  workflowProcessing,
  handleRunWorkflow,
  handleResetWorkflow,
  uploadedDocName,
  uploadedDocText,
  setUploadedDocText,
  docSummaryLength,
  setDocSummaryLength,
  handleSummarizeDoc,
  isSummarizingDoc,
  docResultSummary,
  marketSearchQuery,
  setMarketSearchQuery,
  installedMarketAgentIds,
  handleInstallAgent,
  profileAvatar,
  profileName,
  setProfileName,
  profilePassword,
  setProfilePassword,
  profileError,
  profileSaveSuccess,
  isUpdatingProfile,
  handleUpdateProfile,
  handleAvatarFileChange,
  handleLanguageChange,
  setShowUpgradeModal,
  handleSignOut,
  triggerManualTour
}: WorkspaceSandboxProps) {
  const { t, language } = useLanguage();

  const filteredChats = chats.filter((c) =>
    c.title.toLowerCase().includes(chatSearchQuery.toLowerCase())
  );

  const pinnedChats = filteredChats.filter((c) => c.pinned);
  const unpinnedChats = filteredChats.filter((c) => !c.pinned);

  const renderChatRow = (c: ChatSession) => {
    const isSelected = c.id === selectedChatId;
    return (
      <div
        key={c.id}
        className={`p-2.5 rounded-xl text-xs flex items-center justify-between border cursor-pointer transition-all ${
          isSelected
            ? "bg-purple-500/10 border-purple-500/45 text-purple-605"
            : theme === "dark" 
              ? "bg-slate-900/30 border-transparent hover:bg-slate-900/70 text-slate-400"
              : "bg-white/80 border-slate-105 hover:bg-white text-slate-600"
        }`}
      >
        <div className="flex-1 min-w-0 text-left" onClick={() => {
          setSelectedChatId(c.id);
        }}>
          {isRenamingChatId === c.id ? (
            <input
              type="text"
              value={renameInputValue}
              onChange={(e) => setRenameInputValue(e.target.value)}
              onBlur={() => handleRenameChat(c.id)}
              onKeyDown={(e) => { if (e.key === "Enter") handleRenameChat(c.id); }}
              className="w-full bg-slate-900 p-1 text-[11px] font-mono text-white border border-purple-500 rounded"
              autoFocus
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            <>
              <span className="font-extrabold text-[11px] block truncate">{c.title}</span>
              <span className="text-[8px] font-mono block text-slate-450 mt-0.5 font-bold uppercase">Updated {c.updatedAt ? c.updatedAt.split("T")[0] : ""}</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0 ml-1">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleTogglePinChat(c.id, !!c.pinned);
            }}
            className={`p-1 hover:bg-slate-800/20 rounded transition-all ${
              c.pinned 
                ? "text-purple-500 hover:text-purple-600" 
                : "text-slate-400 hover:text-purple-400"
            }`}
            title={c.pinned ? "Unpin session" : "Pin session"}
          >
            <Pin className={`w-3 h-3 ${c.pinned ? "fill-purple-500/20 rotate-45" : ""}`} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleExportChatToPDF(c.id);
            }}
            className="p-1 hover:bg-slate-800/20 rounded text-slate-400 hover:text-purple-500"
            title="Export data"
          >
            <ArrowRight className="w-3 h-3 transform -rotate-45" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsRenamingChatId(c.id);
              setRenameInputValue(c.title);
            }}
            className="p-1 hover:bg-slate-800/20 rounded text-slate-400 hover:text-purple-500"
            title="Rename"
          >
            <Edit2 className="w-3 h-3" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleDeleteChat(c.id);
            }}
            className="p-1 hover:bg-slate-800/20 rounded text-slate-450 hover:text-rose-500"
            title="Delete"
          >
            <Trash2 className="w-3 h-3" />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 pb-24 text-slate-100">
      
      {/* Widescreen App Content Layout */}
      <div className={`p-6 rounded-3xl border shadow-2xl overflow-hidden transition-all duration-300 min-h-[700px] flex flex-col ${
        theme === "dark" ? "bg-[#0b0f19]/80 border-slate-800/80 backdrop-blur-md" : "bg-white/90 border-slate-200/85 backdrop-blur-md text-slate-900"
      }`}>
        
        {/* Header Title inside app container */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-800/30 pb-5 mb-6 gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-600/10 rounded-2xl flex items-center justify-center text-purple-400 border border-purple-500/20">
              {emulatorView === "home" && <Sliders className="w-5 h-5 text-purple-500" />}
              {emulatorView === "chat" && <Cpu className="w-5 h-5 text-purple-550" />}
              {emulatorView === "studio" && <ImageIcon className="w-5 h-5 text-indigo-505" />}
              {emulatorView === "workflow" && <Layers className="w-5 h-5 text-purple-400" />}
              {emulatorView === "documents" && <FileText className="w-5 h-5 text-teal-400" />}
              {emulatorView === "profile" && <User className="w-5 h-5 text-indigo-500" />}
              {emulatorView === "marketplace" && <Search className="w-5 h-5 text-purple-500" />}
              {emulatorView === "history" && <Clock className="w-5 h-5 text-pink-500" />}
            </div>
            <div className="text-left">
              <h2 className={`text-xl font-extrabold tracking-tight ${theme === "light" ? "text-slate-800" : "text-white"}`}>
                {emulatorView === "home" && "Arcene Intelligent Hub"}
                {emulatorView === "chat" && "AI Assist Agent Workspace"}
                {emulatorView === "studio" && "Creative Multi-Media Studio"}
                {emulatorView === "workflow" && "Smart Pipelines Orchestrator"}
                {emulatorView === "documents" && "Doc OCR Takeaways Compiler"}
                {emulatorView === "profile" && "Account & System Preferences"}
                {emulatorView === "marketplace" && "Specialized Agents Marketplace"}
                {emulatorView === "history" && "Conversation History Ledger"}
              </h2>
              <p className={`text-xs mt-0.5 ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>
                {emulatorView === "home" && "Unified dashboard mapping real-time multi-model compile nodes, local synths and billing channels."}
                {emulatorView === "chat" && "Direct real-time conversational interface backed by the Arcene Smart routing compiler."}
                {emulatorView === "studio" && "Generate stunning synthetic art, raw drone cinematic assets, and custom synthetic TTS vocalizers."}
                {emulatorView === "workflow" && "Pipe input data sequentially across dedicated pipelines to generate content streams."}
                {emulatorView === "documents" && "Digitally compress and scan large document strings to distill priority outcomes."}
                {emulatorView === "profile" && "Manage subscriber profiles, language parameters, account credentials, and carrier wallets."}
                {emulatorView === "marketplace" && "Browse, install, or run custom specialist models directly trained on specific workflow scopes."}
                {emulatorView === "history" && "Browse, audit, or pin previous conversations, read chat log synopses, and resume agent processes."}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full block animate-pulse ${user ? "bg-emerald-400" : "bg-amber-400"}`}></span>
              <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">
                {user ? `Logged in: ${user.name}` : "Temporary Offline Sandbox"}
              </span>
            </div>
            {user && triggerManualTour && (
              <button
                onClick={triggerManualTour}
                className="px-2.5 py-1 text-[9px] font-bold font-mono tracking-wide bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-lg shadow-md hover:shadow-lg hover:shadow-purple-900/20 active:scale-[0.97] transition-all flex items-center gap-1 cursor-pointer shrink-0"
                title="Relaunch interactive system tour"
              >
                <span>🧭 Guide Tour</span>
              </button>
            )}
          </div>
        </div>

        {/* Sub-panels Renderer */}
        <div className="flex-1 flex flex-col h-full">

          {/* ==================== HUB VIEW ==================== */}
          {emulatorView === "home" && (
            <div className="space-y-6 animate-fade-in text-left">
              
              {/* Hero Banner Grid */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-8 p-6 rounded-2xl bg-gradient-to-br from-purple-900/60 via-indigo-900/55 to-slate-900/90 border border-purple-500/20 relative overflow-hidden flex flex-col justify-between min-h-[170px]">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl"></div>
                  <div>
                    <span className="text-[9px] uppercase font-mono tracking-widest font-extrabold text-purple-300 block mb-1">Infinity Intelligent Node</span>
                    <h4 className="text-xl font-extrabold text-white leading-tight">Unified Arcene Core AI &amp; Local Router</h4>
                    <p className="text-xs text-slate-200 mt-2 max-w-xl">
                      A powerful widescreen workstation routing logic, math, and translation instructions across multiple optimized neural pipelines instantly.
                    </p>
                  </div>
                  <div className="flex items-center gap-3 pt-4 border-t border-white/5 mt-4 text-xs font-mono text-purple-200">
                    <span className="flex items-center gap-1"><Cpu className="w-4 h-4" /> High Precision</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><Layers className="w-4 h-4" /> Chained Automation</span>
                    <span>•</span>
                    <span className="flex items-center gap-1 font-bold text-emerald-400">💳 MTN / Airtel Live</span>
                  </div>
                </div>

                <div className={`md:col-span-4 p-5 rounded-2xl border flex flex-col justify-between ${
                  theme === "dark" ? "bg-[#101524] border-slate-800" : "bg-slate-50 border-slate-200"
                }`}>
                  <div>
                    <span className="text-[8px] uppercase font-mono text-slate-400 block font-bold">Active User Wallet</span>
                    <h5 className={`text-sm font-bold mt-1 ${theme === "light" ? "text-slate-800" : "text-slate-200"}`}>Subscriber Settings &amp; Limits</h5>
                    <div className={`mt-3 p-3 rounded-xl space-y-2 text-xs font-mono border ${
                      theme === "dark" ? "bg-slate-950 border-slate-800" : "bg-white border-slate-200"
                    }`}>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Account State:</span>
                        <span className="text-purple-505 font-bold">{user?.isPro ? "Unlimited PRO" : "Free Trial"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Chat credits:</span>
                        <span className="font-bold text-purple-400">{user?.isPro ? "Unlimited" : `${user?.credits?.chat || 0} / 3`}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Studio creations:</span>
                        <span className="font-bold text-indigo-400">{user?.isPro ? "Unlimited" : `${user?.credits?.image || 0} / 3`}</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setEmulatorView("profile")}
                    className="w-full mt-4 py-2.5 bg-purple-650 hover:bg-purple-500 text-white font-bold rounded-xl text-xs transition flex items-center justify-center gap-1.5"
                  >
                    <User className="w-3.5 h-3.5" /> Go to Account Settings
                  </button>
                </div>
              </div>

              {/* Facility Links cards */}
              <div className="space-y-3">
                <h4 className="text-xs uppercase tracking-wider font-mono font-bold text-slate-550">Core Facilitators</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <button
                    onClick={() => setEmulatorView("chat")}
                    className={`p-5 rounded-2xl text-left border transition-all hover:-translate-y-0.5 ${
                      theme === "dark" 
                        ? "bg-purple-900/5 hover:bg-purple-900/10 border-purple-500/10" 
                        : "bg-purple-50/40 hover:bg-purple-50/80 border-purple-500/20"
                    }`}
                  >
                    <div className="p-3 bg-purple-500/10 border border-purple-500/20 text-purple-400 w-fit rounded-xl mb-4">
                      <Cpu className="w-5 h-5 text-purple-505" />
                    </div>
                    <h4 className="text-[10px] uppercase tracking-wider font-mono font-extrabold text-purple-500">Intelligent Advisor</h4>
                    <h3 className={`text-sm font-extrabold mt-1 ${theme === "light" ? "text-slate-800" : "text-slate-105"}`}>AI Chat Assist</h3>
                    <p className="text-[11px] text-slate-450 leading-normal mt-1 font-sans">Multi-agent conversational router that resolves complex logic.</p>
                  </button>

                  <button
                    onClick={() => {
                      setEmulatorView("studio");
                      setStudioType("image");
                    }}
                    className={`p-5 rounded-2xl text-left border transition-all hover:-translate-y-0.5 ${
                      theme === "dark" 
                        ? "bg-indigo-900/5 hover:bg-indigo-900/10 border-indigo-500/10" 
                        : "bg-indigo-50/40 hover:bg-indigo-50/80 border-indigo-500/20"
                    }`}
                  >
                    <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 w-fit rounded-xl mb-4">
                      <ImageIcon className="w-5 h-5 text-indigo-505" />
                    </div>
                    <h4 className="text-[10px] uppercase tracking-wider font-mono font-extrabold text-indigo-500">Generative Space</h4>
                    <h3 className={`text-sm font-extrabold mt-1 ${theme === "light" ? "text-slate-800" : "text-slate-105"}`}>Creative Media Studio</h3>
                    <p className="text-[11px] text-slate-450 leading-normal mt-1 font-sans">Compile outstanding high-fidelity images, cinemgraphics, and text synths.</p>
                  </button>

                  <button
                    onClick={() => setEmulatorView("workflow")}
                    className={`p-5 rounded-2xl text-left border transition-all hover:-translate-y-0.5 ${
                      theme === "dark" 
                        ? "bg-blue-900/5 hover:bg-blue-900/10 border-blue-500/10" 
                        : "bg-slate-100/50 hover:bg-slate-100 border-slate-205"
                    }`}
                  >
                    <div className="p-3 bg-blue-500/10 border border-blue-500/20 text-blue-400 w-fit rounded-xl mb-4">
                      <Layers className="w-5 h-5 text-blue-405" />
                    </div>
                    <h4 className="text-[10px] uppercase tracking-wider font-mono font-extrabold text-blue-550">Chained Pipelines</h4>
                    <h3 className={`text-sm font-extrabold mt-1 ${theme === "light" ? "text-slate-800" : "text-slate-105"}`}>Smart Pipeline Visualizer</h3>
                    <p className="text-[11px] text-slate-450 leading-normal mt-1 font-sans">Connect multi-model compiling nodes into single sequential outputs.</p>
                  </button>

                  <button
                    onClick={() => setEmulatorView("documents")}
                    className={`p-5 rounded-2xl text-left border transition-all hover:-translate-y-0.5 ${
                      theme === "dark" 
                        ? "bg-teal-900/5 hover:bg-teal-900/10 border-teal-500/10" 
                        : "bg-teal-50/40 hover:bg-teal-50/85 border-teal-500/20"
                    }`}
                  >
                    <div className="p-3 bg-teal-500/10 border border-teal-500/20 text-teal-400 w-fit rounded-xl mb-4">
                      <FileText className="w-5 h-5 text-teal-405" />
                    </div>
                    <h4 className="text-[10px] uppercase tracking-wider font-mono font-extrabold text-teal-500">OCR Takeaways</h4>
                    <h3 className={`text-sm font-extrabold mt-1 ${theme === "light" ? "text-slate-800" : "text-slate-105"}`}>Scanned Doc summary</h3>
                    <p className="text-[11px] text-slate-450 leading-normal mt-1 font-sans">Extract high priority bullet points directly from pasted PDF datasets.</p>
                  </button>
                </div>
              </div>

              {/* Suggestions Grid */}
              <div className="space-y-3 pt-2">
                <span className="text-[10px] uppercase tracking-wider font-mono font-bold text-slate-400 block">Prompts Suggestions Hub</span>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {PROMPTS.map((p, idx) => (
                    <div
                      key={idx}
                      onClick={() => {
                        setEmulatorView("chat");
                        setChatInput(p.prompt);
                      }}
                      className={`p-4 rounded-xl border text-left cursor-pointer transition-all hover:scale-[1.01] ${
                        theme === "dark" 
                          ? "bg-slate-900 hover:bg-slate-850 border-slate-800" 
                          : "bg-slate-50/60 hover:bg-slate-100 border-slate-200"
                      }`}
                    >
                      <div className="flex justify-between items-center text-[9px] font-bold text-purple-400 font-mono">
                        <span>#{p.category}</span>
                        <span className={`px-1.5 py-0.5 rounded ${theme === "dark" ? "bg-slate-950" : "bg-slate-200"} text-[8px] text-slate-500`}>{p.difficulty}</span>
                      </div>
                      <p className={`font-extrabold text-sm mt-1 ${theme === "light" ? "text-slate-800" : "text-slate-200"}`}>{p.title}</p>
                      <p className={`italic text-xs mt-1.5 line-clamp-2 ${theme === "light" ? "text-slate-600" : "text-slate-400"}`}>"{p.prompt}"</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}


          {/* ==================== AI CHAT CHATGPT-LIKE EXPERIENCE ==================== */}
          {emulatorView === "chat" && (
            <div className={`flex-1 flex gap-6 h-[580px] border rounded-3xl overflow-hidden relative ${
              theme === "dark" ? "border-slate-800/80 bg-slate-950/40" : "border-slate-250 bg-[#f8f9fc]"
            }`}>
              
              {/* Collapsible Left Chat history Panel */}
              <div className={`${
                isChatSidebarOpen ? "flex" : "hidden"
              } absolute md:relative inset-y-0 left-0 z-30 w-72 h-full border-r flex flex-col transition-all duration-300 shrink-0 ${
                theme === "dark" ? "bg-slate-950 border-slate-800" : "bg-[#f0f4f9] border-slate-200 text-slate-800"
              }`}>
                
                <div className="p-4 border-b flex justify-between items-center bg-[#090b14]/10">
                  <span className="text-xs font-bold uppercase tracking-wider font-mono text-slate-400">Sync Histories</span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => createNewChatThread(selectedAgent)}
                      className="p-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white transition flex items-center gap-1 text-[10px] font-bold"
                      title="New Thread"
                    >
                      <Plus className="w-3.5 h-3.5" /> <span>New</span>
                    </button>
                    
                    {/* Close button on mobile overlay */}
                    <button
                      onClick={() => setIsChatSidebarOpen(false)}
                      className="md:hidden p-1.5 text-slate-400 hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="p-3.5">
                  <input
                    type="text"
                    placeholder="Search sessions..."
                    value={chatSearchQuery}
                    onChange={(e) => setChatSearchQuery(e.target.value)}
                    className={`w-full text-xs px-3 py-2 rounded-xl focus:outline-none focus:ring-1 focus:ring-purple-500 ${
                      theme === "dark" 
                        ? "bg-slate-900 border border-slate-800 text-white placeholder-slate-500" 
                        : "bg-white border border-slate-250 text-slate-800 placeholder-slate-400"
                    }`}
                  />
                </div>

                <div className="flex-1 overflow-y-auto px-2 py-2 space-y-4">
                  {filteredChats.length === 0 ? (
                    <div className="text-center py-8 text-slate-500 text-[10px] font-mono">
                      No chats indexed.
                    </div>
                  ) : (
                    <>
                      {/* Pinned Bookmarks Section */}
                      {pinnedChats.length > 0 && (
                        <div className="space-y-1">
                          <div className="flex items-center gap-1 px-2 pb-1 text-[9px] font-bold uppercase tracking-wider text-purple-400 font-mono">
                            <Pin className="w-2.5 h-2.5 text-purple-400 rotate-45 fill-purple-400/30" />
                            <span>Pinned / Bookmarks</span>
                          </div>
                          <div className="space-y-1">
                            {pinnedChats.map((c) => renderChatRow(c))}
                          </div>
                        </div>
                      )}

                      {/* Recent Discussions Section */}
                      <div className="space-y-1">
                        {pinnedChats.length > 0 && (
                          <div className="px-2 pb-1 text-[9px] font-bold uppercase tracking-wider text-slate-500 font-mono">
                            <span>Recent Discussions</span>
                          </div>
                        )}
                        <div className="space-y-1 col">
                          {unpinnedChats.length === 0 ? (
                            pinnedChats.length > 0 ? (
                              <div className="text-center py-2 text-slate-500 text-[10px] font-mono">
                                No other chats.
                              </div>
                            ) : (
                              <div className="text-center py-4 text-slate-500 text-[10px] font-mono">
                                No chats indexed.
                              </div>
                            )
                          ) : (
                            unpinnedChats.map((c) => renderChatRow(c))
                          )}
                        </div>
                      </div>
                    </>
                  )}
                </div>

                <div className="p-3 border-t text-[9px] font-mono text-slate-500 flex justify-between">
                  <span>Cluster Secured</span>
                  <span>{chats.length} Threads</span>
                </div>
              </div>

              {/* Main Chat Area */}
              <div className={`flex-1 flex flex-col min-w-0 relative h-full ${
                theme === "dark" ? "bg-[#070914]" : "bg-white"
              }`}>
                
                {/* Interactive Header with controls */}
                <div className={`p-4 border-b flex items-center justify-between ${
                  theme === "dark" ? "border-slate-800/80 bg-[#090b14]/50" : "border-slate-200 bg-slate-20/50"
                }`}>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsChatSidebarOpen(!isChatSidebarOpen)}
                      className={`p-2 rounded-xl border transition-all ${
                        theme === "dark" 
                          ? "bg-slate-900 border-slate-800 text-slate-400 hover:text-white" 
                          : "bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-800"
                      }`}
                      title="Toggle Sidebar"
                    >
                      <Clock className="w-4 h-4 text-purple-500 animate-pulse" />
                    </button>
                    
                    <div className="text-left">
                      <span className="text-[9px] uppercase font-mono font-bold text-purple-500 block tracking-wider">Active Specialist</span>
                      <span className={`font-bold text-xs block leading-none ${theme === "light" ? "text-slate-700" : "text-white"}`}>{selectedAgent.name}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest hidden sm:inline font-bold">Swap Core:</span>
                    <select
                      value={selectedAgent.id}
                      onChange={(e) => {
                        const match = AGENTS.find((a) => a.id === e.target.value);
                        if (match) {
                          setSelectedAgent(match);
                          createNewChatThread(match);
                        }
                      }}
                      className={`text-xs border p-2 rounded-xl focus:ring-1 focus:ring-purple-500 focus:outline-none ${
                        theme === "dark" ? "bg-slate-900 border-slate-800 text-slate-200" : "bg-slate-50 border-slate-205 text-slate-700"
                      }`}
                    >
                      {AGENTS.map((a) => (
                        <option key={a.id} value={a.id}>{a.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Chat Messages logs area with spacious ChatGPT widths */}
                <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
                  <div className="max-w-3xl mx-auto space-y-4">
                    
                    {chatMessages.length <= 1 && (
                      <div className="text-center py-8 space-y-3">
                        <Cpu className="w-10 h-10 mx-auto text-purple-500 animate-pulse" />
                        <h3 className={`text-base font-extrabold ${theme === "light" ? "text-slate-705" : "text-slate-200"}`}>How can I assist you today?</h3>
                        <p className="text-xs text-slate-450 max-w-sm mx-auto">
                          Selected specialized route: <span className="text-purple-400 font-bold">{selectedAgent.name}</span>. Try clicking one of the suggest models below:
                        </p>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-lg mx-auto pt-4 text-left">
                          {PROMPTS.slice(0, 4).map((p, idx) => (
                            <button
                              key={idx}
                              onClick={() => {
                                setChatInput(p.prompt);
                              }}
                              className={`p-3 rounded-xl border text-xs text-left transition-all block ${
                                theme === "dark" 
                                  ? "bg-slate-900 border-slate-800 hover:border-slate-700 hover:bg-slate-850/60 text-slate-300"
                                  : "bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700"
                              }`}
                            >
                              <span className="font-extrabold block">{p.title}</span>
                              <p className="text-slate-450 text-[10px] truncate mt-0.5 font-mono">"{p.prompt}"</p>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {chatMessages.map((msg, i) => (
                      <div key={i} className={`flex gap-3.5 ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                        {msg.sender !== "user" && (
                          <div className="w-8 h-8 rounded-xl bg-purple-900/30 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0 text-xs font-bold font-mono">
                            {selectedAgent.name.slice(0, 2).toUpperCase()}
                          </div>
                        )}
                        
                        <div className={`p-4 rounded-2xl max-w-[80%] leading-relaxed text-xs text-left whitespace-pre-wrap ${
                          msg.sender === "user"
                            ? "bg-purple-650 text-white shadow-md shadow-purple-650/10"
                            : theme === "dark"
                              ? "bg-slate-900 text-slate-200 border border-slate-800"
                              : "bg-slate-100 text-slate-850 border border-slate-200"
                        }`}>
                          {msg.content}
                          <span className={`text-[8px] font-mono block mt-2 text-right ${
                            msg.sender === "user" ? "text-purple-200" : "text-slate-450"
                          }`}>
                            {msg.time}
                          </span>
                        </div>

                        {msg.sender === "user" && (
                          <div className="w-8 h-8 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 shrink-0 text-xs font-bold font-mono">
                            {user?.name ? user.name.slice(0, 2).toUpperCase() : "ME"}
                          </div>
                        )}
                      </div>
                    ))}

                    {isChatTyping && (
                      <div className="flex gap-2 items-center text-xs text-purple-550 italic animate-pulse py-2 justify-start">
                        <Cpu className="w-4 h-4 animate-spin text-purple-500" /> Computing optimal system routes...
                      </div>
                    )}

                  </div>
                </div>

                {/* Sticky Bottom Input Field (ChatGPT style) */}
                <div className={`p-4 border-t ${theme === "dark" ? "border-slate-800/80 bg-slate-950" : "border-slate-200 bg-[#f8f9fc]"}`}>
                  <div className="max-w-3xl mx-auto flex gap-2.5">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyDown={(e) => { if (e.key === "Enter") handleSendMessage(); }}
                      placeholder={`Ask ${selectedAgent.name} anything...`}
                      className={`flex-1 px-4 py-3 rounded-2xl text-xs font-mono focus:outline-none focus:ring-1 focus:ring-purple-500 ${
                        theme === "dark" 
                          ? "bg-slate-900 border border-slate-805 text-white placeholder-slate-500" 
                          : "bg-white border border-slate-250 text-slate-800 placeholder-slate-400"
                      }`}
                    />
                    <button
                      onClick={handleSendMessage}
                      className="px-4 py-3 bg-purple-600 text-white font-bold rounded-2xl hover:bg-purple-555 transition-all active:scale-95 flex items-center justify-center shrink-0 shadow shadow-purple-650/15"
                    >
                      <Send className="w-4 h-4 text-white" />
                    </button>
                  </div>
                  <p className="text-center text-[9px] text-slate-500 mt-2 font-mono">
                    Arcene Core Router v2.4.0 • Local Swahili, French &amp; Kinyarwanda translation models synchronized on cloud nodes.
                  </p>
                </div>

              </div>

            </div>
          )}


          {/* ==================== STUDIO VIEW ==================== */}
          {emulatorView === "studio" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in text-left text-slate-100">
              
              {/* Left Control Panel */}
              <div className="lg:col-span-5 space-y-5">
                <div className="p-5 bg-[#101524] border border-slate-800 rounded-2xl space-y-4">
                  <div className="flex border-b border-slate-800 pb-2">
                    <button
                      onClick={() => setStudioType("image")}
                      className={`flex-1 text-center font-bold text-xs pb-2 transition-all ${
                        studioType === "image" ? "border-b-2 border-purple-500 text-purple-300" : "text-slate-400"
                      }`}
                    >
                      Image Creator Node
                    </button>
                    <button
                      onClick={() => setStudioType("video")}
                      className={`flex-1 text-center font-bold text-xs pb-2 transition-all ${
                        studioType === "video" ? "border-b-2 border-purple-500 text-purple-300" : "text-slate-400"
                      }`}
                    >
                      Video Chainer Core
                    </button>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] tracking-wider font-mono text-slate-400 uppercase block font-bold">Generative Prompt Specifications</label>
                    <textarea
                      value={promptInput}
                      onChange={(e) => setPromptInput(e.target.value)}
                      placeholder={
                        studioType === "image"
                          ? "Epic 3D render of futuristic ARCENE neural interface..."
                          : "Drone view sweeping through futuristic tech laboratories..."
                      }
                      className="w-full text-xs bg-slate-950 border border-slate-800 rounded-xl p-3 text-white h-24 focus:outline-none focus:border-purple-500 font-mono"
                    />
                  </div>

                  {studioType === "image" && (
                    <div className="space-y-1.5">
                      <span className="text-[10px] tracking-wider font-mono text-slate-400 uppercase block font-bold">Graphic Rendering Style</span>
                      <div className="grid grid-cols-3 gap-2">
                        {["Cinematic 3D", "Anime Preset", "Product Photo"].map((st) => (
                          <button
                            key={st}
                            onClick={() => setImageStyle(st)}
                            className={`p-2 rounded-xl border text-[10px] font-semibold text-center truncate transition-all ${
                              imageStyle === st ? "bg-purple-900 border-purple-505 text-white" : "bg-slate-950 border-slate-800 text-slate-400"
                            }`}
                          >
                            {st}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <button
                    onClick={handleGenerateMedia}
                    disabled={isMediaCreating}
                    className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl text-xs transition disabled:opacity-50 flex items-center justify-center gap-1.5 shadow-lg shadow-purple-600/10"
                  >
                    {isMediaCreating ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin text-white" />
                        <span>Compiles visual layers...</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 text-white" />
                        <span>Launch Generative Engine</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Text synthesis synthetic vocalizer tool */}
                <div className="p-5 bg-[#101524] rounded-2xl border border-slate-805 space-y-4">
                  <div>
                    <span className="text-[10px] tracking-wider font-mono text-indigo-400 block font-bold uppercase">Synthetic Voice Over Synthesis (TTS)</span>
                    <p className="text-[10px] text-slate-400 mt-0.5">Synthesize raw strings into custom premium audios.</p>
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={voiceText}
                      onChange={(e) => setVoiceText(e.target.value)}
                      placeholder="Write synthetic audio script here..."
                      className="flex-1 bg-slate-950 border border-slate-800 text-xs rounded-xl px-3.5 py-2 text-white placeholder-slate-600 focus:outline-none"
                    />
                    <button onClick={triggerVoiceSynthesis} className="px-4 py-2 bg-indigo-650 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold shrink-0">
                      Synthesize
                    </button>
                  </div>

                  {voiceWaveActive && (
                    <div className="flex gap-1.5 items-center justify-center h-6 py-1 bg-slate-950 rounded-xl border border-slate-850/40">
                      {[...Array(12)].map((_, i) => (
                        <div key={i} className="w-1 bg-indigo-405 h-full rounded animate-pulse" style={{ animationDelay: `${i * 0.1}s` }} />
                      ))}
                    </div>
                  )}

                  {voiceLogs.length > 0 && (
                    <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-850 font-mono text-[9px] text-indigo-300">
                      <strong>System output log:</strong> {voiceLogs[0]}
                    </div>
                  )}
                </div>
              </div>

              {/* Right Gallery Wide area */}
              <div className="lg:col-span-7 space-y-3">
                <span className="text-[11px] uppercase tracking-wider font-mono text-slate-500 block font-bold font-sans">Creative Graphics Portfolio ({generatedMedia?.length || 0} elements)</span>
                
                {!generatedMedia || generatedMedia.length === 0 ? (
                  <div className={`p-12 border border-dashed rounded-2xl text-center text-xs ${
                    theme === "light" ? "bg-slate-50 border-slate-300 text-slate-500" : "bg-slate-900 border-slate-800 text-slate-500"
                  }`}>
                    No generated media outputs inside local workstation memory cache.
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-h-[580px] overflow-y-auto pr-1">
                    {generatedMedia.map((m) => (
                      <div key={m.id} className="bg-[#101524] border border-slate-800 rounded-2xl p-2.5 flex flex-col justify-between">
                        <div className="aspect-square bg-slate-950 rounded-xl relative overflow-hidden flex items-center justify-center">
                          {m.status === "creating" ? (
                            <div className="text-center space-y-2">
                              <RefreshCw className="w-6 h-6 text-purple-400 rotate-animation animate-spin mx-auto" />
                              <span className="text-[9px] font-mono text-slate-500">Rendering...</span>
                            </div>
                          ) : (
                            <img src={m.url} alt="art" className="w-full h-full object-cover rounded-md" referrerPolicy="no-referrer" />
                          )}
                        </div>
                        <p className="text-[10px] font-mono font-bold truncate mt-2 text-slate-305">"{m.prompt}"</p>
                        <span className="text-[8px] font-mono text-purple-400 block mt-1 uppercase font-bold">{m.type}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          )}


          {/* ==================== WORKFLOW ORCHESTRATOR ==================== */}
          {emulatorView === "workflow" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in text-left">
              
              {/* Left: Seed Material Prompt */}
              <div className="lg:col-span-5 space-y-5">
                <div className="p-5 bg-[#101524] border border-slate-800 rounded-2xl space-y-4 text-slate-200">
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold flex items-center gap-1.5 text-white">
                      <Layers className="w-4 h-4 text-purple-400" /> Pipeline Seed inputs
                    </h4>
                    <p className="text-xs text-slate-400">Specify the raw inputs that will feed sequentially across all custom compilation nodes.</p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-mono font-bold text-slate-400 block uppercase">Input Seed data</label>
                    <textarea
                      value={workflowInput}
                      onChange={(e) => setWorkflowInput(e.target.value)}
                      className="w-full h-24 bg-slate-950 border border-slate-850 rounded-xl p-3 text-xs font-mono text-slate-205 focus:outline-none focus:border-purple-500"
                      placeholder="Enter the primary theme or prompt here..."
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={handleRunWorkflow}
                      disabled={workflowProcessing}
                      className="py-3 bg-purple-650 rounded-xl text-xs text-white font-bold hover:bg-purple-500 disabled:opacity-50 flex items-center justify-center gap-1 shadow-lg shadow-purple-600/15"
                    >
                      {workflowProcessing ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>Running chains...</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" />
                          <span>Trigger Pipeline</span>
                        </>
                      )}
                    </button>
                    <button
                      onClick={handleResetWorkflow}
                      className="py-3 bg-slate-800 rounded-xl text-xs text-slate-300 font-semibold hover:bg-slate-700 hover:text-white"
                    >
                      Reset Outputs
                    </button>
                  </div>
                </div>

                <div className="p-5 bg-purple-950/10 border border-purple-900/20 rounded-2xl text-slate-400">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-purple-400 font-bold block">Execution guidelines</span>
                  <p className="text-xs leading-relaxed mt-2 font-sans">
                    Workflow visualizers execute three operations sequentially: 
                    <strong className="block text-slate-200 mt-1">1. AI Content categorization &amp; description expansion.</strong>
                    <strong className="block text-slate-200">2. Realtime localized French &amp; Swahili translations.</strong>
                    <strong className="block text-slate-200">3. Graphic art generation mapping the category context.</strong>
                  </p>
                </div>
              </div>

              {/* Right: Timeline Visualizer Node layout */}
              <div className="lg:col-span-7 space-y-4">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-550 font-bold block">Pipeline Node Execution Flow</span>
                
                <div className="relative pl-6 space-y-4 animate-fade-in">
                  <div className="absolute left-2.5 top-3 bottom-3 w-0.5 bg-slate-800" />
                  
                  {workflowNodes.map((node, nIdx) => (
                    <div
                      key={node.id}
                      className={`p-4 rounded-2xl border transition-all duration-300 relative ${
                        workflowActiveIndex === nIdx
                          ? "bg-purple-950/30 border-purple-500 text-purple-305"
                          : "bg-[#101524] border-slate-850 text-slate-300"
                      }`}
                    >
                      {/* Node point marker */}
                      <span className={`absolute -left-[19px] w-2.5 h-2.5 rounded-full border block transition-colors duration-300 ${
                        workflowActiveIndex === nIdx
                          ? "bg-purple-500 border-white"
                          : node.output ? "bg-emerald-450 border-slate-900" : "bg-slate-800 border-slate-700"
                      }`} style={{ top: "1.25rem" }} />
                      
                      <div className="flex justify-between items-start">
                        <div className="font-extrabold text-sm">{node.label}</div>
                        <span className="px-2 py-0.5 bg-slate-950 rounded-full font-mono text-[8px] uppercase tracking-wider font-bold text-slate-505">{node.id}</span>
                      </div>
                      
                      <p className="text-slate-450 text-xs mt-1">Preset logic: {node.prompt}</p>
                      
                      {node.output ? (
                        <div className="mt-3 bg-slate-950 p-3 rounded-xl text-xs font-mono text-emerald-400 border border-emerald-500/10 max-h-32 overflow-y-auto font-bold text-left select-text whitespace-pre-wrap">
                          <span className="text-[8px] text-slate-600 block mb-1 uppercase font-semibold font-mono">Parsed Node response:</span>
                          {node.output}
                        </div>
                      ) : workflowActiveIndex === nIdx ? (
                        <div className="mt-2 text-xs font-mono text-yellow-550 animate-pulse">Running localized processor...</div>
                      ) : (
                        <div className="mt-2 text-xs font-mono text-slate-500">No output yet</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}


          {/* ==================== DOCUMENTS VIEW ==================== */}
          {emulatorView === "documents" && (
            <div className="space-y-6 animate-fade-in max-w-4xl mx-auto w-full text-left">
              
              <div className="p-6 bg-[#101524] border border-slate-800 rounded-2xl space-y-4 text-center">
                <FileText className="w-12 h-12 text-purple-500 mx-auto animate-pulse" />
                <h4 className="text-base font-bold text-white">Fast-track Large Documents OCR summarizer</h4>
                <p className="text-xs text-slate-400 max-w-lg mx-auto">
                  Quickly copy and paste raw texts, PDFs content, or long report briefs directly. Our localized core summarizes takeaways synchronously.
                </p>

                {/* Drag & drop mock layout zone */}
                <div className="border-2 border-dashed border-slate-800 bg-slate-950/40 p-6 rounded-2xl cursor-pointer hover:border-purple-500 transition-all flex flex-col items-center">
                  <Upload className="w-6 h-6 text-purple-400 mb-1" />
                  <span className="font-bold text-xs text-slate-300 block">{uploadedDocName}</span>
                  <span className="text-[10px] text-slate-500 block font-mono">Drag &amp; drop any text dataset file here</span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-mono tracking-wider text-slate-400 uppercase block font-bold">Document raw dataset inputs</label>
                <textarea
                  value={uploadedDocText}
                  onChange={(e) => setUploadedDocText(e.target.value)}
                  className="w-full h-44 bg-slate-950 border border-slate-800 rounded-2xl p-4 text-xs font-mono focus:outline-none focus:border-purple-500 text-slate-200 select-text"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between p-4 bg-[#101524] rounded-2xl border border-slate-800">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-slate-400 font-bold uppercase">Length preference:</span>
                  <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800">
                    {(["short", "medium", "long"] as const).map((len) => (
                      <button
                        key={len}
                        onClick={() => setDocSummaryLength(len)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold capitalize transition-all ${
                          docSummaryLength === len
                            ? "bg-purple-600 text-white"
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        {len}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleSummarizeDoc}
                  disabled={isSummarizingDoc}
                  className="px-6 py-2.5 bg-purple-600 hover:bg-purple-505 text-white font-bold rounded-xl text-xs transition duration-205 disabled:opacity-50 shrink-0"
                >
                  {isSummarizingDoc ? "Parsing document layers..." : "Extract Insights Summary"}
                </button>
              </div>

              {docResultSummary && (
                <div className="p-6 bg-slate-950 border border-slate-850 rounded-2xl space-y-3 shadow-inner select-text">
                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="text-xs font-bold font-mono text-emerald-400">✨ Distilled Executive Outcomes</span>
                    <span className="text-[10px] font-mono text-slate-550 uppercase tracking-wide font-extrabold">Sync Complete</span>
                  </div>
                  <div className="text-xs leading-relaxed text-slate-200 whitespace-pre-wrap font-sans text-left">
                    {docResultSummary}
                  </div>
                </div>
              )}

            </div>
          )}


          {/* ==================== MARKETPLACE VIEW ==================== */}
          {emulatorView === "marketplace" && (
            <div className="space-y-6 animate-fade-in text-left">
              
              <div className="p-4 bg-[#101524] rounded-2xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-bold text-white">Arcene Marketplace Store</h4>
                  <p className="text-xs text-slate-400">Instantly integrate specialized sub-model processors trained dynamically on dedicated workflows.</p>
                </div>
                <input
                  type="text"
                  placeholder="Filter specialities (e.g. translation, copywriting)..."
                  value={marketSearchQuery}
                  onChange={(e) => setMarketSearchQuery(e.target.value)}
                  className="w-full md:w-80 bg-slate-905 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white placeholder-slate-550 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {MARKETPLACE_AGENTS.filter((ag) =>
                  ag.name.toLowerCase().includes(marketSearchQuery.toLowerCase()) ||
                  ag.description.toLowerCase().includes(marketSearchQuery.toLowerCase())
                ).map((m) => {
                  const isInstalled = installedMarketAgentIds.includes(m.id);
                  return (
                    <div key={m.id} className="p-5 bg-[#101524] border border-slate-804 rounded-2xl flex flex-col justify-between hover:border-purple-500/40 transition">
                      <div className="space-y-2">
                        <div className="flex justify-between items-start gap-2">
                          <span className="font-extrabold text-sm block tracking-wide text-white">{m.name}</span>
                          <span className={`text-[8px] font-bold font-mono px-2 py-0.5 rounded-full ${
                            isInstalled ? "bg-emerald-500/10 text-emerald-400" : "bg-slate-950 text-slate-500"
                          }`}>
                            {isInstalled ? "Node Active" : "Available"}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 leading-normal font-sans">{m.description}</p>
                      </div>

                      <button
                        onClick={() => handleInstallAgent(m.id)}
                        className={`w-full mt-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                          isInstalled
                            ? "bg-slate-950 border border-slate-800 text-slate-400 hover:text-white"
                            : "bg-purple-600 hover:bg-purple-555 text-white shadow-md shadow-purple-600/10"
                        }`}
                      >
                        {isInstalled ? "Uninstall Plugin Node" : "Install Specialist Agent"}
                      </button>
                    </div>
                  );
                })}
              </div>

            </div>
          )}


          {/* ==================== CONVERSATION HISTORY VIEW ==================== */}
          {emulatorView === "history" && (
            <div className="space-y-6 animate-fade-in text-left">
              
              {/* Search & Statistics Bar */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                <div className="md:col-span-8">
                  <div className="relative">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search previous chat titles..."
                      value={chatSearchQuery}
                      onChange={(e) => setChatSearchQuery(e.target.value)}
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-purple-500/40 transition-all ${
                        theme === "dark" 
                          ? "bg-slate-900/60 border-slate-800 text-white placeholder-slate-500" 
                          : "bg-white border-slate-200 text-slate-800 placeholder-slate-400"
                      }`}
                    />
                  </div>
                </div>

                <div className="md:col-span-4 grid grid-cols-2 gap-2 text-center">
                  <div className={`p-2.5 rounded-xl border ${theme === "dark" ? "bg-slate-900/40 border-slate-800" : "bg-slate-50 border-slate-200"}`}>
                    <span className="text-[10px] uppercase font-mono text-slate-400 block font-bold">Total Chats</span>
                    <span className="text-md font-extrabold text-purple-400">{chats.length}</span>
                  </div>
                  <div className={`p-2.5 rounded-xl border ${theme === "dark" ? "bg-slate-900/40 border-slate-800" : "bg-slate-50 border-slate-200"}`}>
                    <span className="text-[10px] uppercase font-mono text-slate-400 block font-bold">Pinned</span>
                    <span className="text-md font-extrabold text-purple-400">{chats.filter(c => c.pinned).length}</span>
                  </div>
                </div>
              </div>

              {chats.length === 0 ? (
                <div className={`p-12 text-center rounded-2xl border ${
                  theme === "dark" ? "bg-slate-900/20 border-slate-800" : "bg-slate-50/50 border-slate-150"
                }`}>
                  <div className="w-12 h-12 bg-purple-500/10 rounded-full flex items-center justify-center text-purple-500 border border-purple-500/20 mx-auto mb-4">
                    <Clock className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold">No Chat Logs Available</h4>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1 mb-6">
                    You haven't initiated any AI conversations in this test sandbox yet. Selected plugins or marketplace agents to compile logs.
                  </p>
                  <button
                    onClick={() => setEmulatorView("marketplace")}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-semibold hover:scale-[1.01] transition-transform cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Marketplace Agents
                  </button>
                </div>
              ) : filteredChats.length === 0 ? (
                <div className="p-8 text-center text-slate-400 text-xs font-mono">
                  No previous conversations match search filter.
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Pinned items row */}
                  {pinnedChats.length > 0 && (
                    <div className="space-y-3">
                      <div className="flex items-center gap-1.5 px-1 text-[10px] font-bold uppercase tracking-wider text-purple-400 font-mono">
                        <Pin className="w-3 h-3 text-purple-400 rotate-45 fill-purple-400/20" />
                        <span>Pinned Chats ({pinnedChats.length})</span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {pinnedChats.map((c) => {
                          const agentObj = AGENTS.find((a) => a.id === c.agentId) || MARKETPLACE_AGENTS.find((a) => a.id === c.agentId);
                          const lastMessage = c.messages[c.messages.length - 1];

                          return (
                            <div
                              key={c.id}
                              className={`p-4.5 rounded-2xl border transition-all hover:shadow-md flex flex-col justify-between min-h-[140px] relative overflow-hidden text-left ${
                                c.id === selectedChatId
                                  ? "bg-purple-500/5 border-purple-500/40 animate-pulse"
                                  : theme === "dark" ? "bg-[#101524] border-slate-800 hover:bg-[#141b2e]" : "bg-white border-slate-150 hover:bg-slate-50"
                              }`}
                            >
                              <div>
                                <div className="flex items-start justify-between gap-3">
                                  <div onClick={() => {
                                    setSelectedChatId(c.id);
                                    setEmulatorView("chat");
                                  }} className="flex-1 cursor-pointer min-w-0">
                                    <span className={`text-[9px] uppercase font-mono tracking-wider font-bold block mb-1 ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>
                                      {agentObj?.name || c.agentId || "Special Agent"}
                                    </span>
                                    <h4 className={`text-sm font-extrabold truncate ${theme === "light" ? "text-slate-800" : "text-white"}`}>
                                      {c.title}
                                    </h4>
                                  </div>
                                  <button
                                    onClick={() => handleTogglePinChat(c.id, true)}
                                    className="p-1 hover:bg-slate-850/30 rounded transition-all text-purple-500"
                                    title="Unpin conversation"
                                  >
                                    <Pin className="w-3.5 h-3.5 rotate-44 fill-purple-500" />
                                  </button>
                                </div>
                                <p className={`text-xs mt-2.5 line-clamp-2 ${theme === "light" ? "text-slate-600" : "text-slate-400"}`}>
                                  {lastMessage ? lastMessage.content : "Empty message logs."}
                                </p>
                              </div>

                              <div className="flex items-center justify-between border-t border-slate-800/20 pt-3 mt-3">
                                <span className="text-[9px] font-mono font-bold text-slate-500 uppercase">
                                  {c.messages.length} interactions • Updated {c.updatedAt ? c.updatedAt.split("T")[0] : ""}
                                </span>
                                <div className="flex items-center gap-1 shrink-0">
                                  <button
                                    onClick={() => {
                                      setSelectedChatId(c.id);
                                      setEmulatorView("chat");
                                    }}
                                    className="px-2.5 py-1 text-[10px] font-bold bg-purple-600 hover:bg-purple-550 text-white rounded-lg transition-all"
                                  >
                                    Resume
                                  </button>
                                  <button
                                    onClick={() => handleExportChatToPDF(c.id)}
                                    className="p-1.5 hover:bg-slate-850/20 rounded text-slate-400 hover:text-purple-400"
                                    title="Export logs"
                                  >
                                    <ArrowRight className="w-3.5 h-3.5 transform -rotate-45" />
                                  </button>
                                  <button
                                    onClick={() => handleDeleteChat(c.id)}
                                    className="p-1.5 hover:bg-slate-855/20 rounded text-slate-400 hover:text-rose-500"
                                    title="Delete chat"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Unpinned / Recent items row */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-1.5 px-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                      <span>Recent Chat Logs ({unpinnedChats.length})</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {unpinnedChats.map((c) => {
                        const agentObj = AGENTS.find((a) => a.id === c.agentId) || MARKETPLACE_AGENTS.find((a) => a.id === c.agentId);
                        const lastMessage = c.messages[c.messages.length - 1];

                        return (
                          <div
                            key={c.id}
                            className={`p-4.5 rounded-2xl border transition-all hover:shadow-md flex flex-col justify-between min-h-[140px] relative overflow-hidden text-left ${
                              c.id === selectedChatId
                                ? "bg-purple-500/5 border-purple-500/40"
                                : theme === "dark" ? "bg-[#101524] border-slate-800 hover:bg-[#141b2e]" : "bg-white border-slate-150 hover:bg-slate-50"
                            }`}
                          >
                            <div>
                              <div className="flex items-start justify-between gap-3">
                                <div onClick={() => {
                                  setSelectedChatId(c.id);
                                  setEmulatorView("chat");
                                }} className="flex-1 cursor-pointer min-w-0">
                                  <span className={`text-[9px] uppercase font-mono tracking-wider font-bold block mb-1 ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>
                                    {agentObj?.name || c.agentId || "Specialist Agent"}
                                  </span>
                                  <h4 className={`text-sm font-extrabold truncate ${theme === "light" ? "text-slate-800" : "text-white"}`}>
                                    {c.title}
                                  </h4>
                                </div>
                                <button
                                  onClick={() => handleTogglePinChat(c.id, false)}
                                  className="p-1 hover:bg-slate-850/20 rounded transition-all text-slate-400 hover:text-purple-400"
                                  title="Pin conversation"
                                >
                                  <Pin className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <p className={`text-xs mt-2.5 line-clamp-2 ${theme === "light" ? "text-slate-600" : "text-slate-400"}`}>
                                {lastMessage ? lastMessage.content : "No chats compiled."}
                              </p>
                            </div>

                            <div className="flex items-center justify-between border-t border-slate-800/20 pt-3 mt-3">
                              <span className="text-[9px] font-mono font-bold text-slate-500 uppercase">
                                {c.messages.length} interactions • Updated {c.updatedAt ? c.updatedAt.split("T")[0] : ""}
                              </span>
                              <div className="flex items-center gap-1 shrink-0">
                                <button
                                  onClick={() => {
                                    setSelectedChatId(c.id);
                                    setEmulatorView("chat");
                                  }}
                                  className="px-2.5 py-1 text-[10px] font-bold bg-purple-600 hover:bg-purple-555 text-white rounded-lg transition-all"
                                >
                                  Resume
                                </button>
                                <button
                                  onClick={() => handleExportChatToPDF(c.id)}
                                  className="p-1.5 hover:bg-slate-850/20 rounded text-slate-400 hover:text-purple-400"
                                  title="Export logs"
                                >
                                  <ArrowRight className="w-3.5 h-3.5 transform -rotate-45" />
                                </button>
                                <button
                                  onClick={() => handleDeleteChat(c.id)}
                                  className="p-1.5 hover:bg-slate-850/20 rounded text-slate-400 hover:text-rose-500"
                                  title="Delete chat"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

            </div>
          )}


          {/* ==================== ACCOUNT / SETTINGS VIEW ==================== */}
          {emulatorView === "profile" && (
            <div className="space-y-6 animate-fade-in max-w-4xl mx-auto w-full text-left">
              
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                
                {/* User Profile Form Column */}
                <div className="md:col-span-7 space-y-6">
                  
                  <div className="p-6 bg-[#101524] border border-slate-800 rounded-2xl space-y-5">
                    <h4 className="text-sm font-bold flex items-center gap-2 text-white border-b border-white/5 pb-3 uppercase tracking-wider font-mono">
                      <User className="w-4 h-4 text-purple-400" /> profile details &amp; identity card
                    </h4>

                    {user ? (
                      <form onSubmit={handleUpdateProfile} className="space-y-4">
                        
                        {/* Interactive Avatar Upload Zone */}
                        <div className="flex flex-col items-center justify-center space-y-2.5 py-2">
                          <div className="relative group cursor-pointer w-24 h-24 rounded-full bg-slate-950 border-2 border-dashed border-slate-800 flex items-center justify-center overflow-hidden transition hover:border-purple-500">
                            {profileAvatar ? (
                              <img
                                src={profileAvatar}
                                className="w-full h-full object-cover"
                                alt="Current avatar preview"
                                referrerPolicy="no-referrer"
                              />
                            ) : (
                              <div className="text-2xl font-bold font-mono text-purple-400">
                                {profileName ? profileName.slice(0, 2).toUpperCase() : "AA"}
                              </div>
                            )}
                            <label className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-[10px] transition font-semibold text-slate-200 cursor-pointer">
                              <Camera className="w-6 h-6 text-purple-400 mb-1" />
                              <span>Upload Avatar</span>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={handleAvatarFileChange}
                                className="hidden"
                              />
                            </label>
                          </div>
                          <span className="text-[10px] text-slate-450 font-mono text-center block">Click or drag image file to compress &amp; update avatar</span>
                        </div>

                        {/* Errors feedback */}
                        {profileError && (
                          <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl text-xs font-mono">
                            ⚠️ {profileError}
                          </div>
                        )}
                        {profileSaveSuccess && (
                          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs font-mono">
                            ✨ Sync Successful! Profile and visual preferences persisted.
                          </div>
                        )}

                        <div className="space-y-3.5">
                          <div>
                            <label className="text-[9px] font-mono text-slate-450 uppercase tracking-wider block mb-1">Display Username</label>
                            <input
                              type="text"
                              value={profileName}
                              onChange={(e) => setProfileName(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs focus:ring-1 focus:ring-purple-500 focus:outline-none text-white font-bold"
                              placeholder="Subscriber name"
                              required
                            />
                          </div>

                          <div>
                            <label className="text-[9px] font-mono text-slate-450 uppercase tracking-wider block mb-1">Secured Email Address (Key Lock)</label>
                            <input
                              type="email"
                              value={user.email}
                              disabled
                              className="w-full bg-slate-950/40 border border-slate-850/50 text-slate-505 rounded-xl p-3 text-xs font-mono cursor-not-allowed select-none"
                            />
                          </div>

                          <div>
                            <label className="text-[9px] font-mono text-slate-450 uppercase tracking-wider block mb-1">New System Passcode (Optional)</label>
                            <input
                              type="password"
                              value={profilePassword}
                              onChange={(e) => setProfilePassword(e.target.value)}
                              className="w-full bg-slate-955 border border-slate-800 rounded-xl p-3 text-xs font-mono tracking-wide focus:outline-none focus:border-purple-500 text-white"
                              placeholder="Leave empty to maintain existing key credentials"
                            />
                          </div>

                          {/* Save Button */}
                          <button
                            type="submit"
                            disabled={isUpdatingProfile}
                            className="w-full py-3 bg-purple-650 hover:bg-purple-500 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-purple-600/15 disabled:opacity-50"
                          >
                            {isUpdatingProfile ? (
                              <>
                                <RefreshCw className="w-4 h-4 animate-spin text-white" />
                                <span>Persisting updates...</span>
                              </>
                            ) : (
                              <>
                                <Upload className="w-4 h-4 text-white" />
                                <span>Save Profile Details</span>
                              </>
                            )}
                          </button>
                        </div>

                      </form>
                    ) : (
                      <div className="text-center py-6">
                        <p className="text-xs text-slate-400">Please Authenticate to lock language configuration nodes.</p>
                      </div>
                    )}
                  </div>

                  {/* System Preference block */}
                  <div className="p-6 bg-[#101524] border border-slate-800 rounded-2xl space-y-4">
                    <h4 className="text-sm font-bold text-white border-b border-white/5 pb-2 text-left uppercase tracking-wider font-mono">Workspace Preferences</h4>
                    
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <label className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block text-left">System Language preset</label>
                        <div className="grid grid-cols-2 gap-2">
                          {LANGUAGES.map((lang) => (
                            <button
                              type="button"
                              key={lang.code}
                              onClick={() => handleLanguageChange(lang.code)}
                              className={`p-2.5 rounded-xl border text-left truncate flex items-center gap-2 text-xs ${
                                language === lang.code ? "bg-purple-950 border-purple-500 text-purple-300 font-bold" : "bg-slate-950 border-slate-800 text-slate-400"
                              }`}
                            >
                              <span>{lang.flag}</span>
                              <span className="font-bold">{lang.name}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block text-left">Theme mode preference</label>
                        <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                          <button
                            type="button"
                            onClick={() => {
                              setTheme("dark");
                              document.documentElement.classList.add("dark");
                            }}
                            className={`p-2.5 rounded-xl border focus:outline-none transition ${
                              theme === "dark" ? "bg-purple-900 border-purple-505 text-white font-bold" : "bg-slate-950 border-slate-800 text-slate-400"
                            }`}
                          >
                            Dark glass mode
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setTheme("light");
                              document.documentElement.classList.remove("dark");
                            }}
                            className={`p-2.5 rounded-xl border focus:outline-none transition ${
                              theme === "light" ? "bg-purple-900 border-purple-500 text-white font-bold" : "bg-slate-955 border-slate-800 text-slate-400"
                            }`}
                          >
                            Light clean mode
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Right Settings (MoMo Billing & Credits & Logout) Column */}
                <div className="md:col-span-5 space-y-6 text-left">
                  
                  {/* Premium Billing Box */}
                  <div className="p-6 bg-[#101524] border border-slate-800 rounded-2xl space-y-4">
                    <h4 className="text-sm font-bold flex items-center gap-2 text-white border-b border-white/5 pb-2 uppercase tracking-wide font-mono">
                      <CreditCard className="w-4 h-4 text-purple-400" /> Carrier Billing &amp; PRO Upgrade
                    </h4>

                    <div className={`p-4 rounded-xl space-y-2 text-xs font-mono border ${
                      theme === "dark" ? "bg-slate-950 border-slate-800" : "bg-white border-slate-205"
                    }`}>
                      <div className="flex justify-between">
                        <span>Profile rank:</span>
                        <span className="text-purple-400 font-bold uppercase">{user?.isPro ? "Professional PRO" : "Standard Trial"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Chat query quota:</span>
                        <span className="text-slate-350 font-bold">{user?.isPro ? "Unlimited" : `${user?.credits?.chat || 0} / 3`}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Studio Media quota:</span>
                        <span className="text-slate-350 font-bold">{user?.isPro ? "Unlimited" : `${user?.credits?.image || 0} / 3`}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Workflow quota:</span>
                        <span className="text-slate-350 font-bold">{user?.isPro ? "Unlimited" : `${user?.credits?.business || 0} / 3`}</span>
                      </div>
                    </div>

                    {!user?.isPro ? (
                      <button
                        onClick={() => setShowUpgradeModal(true)}
                        className="w-full mt-3 py-3 bg-gradient-to-r from-purple-600 to-indigo-650 hover:opacity-90 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-purple-600/25 transition active:scale-95"
                      >
                        <Unlock className="w-4 h-4 animate-bounce text-white" /> Get Arcene Permanent PRO
                      </button>
                    ) : (
                      <div className="p-3 bg-emerald-500/10 border border-emerald-500/25 rounded-xl text-emerald-400 text-xs font-semibold font-mono text-center">
                        🛡️ Your premium active status is fully validated.
                      </div>
                    )}
                  </div>

                  {/* Security log & Sign out */}
                  <div className="p-6 bg-[#101524] border border-slate-800 rounded-2xl space-y-4">
                    <h4 className="text-sm font-bold text-white border-b border-white/5 pb-2 uppercase tracking-wide font-mono">Security Control</h4>
                    <p className="text-xs text-slate-400 leading-relaxed font-sans">
                      Sign out from current session indices to safely secure credentials and clear client cookies immediately.
                    </p>

                    <button
                      onClick={handleSignOut}
                      className="w-full py-2.5 bg-red-950/40 hover:bg-rose-900/60 text-rose-350 hover:text-white rounded-xl border border-rose-550/20 text-xs font-bold transition flex items-center justify-center gap-1.5"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out from Workstation</span>
                    </button>
                  </div>

                </div>

              </div>

            </div>
          )}


        </div>

      </div>

    </div>
  );
}
