import React, { useState, useEffect, useRef } from "react";
import {
  Smartphone,
  Cpu,
  Layers,
  Sparkles,
  CreditCard,
  Database,
  Terminal,
  Code,
  Download,
  CheckCircle,
  X,
  Play,
  RotateCcw,
  Search,
  BookOpen,
  LineChart,
  Settings,
  AlertCircle,
  Copy,
  ChevronRight,
  User,
  Activity,
  UserCheck,
  Send,
  Sliders,
  Image as ImageIcon,
  Video as VideoIcon,
  Mic,
  FileText,
  BadgeAlert,
  FolderSync,
  HelpCircle,
  Info,
  Trash2,
  Edit2,
  Languages,
  Sun,
  Moon,
  Volume2,
  LogOut,
  Bell,
  RefreshCw,
  Clock,
  Unlock,
  Plus,
  Camera,
  Upload,
  ArrowRight,
  Menu
} from "lucide-react";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { ApkLanding } from "./components/ApkLanding";
import { AuthSystem } from "./components/AuthSystem";
import { ArceneLogo } from "./components/ArceneLogo";
import { WorkspaceSandbox } from "./components/WorkspaceSandbox";
import { TourGuide } from "./components/TourGuide";
import { useLanguage, LANGUAGES, Language } from "./i18n";
import { AGENTS, MARKETPLACE_AGENTS, PROMPTS, PRODUCTION_CODE } from "./data";
import { UserProfile, WorkflowNode, MarketAgent, Agent, ChatSession } from "./types";

export default function App() {
  const { t, language, setLanguage } = useLanguage();

  // Navigation Toggles
  const [activeTab, setActiveTab] = useState<"landing" | "emulator" | "specs" | "admin">("landing");
  
  // Theme State
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  // User Profile State (Synched with logged in sessions)
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem("arcene_sess_user");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (err) {
        return null;
      }
    }
    return null; // Force account creation/login requirement
  });

  // Emulator Active Sub-feature View inside phone screen
  const [emulatorView, setEmulatorView] = useState<
    "home" | "chat" | "studio" | "workflow" | "marketplace" | "documents" | "profile" | "history"
  >("home");

  // Onboarding Active State
  const [isTourActive, setIsTourActive] = useState(false);

  // Mobile navigation slide drawer state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Auth Modal State
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<"signin" | "signup">("signup");

  // Chat History Sessions & Sync
  const [chats, setChats] = useState<ChatSession[]>([]);
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [chatSearchQuery, setChatSearchQuery] = useState("");
  const [isRenamingChatId, setIsRenamingChatId] = useState<string | null>(null);
  const [renameInputValue, setRenameInputValue] = useState("");

  // Chat Input Sub-state
  const [selectedAgent, setSelectedAgent] = useState<Agent>(AGENTS[0]);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<{ sender: "user" | "ai"; content: string; time: string }[]>([
    { sender: "ai", content: AGENTS[0].welcomeMessage, time: "Just now" }
  ]);
  const [isChatTyping, setIsChatTyping] = useState(false);
  const [isChatSidebarOpen, setIsChatSidebarOpen] = useState(true);

  // Studio Sub-state (Image & Video Creator)
  const [studioType, setStudioType] = useState<"image" | "video">("image");
  const [promptInput, setPromptInput] = useState("");
  const [imageStyle, setImageStyle] = useState("Cinematic 3D");
  const [generatedMedia, setGeneratedMedia] = useState<{
    id: string;
    type: "image" | "video";
    prompt: string;
    style?: string;
    url: string;
    status: "ready" | "creating";
  }[]>([]);
  const [isMediaCreating, setIsMediaCreating] = useState(false);

  // Workflow Builder Sub-state
  const [workflowNodes, setWorkflowNodes] = useState<WorkflowNode[]>([
    { id: "wf-1", type: "summarizer", label: "Extract Core Document Insights", prompt: "Synthesize the provided company briefing document and isolate key action items." },
    { id: "wf-2", type: "translation", label: "Translate to Spanish", prompt: "Translate the previous summary points clearly for an international client." },
    { id: "wf-3", type: "marketing", label: "Generate Social Hook", prompt: "Formulate a punchy, click-optimized Facebook post using the translated material." }
  ]);
  const [workflowInput, setWorkflowInput] = useState("Arcene AI integrates high-availability model routing and localized wallets directly on Android devices. This enables developers in emerging tech hubs (such as Kampala and Kigali) to monetize enterprise-grade agents natively via automated MTN Mobile Money.");
  const [workflowProcessing, setWorkflowProcessing] = useState(false);
  const [workflowActiveIndex, setWorkflowActiveIndex] = useState<number | null>(null);

  // Document Tools Sub-state
  const [uploadedDocName, setUploadedDocName] = useState("arcene_quarterly_projection_draft.docx");
  const [uploadedDocText, setUploadedDocText] = useState(
    "Arcene AI represents a revolutionary Multi-Agent application framework designed for rapid integration of generative networks. In East African tech corridors, standard payment platforms frequently fail due to credit card omission. Arcene solves this by providing native collections via MTN MoMo and Airtel Money APIs directly. Our financial model targets capturing $45,000 MRR by Q4. Standard Free memberships are metered at 3 operations per engine. Direct upgrade keys activate permanent priority access immediately."
  );
  const [docSummaryLength, setDocSummaryLength] = useState<"short" | "medium" | "long">("medium");
  const [isSummarizingDoc, setIsSummarizingDoc] = useState(false);
  const [docResultSummary, setDocResultSummary] = useState<string | null>(null);

  // Voice Synthesizer Sub-state
  const [voiceText, setVoiceText] = useState("Hello and welcome. Arcene AI represents the absolute synthesis of generative models.");
  const [voiceWaveActive, setVoiceWaveActive] = useState(false);
  const [voiceLogs, setVoiceLogs] = useState<string[]>([]);

  // Marketplace Sub-state
  const [marketSearchQuery, setMarketSearchQuery] = useState("");
  const [installedMarketAgentIds, setInstalledMarketAgentIds] = useState<string[]>(["mkt-1", "mkt-6"]);

  // Mobile Money subscription popups
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [upgradeMethod, setUpgradeMethod] = useState<"mtn" | "airtel" | "card">("mtn");
  const [phoneForBilling, setPhoneForBilling] = useState("0788123456");
  const [creditCardNumber, setCreditCardNumber] = useState("4111 2222 3333 4444");
  const [isSubmittingPayment, setIsSubmittingPayment] = useState(false);
  const [billingStep, setBillingStep] = useState<"input" | "ussd_pending" | "success">("input");
  const [momoUssdCode, setMomoUssdCode] = useState("");
  const [momoPin, setMomoPin] = useState("");

  // Admin Metrics & SSE
  const [adminMetrics, setAdminMetrics] = useState<any>(null);
  const [specSubTab, setSpecSubTab] = useState<"flutter" | "node" | "postgres" | "docker">("flutter");
  const [isMuted, setIsMuted] = useState(false);
  const [adminNotifications, setAdminNotifications] = useState<any[]>([]);
  const [registeredUsers, setRegisteredUsers] = useState<any[]>([]);

  // Profile Customization States
  const [profileName, setProfileName] = useState("");
  const [profilePassword, setProfilePassword] = useState("");
  const [profileAvatar, setProfileAvatar] = useState<string | null>(null);
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);
  const [profileSaveSuccess, setProfileSaveSuccess] = useState(false);
  const [profileError, setProfileError] = useState("");

  // Sync profile details when user loads
  useEffect(() => {
    if (user) {
      setProfileName(user.name);
      setProfileAvatar(user.avatar || null);
      setProfilePassword("");
      setProfileError("");
      setProfileSaveSuccess(false);
    }
  }, [user]);

  // Auto-start guided tour for first-time logged-in workspace entries
  useEffect(() => {
    if (activeTab === "emulator" && user) {
      const tourKey = `arcene_tour_completed_${user.email}`;
      const completed = localStorage.getItem(tourKey);
      if (!completed) {
        setIsTourActive(true);
      }
    }
  }, [activeTab, user]);

  const handleAvatarFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const MAX_WIDTH = 150;
        const MAX_HEIGHT = 150;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          // Compress as JPEG to keep the payload extremely lightweight (~5KB - 15KB)
          const dataUrl = canvas.toDataURL("image/jpeg", 0.75);
          setProfileAvatar(dataUrl);
          setProfileError("");
        }
      };
      img.onerror = () => {
        setProfileError("Failed to parse the selected image file.");
      };
      img.src = event.target?.result as string;
    };
    reader.onerror = () => {
      setProfileError("Could not read original image file.");
    };
    reader.readAsDataURL(file);
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!profileName.trim()) {
      setProfileError("Full Name is required.");
      return;
    }

    setIsUpdatingProfile(true);
    setProfileError("");
    setProfileSaveSuccess(false);

    try {
      const res = await fetch("/api/user/update-profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: user.email,
          name: profileName,
          password: profilePassword,
          avatar: profileAvatar
        })
      });

      const data = await res.json();
      if (!res.ok) {
        setProfileError(data.error || "Failed to update profile details.");
        setIsUpdatingProfile(false);
        return;
      }

      if (data.success && data.user) {
        // preserve credits
        const updatedProfile = {
          ...user,
          name: data.user.name,
          email: data.user.email,
          avatar: data.user.avatar,
          isPro: data.user.isPro,
          language: data.user.language || user.language,
          theme: data.user.theme || user.theme
        };
        setUser(updatedProfile);
        localStorage.setItem("arcene_sess_user", JSON.stringify(updatedProfile));
        setProfileSaveSuccess(true);
        setProfilePassword("");
        setTimeout(() => setProfileSaveSuccess(false), 4500);
      } else {
        setProfileError("Failed to update profile.");
      }
    } catch (err) {
      setProfileError("Connection error. Could not connect to verification server.");
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  // Auto detect system theme
  useEffect(() => {
    const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(isDark ? "dark" : "light");
    
    // Sync with active HTML element
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  // Sync state shifts visual theme
  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    if (next === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    // Sync theme to DB preferences
    if (user?.email) {
      fetch("/api/user/preferences", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: user.email, theme: next }),
      }).catch((e) => console.log("Local sync preference only"));
    }
  };

  const handleLanguageChange = (code: Language) => {
    setLanguage(code);
    if (user?.email) {
      fetch("/api/user/preferences", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: user.email, language: code }),
      }).catch((e) => console.log("Local sync preference only"));
    }
  };

  // Sync Chats, Media, Docs when a user logs in successfully
  useEffect(() => {
    if (user) {
      fetchChats();
      fetchMediaGallery();
    } else {
      setChats([]);
      setGeneratedMedia([]);
    }
  }, [user]);

  // Establish Admin SSE connection
  useEffect(() => {
    const sse = new EventSource("/api/admin/sse");
    
    sse.addEventListener("register", (e: any) => {
      try {
        const data = JSON.parse(e.data);
        triggerClientAlert("register", data.notification);
        fetchAdminMetrics();
      } catch (err) {}
    });

    sse.addEventListener("payment", (e: any) => {
      try {
        const data = JSON.parse(e.data);
        triggerClientAlert("payment", data.notification);
        const voiceMsg = data.notification?.message || "New payment received successfully.";
        playVoiceNotice("Attention: " + voiceMsg); // Native speech synthesis with preceding synth chime
        fetchAdminMetrics();
      } catch (err) {}
    });

    sse.addEventListener("subscription", (e: any) => {
      try {
        const data = JSON.parse(e.data);
        triggerClientAlert("subscription", { title: "New Subscription", message: `${data.name} acquired Arcene PRO` });
        fetchAdminMetrics();
      } catch (err) {}
    });

    sse.addEventListener("alert", (e: any) => {
      try {
        const data = JSON.parse(e.data);
        triggerClientAlert("alert", data);
      } catch (err) {}
    });

    return () => {
      sse.close();
    };
  }, []);

  // Fetch admin stats
  useEffect(() => {
    fetchAdminMetrics();
  }, [activeTab]);

  const fetchAdminMetrics = async () => {
    try {
      const res = await fetch("/api/admin/metrics");
      const data = await res.json();
      setAdminMetrics(data);
      if (data.notifications) {
        setAdminNotifications(data.notifications);
      }
    } catch (e) {
      console.error("Failed to fetch admin metrics", e);
    }

    try {
      const res = await fetch("/api/admin/users");
      const data = await res.json();
      if (data.success) {
        setRegisteredUsers(data.users);
      }
    } catch (e) {
      console.error("Failed to load registered users directory", e);
    }
  };

  const playVoiceNotice = (text: string) => {
    if (isMuted) return;
    try {
      if ("AudioContext" in window || "webkitAudioContext" in window) {
        const AudioClass = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = new AudioClass();
        const now = ctx.currentTime;
        
        const osc1 = ctx.createOscillator();
        const gain1 = ctx.createGain();
        osc1.type = "sine";
        osc1.frequency.setValueAtTime(523.25, now);
        osc1.frequency.exponentialRampToValueAtTime(880.00, now + 0.15);
        gain1.gain.setValueAtTime(0.12, now);
        gain1.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
        
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.type = "sine";
        osc2.frequency.setValueAtTime(659.25, now);
        osc2.frequency.exponentialRampToValueAtTime(1046.50, now + 0.15);
        gain2.gain.setValueAtTime(0.1, now);
        gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
        
        osc1.connect(gain1);
        gain1.connect(ctx.destination);
        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        
        osc1.start(now);
        osc1.stop(now + 0.5);
        osc2.start(now);
        osc2.stop(now + 0.5);
      }
    } catch (e) {
      console.warn("Audio Context chime not supported or allowed yet:", e);
    }

    if ("speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = "en-US";
        utterance.volume = 1.0;
        utterance.rate = 0.92;
        window.speechSynthesis.speak(utterance);
      } catch (err) {}
    }
  };

  const triggerClientAlert = (type: string, payload: any) => {
    // Desktop Notification Card Stack
    setAdminNotifications((prev) => [
      {
        id: "alert-" + Math.floor(Math.random() * 100000),
        type,
        title: payload.title || "Real-time Notification",
        message: payload.message || "Operation triggered.",
        createdAt: new Date().toLocaleTimeString(),
      },
      ...prev,
    ]);
  };

  const clearAdminNotifications = async () => {
    try {
      await fetch("/api/admin/notifications/clear", { method: "POST" });
      setAdminNotifications([]);
    } catch (e) {}
  };

  const deleteIndividualNotification = async (notifId: string) => {
    try {
      const res = await fetch("/api/admin/notifications/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: notifId }),
      });
      if (res.ok) {
        fetchAdminMetrics();
      }
    } catch (err) {
      console.error("Purging alert error:", err);
    }
  };

  const deleteIndividualUser = async (userId: string) => {
    if (!window.confirm("Are you sure you want to completely purge this user's workspace, documents, chats, and records?")) return;
    try {
      const res = await fetch("/api/admin/users/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: userId }),
      });
      if (res.ok) {
        fetchAdminMetrics();
      }
    } catch (err) {
      console.error("Purging user error:", err);
    }
  };

  const handleUpdatePaymentStatus = async (txId: string, status: "completed" | "rejected", email: string) => {
    try {
      const res = await fetch("/api/admin/transactions/status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: txId, status, email }),
      });
      if (res.ok) {
        fetchAdminMetrics();
      }
    } catch (err) {
      console.error("Updating payment state error:", err);
    }
  };

  // Auth success
  const handleAuthSuccess = (userData: any) => {
    setUser({
      name: userData.name,
      email: userData.email,
      isPro: userData.isPro,
      credits: {
        chat: 3,
        image: 3,
        video: 3,
        voice: 3,
        editing: 3,
        document: 3,
        marketing: 3,
        business: 3,
        education: 3,
      },
    });
    setShowAuthModal(false);
    // Direct routing to Emulator immediately
    setActiveTab("emulator");
  };

  const handleLogOut = () => {
    localStorage.removeItem("arcene_sess_user");
    setUser(null);
    setChats([]);
    setGeneratedMedia([]);
    setEmulatorView("home");
    setActiveTab("landing");
  };

  // ------------------------------------------------------------------
  // CHAT HISTORY CONTROLLER
  // ------------------------------------------------------------------
  const fetchChats = async () => {
    if (!user) return;
    try {
      const res = await fetch(`/api/chats?email=${user.email}`);
      const data = await res.json();
      setChats(data.chats || []);
      if (data.chats && data.chats.length > 0) {
        const last = data.chats[data.chats.length - 1];
        setSelectedChatId(last.id);
        setChatMessages(last.messages.length > 0 ? last.messages : [{ sender: "ai", content: AGENTS[0].welcomeMessage, time: "Just now" }]);
      }
    } catch (e) {}
  };

  const createNewChatThread = async (agent: Agent): Promise<string | null> => {
    if (!user) {
      triggerAuthModal("signup");
      return null;
    }
    try {
      const res = await fetch("/api/chats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: user.email,
          agentId: agent.id,
          title: `Chat with ${agent.name}`,
        }),
      });
      const data = await res.json();
      if (data.chat) {
        setChats((prev) => [...prev, data.chat]);
        setSelectedChatId(data.chat.id);
        const welcome = { sender: "ai" as const, content: agent.welcomeMessage, time: "Just now" };
        setChatMessages([welcome]);
        
        // Auto message append to server instance
        await fetch(`/api/chats/${data.chat.id}/messages`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: agent.welcomeMessage, sender: "ai" }),
        });
        return data.chat.id;
      }
    } catch (e) {}
    return null;
  };

  const handleRenameChat = async (id: string) => {
    if (!renameInputValue.trim()) return;
    try {
      const res = await fetch(`/api/chats/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: renameInputValue.trim() }),
      });
      if (res.ok) {
        setChats((prev) =>
          prev.map((c) => (c.id === id ? { ...c, title: renameInputValue.trim() } : c))
        );
        setIsRenamingChatId(null);
        setRenameInputValue("");
      }
    } catch (e) {}
  };

  const handleDeleteChat = async (id: string) => {
    try {
      const res = await fetch(`/api/chats/${id}`, { method: "DELETE" });
      if (res.ok) {
        setChats((prev) => prev.filter((c) => c.id !== id));
        if (selectedChatId === id) {
          setSelectedChatId(null);
          setChatMessages([{ sender: "ai", content: "Chat deleted. Start a new session.", time: "Just now" }]);
        }
      }
    } catch (e) {}
  };

  const handleTogglePinChat = async (id: string, currentPinned: boolean) => {
    try {
      const res = await fetch(`/api/chats/${id}/pin`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pinned: !currentPinned }),
      });
      if (res.ok) {
        setChats((prev) =>
          prev.map((c) => (c.id === id ? { ...c, pinned: !currentPinned } : c))
        );
      }
    } catch (e) {}
  };

  const handleExportChatToPDF = (id: string) => {
    window.location.href = `/api/chats/${id}/export`;
  };

  const fetchMediaGallery = async () => {
    if (!user) return;
    try {
      const res = await fetch(`/api/media?email=${user.email}`);
      const data = await res.json();
      setGeneratedMedia(data.media || []);
    } catch (e) {}
  };

  // Deduct credits helper
  const checkAndConsumeCredit = (category: keyof UserProfile["credits"]): boolean => {
    if (!user) {
      triggerAuthModal("signup");
      return false;
    }
    if (user.isPro) return true;
    
    const remaining = user.credits[category];
    if (remaining <= 0) {
      handleTriggerProDirect();
      return false;
    }

    // Deduct on local profile
    setUser((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        credits: {
          ...prev.credits,
          [category]: prev.credits[category] - 1,
        },
      };
    });
    return true;
  };

  // Re-fill trial credits for testing ease
  const handleResetCredits = () => {
    if (!user) return;
    setUser((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        isPro: false,
        credits: {
          chat: 3,
          image: 3,
          video: 3,
          voice: 3,
          editing: 3,
          document: 3,
          marketing: 3,
          business: 3,
          education: 3,
        },
      };
    });
  };

  // 1. Chat controller
  const handleSendMessage = async () => {
    if (!chatInput.trim()) return;
    if (!user) {
      triggerAuthModal("signup");
      return;
    }
    if (!checkAndConsumeCredit("chat")) return;

    // Create a database session if none active
    let activeId = selectedChatId;
    let initialMsgs = chatMessages;
    if (!activeId) {
      const newId = await createNewChatThread(selectedAgent);
      if (!newId) return;
      activeId = newId;
      initialMsgs = [{ sender: "ai" as const, content: selectedAgent.welcomeMessage, time: "Just now" }];
    }

    const userMsg = chatInput;
    setChatInput("");
    const updatedMessages = [...initialMsgs, { sender: "user" as const, content: userMsg, time: "Just now" }];
    setChatMessages(updatedMessages);
    setIsChatTyping(true);

    try {
      // Step 1: Push User Message
      await fetch(`/api/chats/${activeId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg }),
      });

      // Step 2: Trigger AI Generation
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [{ role: "user", content: userMsg }],
          agentId: selectedAgent.id,
        }),
      });
      const data = await response.json();
      
      // Step 3: Save AI Message
      await fetch(`/api/chats/${activeId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: data.text }),
      });

      setChatMessages((prev) => [...prev, { sender: "ai", content: data.text, time: "Just now" }]);
      fetchChats(); // Sync sidebar titles
    } catch (err) {
      setChatMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          content: "❌ API Connection timeout. Restructuring route channels. Under dynamic simulation fallback mode, Arcene continues to respond.",
          time: "Just now",
        },
      ]);
    } finally {
      setIsChatTyping(false);
    }
  };

  // 2. OCR Summarizer controller
  const handleSummarizeDoc = async () => {
    if (!uploadedDocText.trim()) return;
    if (!user) {
      triggerAuthModal("signup");
      return;
    }
    if (!checkAndConsumeCredit("document")) return;

    setIsSummarizingDoc(true);
    setDocResultSummary(null);

    try {
      const response = await fetch("/api/summarize-doc", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          docText: uploadedDocText,
          docName: uploadedDocName,
          length: docSummaryLength,
          email: user.email,
        }),
      });
      const data = await response.json();
      setDocResultSummary(data.summary);
    } catch (err) {
      setDocResultSummary("Failed to complete document analysis due to link interruption.");
    } finally {
      setIsSummarizingDoc(false);
    }
  };

  // 3. Media Generator (Style selection)
  const handleGenerateMedia = async () => {
    if (!promptInput.trim()) return;
    if (!user) {
      triggerAuthModal("signup");
      return;
    }
    const cat = studioType === "image" ? "image" : "video";
    if (!checkAndConsumeCredit(cat)) return;

    setIsMediaCreating(true);
    const mockId = "g-" + Math.floor(Math.random() * 100000);
    
    // Add pending generation
    const pendingItem = {
      id: mockId,
      type: studioType,
      prompt: promptInput,
      style: imageStyle,
      url: "",
      status: "creating" as const,
    };
    setGeneratedMedia((prev) => [pendingItem, ...prev]);
    setPromptInput("");

    setTimeout(async () => {
      let matchedUrl = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=350&q=80"; // Abstract
      if (imageStyle.toLowerCase().includes("anime")) {
        matchedUrl = "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=350&q=80"; // Bright synth
      } else if (imageStyle.toLowerCase().includes("cinematic") || imageStyle.toLowerCase().includes("3d")) {
        matchedUrl = "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&w=350&q=80"; // Dark glowing neon
      } else if (imageStyle.toLowerCase().includes("product")) {
        matchedUrl = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=350&q=80"; // Clean product
      }

      try {
        const res = await fetch("/api/media", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: user.email,
            type: studioType,
            prompt: pendingItem.prompt,
            style: pendingItem.style,
            url: matchedUrl,
          }),
        });
        const saved = await res.json();
        setGeneratedMedia((prev) =>
          prev.map((item) => (item.id === mockId ? { ...item, status: "ready", url: matchedUrl } : item))
        );
      } catch (err) {}
      setIsMediaCreating(false);
    }, 2000);
  };

  // 4. Voice Waveform Simulation
  const triggerVoiceSynthesis = () => {
    if (!voiceText.trim()) return;
    if (!user) {
      triggerAuthModal("signup");
      return;
    }
    if (!checkAndConsumeCredit("voice")) return;

    setVoiceWaveActive(true);
    setVoiceLogs((prev) => [`Synthesizing customized AI Voice from text: "${voiceText.substring(0, 35)}..."`, ...prev]);

    setTimeout(() => {
      setVoiceWaveActive(false);
      setVoiceLogs((prev) => ["Speech Synthesized. Transmitting standard audio buffers.", ...prev]);
      // Play voice output directly using standard web speech
      playVoiceNotice(voiceText);
    }, 2000);
  };

  // 5. Workflow Chain Execution
  const handleRunWorkflow = async () => {
    if (!workflowInput.trim()) return;
    if (!user) {
      triggerAuthModal("signup");
      return;
    }
    if (!checkAndConsumeCredit("business")) return;

    setWorkflowProcessing(true);
    setWorkflowActiveIndex(0);

    try {
      const res = await fetch("/api/workflow/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          steps: workflowNodes,
          initialInput: workflowInput,
        }),
      });
      const data = await res.json();

      // Sequentially map outputs onto UI
      for (let i = 0; i < workflowNodes.length; i++) {
        setWorkflowActiveIndex(i);
        await new Promise((resolve) => setTimeout(resolve, 1200));
        setWorkflowNodes((prev) =>
          prev.map((node, index) => {
            if (index === i) {
              const matchedRes = data.results.find((r: any) => r.stepId === node.id);
              return { ...node, output: matchedRes ? matchedRes.output : "Successfully integrated outputs." };
            }
            return node;
          })
        );
      }
    } catch (err) {
      console.error(err);
    } finally {
      setWorkflowProcessing(false);
      setWorkflowActiveIndex(null);
    }
  };

  const handleResetWorkflow = () => {
    setWorkflowNodes((prev) => prev.map((node) => ({ ...node, output: undefined })));
  };

  // USSD Pin verification and upgrades
  const triggerPaymentInitiate = () => {
    setIsSubmittingPayment(true);
    setTimeout(() => {
      setIsSubmittingPayment(false);
      setBillingStep("ussd_pending");
      const randCode = upgradeMethod === "mtn" ? "*165*3#" : "*185#";
      setMomoUssdCode(randCode);
    }, 1500);
  };

  const handleVerifyUssdMoMoPin = async () => {
    if (momoPin.length < 4) return;
    setIsSubmittingPayment(true);

    try {
      const res = await fetch("/api/payments/momo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: user?.email || "victoirenikubwayo@gmail.com",
          amount: upgradeMethod === "card" ? "12" : "5000",
          paymentMethod: upgradeMethod,
          phone: phoneForBilling,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setIsSubmittingPayment(false);
        setBillingStep("success");
        setUser((prev: any) => ({ ...prev, isPro: true }));
        fetchAdminMetrics();
      }
    } catch (err) {
      setIsSubmittingPayment(false);
    }
  };

  const handleTriggerProDirect = () => {
    setBillingStep("input");
    setShowUpgradeModal(true);
  };

  const handleInstallAgent = (id: string) => {
    if (installedMarketAgentIds.includes(id)) {
      setInstalledMarketAgentIds((prev) => prev.filter((item) => item !== id));
    } else {
      setInstalledMarketAgentIds((prev) => [...prev, id]);
    }
  };

  const triggerAuthModal = (mode: "signin" | "signup") => {
    setAuthModalMode(mode);
    setShowAuthModal(true);
  };

  const filteredChats = chats.filter((c) =>
    c.title.toLowerCase().includes(chatSearchQuery.toLowerCase())
  );

  return (
    <div className={`min-h-screen font-sans antialiased overflow-x-hidden transition-colors duration-200 ${
      theme === "dark" ? "bg-[#0b0f19] text-slate-100" : "bg-slate-50 text-slate-900"
    }`}>
      
      {/* -------------------- GLASS HEADER -------------------- */}
      <header className={`sticky top-0 z-50 border-b backdrop-blur-md transition-colors ${
        theme === "dark" ? "bg-[#0b0f19]/80 border-slate-800" : "bg-white/80 border-slate-200"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          <div className="flex items-center gap-3">
            {/* Hamburger mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-xl border transition-all md:hidden cursor-pointer shrink-0 ${
                theme === "dark" 
                  ? "border-slate-800 bg-slate-900/40 hover:bg-slate-900 text-slate-300" 
                  : "border-slate-200 bg-slate-50 hover:bg-slate-105 text-slate-700"
              }`}
              title="Toggle Navigation Menu"
              id="hamburger-toggle-button"
            >
              <Menu className="w-4 h-4" />
            </button>

            <ArceneLogo size={38} glow={theme === "dark"} />
            <div>
              <span className="font-extrabold text-lg tracking-wider block">ARCENE AI</span>
              <span className={`text-[9px] font-mono px-1.5 py-0.2 rounded-sm border block w-fit ${
                theme === "dark" 
                  ? "bg-purple-900/40 text-purple-300 border-purple-500/10"
                  : "bg-purple-50 text-purple-600 border-purple-200"
              }`}>
                {t("nav_features")}
              </span>
            </div>
          </div>

          {/* Desktop Navigation Link Toggles */}
          <div className="hidden md:flex items-center gap-1.5 text-xs font-semibold tracking-wide">
            <button
              onClick={() => setActiveTab("landing")}
              className={`px-3 py-2 rounded-lg transition-all ${
                activeTab === "landing"
                  ? theme === "dark" ? "bg-slate-850 text-purple-300" : "bg-slate-200 text-purple-600"
                  : "text-slate-400 hover:text-slate-600 dark:hover:text-white"
              }`}
            >
              {t("nav_home")}
            </button>
            <button
              onClick={() => setActiveTab("emulator")}
              className={`px-3 py-2 rounded-lg transition-all flex items-center gap-2 ${
                activeTab === "emulator"
                  ? "bg-purple-600 text-white shadow shadow-purple-600/20"
                  : "text-slate-400 hover:text-slate-600 dark:hover:text-white"
              }`}
            >
              <Cpu className="w-3.5 h-3.5 animate-pulse" /> Launch Intelligent Workspace
            </button>

            {/* Admin control visible ONLY for super admin */}
            {user?.email === "arceneirakoze@proton.me" && (
              <button
                onClick={() => setActiveTab("admin")}
                className={`px-3 py-2 rounded-lg transition-all flex items-center gap-1.5 ${
                  activeTab === "admin"
                    ? "bg-rose-600 text-white"
                    : "text-slate-400 hover:text-rose-500"
                }`}
              >
                <LineChart className="w-3.5 h-3.5" /> Admin Panel
              </button>
            )}
          </div>

          {/* Right utility triggers: Language, Theme, User Accounts */}
          <div className="flex items-center gap-3">
            
            {/* Theme switcher */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg border transition ${
                theme === "dark" ? "border-slate-800 hover:bg-slate-900 text-yellow-400" : "border-slate-200 hover:bg-slate-100 text-indigo-600"
              }`}
              title="Switch Themes"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Language selectors dropdown */}
            <div className="relative group">
              <button className={`p-2 rounded-lg border flex items-center gap-1.5 text-xs font-semibold ${
                theme === "dark" ? "border-slate-800 text-slate-300 bg-slate-900/30" : "border-slate-200 text-slate-700 bg-slate-100/30"
              }`}>
                <Languages className="w-4 h-4" />
                <span className="uppercase">{language}</span>
              </button>
              <div className={`absolute right-0 mt-1.5 w-40 rounded-xl border p-1 shadow-xl hidden group-hover:block z-50 animate-fade-in ${
                theme === "dark" ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
              }`}>
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleLanguageChange(lang.code)}
                    className={`w-full text-left px-3 py-1.5 text-xs rounded-lg flex items-center gap-2 hover:bg-purple-600 hover:text-white transition ${
                      language === lang.code ? "bg-purple-500/10 text-purple-400" : "text-slate-400"
                    }`}
                  >
                    <span>{lang.flag}</span>
                    <span>{lang.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Subscription status or authentication */}
            {user ? (
              <div className="flex items-center gap-3 pl-2.5 border-l border-slate-700/50">
                <div className="hidden lg:block text-right">
                  <span className="text-xs font-bold block">{user.name}</span>
                  <span className="text-[9px] text-purple-400 font-mono block">
                    {user.isPro ? "PRO USER" : "FREE MEMBER"}
                  </span>
                </div>
                <button
                  onClick={handleLogOut}
                  className={`p-2 rounded-lg border transition ${
                    theme === "dark" ? "border-slate-800 hover:bg-slate-900 text-slate-400 hover:text-white" : "border-slate-200 hover:bg-slate-100 text-slate-500 hover:text-black"
                  }`}
                  title={t("nav_sign_out")}
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 pl-2.5 border-l border-slate-700/50">
                <button
                  onClick={() => triggerAuthModal("signin")}
                  className="px-3 py-1.5 text-xs font-semibold text-slate-400 hover:text-purple-400 transition"
                >
                  {t("nav_sign_in")}
                </button>
                <button
                  onClick={() => triggerAuthModal("signup")}
                  className="px-3.5 py-1.5 text-xs font-semibold bg-purple-600 hover:bg-purple-500 text-white rounded-lg transition shadow"
                >
                  {t("nav_join_me")}
                </button>
              </div>
            )}
          </div>

        </div>
      </header>

      {/* -------------------- MOBILE HAMBURGER SLIDE MENU DRAWER -------------------- */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden" id="mobile-drawer-overlay">
          {/* Backdrop with transition mask */}
          <div 
            className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity duration-300"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          
          {/* Slide Drawer container panel */}
          <div className={`relative w-80 max-w-[85vw] h-full flex flex-col p-6 shadow-2xl transition-transform duration-300 transform translate-x-0 outline-none ${
            theme === "dark" ? "bg-[#0b0f19] border-r border-slate-800 text-white" : "bg-white border-r border-slate-205 text-slate-900"
          }`}>
            <div className="flex items-center justify-between pb-6 border-b border-slate-800/20">
              <div className="flex items-center gap-2">
                <ArceneLogo size={28} glow={theme === "dark"} />
                <span className="font-extrabold text-md tracking-wider">ARCENE AI</span>
              </div>
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className={`p-1.5 rounded-lg border transition ${
                  theme === "dark" 
                    ? "border-slate-800 bg-slate-900/40 hover:bg-slate-900 text-slate-400 hover:text-white" 
                    : "border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-black"
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Simulated/Synced User profile status in mobile menu panel */}
            {user && (
              <div className={`p-4 rounded-2xl border my-4 text-left ${
                theme === "dark" ? "bg-slate-900/40 border-slate-800/60" : "bg-slate-50 border-slate-200"
              }`}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-600 flex items-center justify-center font-bold text-white text-sm shrink-0">
                    {user.name ? user.name[0].toUpperCase() : "U"}
                  </div>
                  <div className="min-w-0">
                    <h5 className="font-extrabold text-xs truncate">{user.name}</h5>
                    <p className={`text-[9px] font-mono font-bold mt-0.5 ${user.isPro ? "text-purple-400" : "text-slate-400"}`}>
                      {user.isPro ? "PRO CONSOLE ACTIVE" : "FREE LEVEL ACCESS"}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation links targeting specific emulatorViews or activeTabs */}
            <div className="flex-1 space-y-2 py-4 overflow-y-auto pr-1">
              {[
                { label: "IntelliHub (Dashboard)", view: "home" as const, icon: Sliders },
                { label: "AI Chat Interface", view: "chat" as const, icon: Cpu },
                { label: "Specialist Agents", view: "marketplace" as const, icon: Search },
                { label: "Conversation History", view: "history" as const, icon: Clock },
                { label: "Workflows & Pipelines", view: "workflow" as const, icon: Layers },
                { label: "Documents OCR Scanner", view: "documents" as const, icon: FileText },
                { label: "Media Creation Studio", view: "studio" as const, icon: ImageIcon },
                { label: "Account Profile Settings", view: "profile" as const, icon: User },
              ].map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === "emulator" && emulatorView === item.view;
                return (
                  <button
                    key={item.view}
                    onClick={() => {
                        setActiveTab("emulator");
                        setEmulatorView(item.view);
                        setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold tracking-wide text-left transition ${
                      isActive 
                        ? "bg-purple-600 text-white shadow-lg shadow-purple-600/15" 
                        : theme === "dark" 
                          ? "hover:bg-slate-900 text-slate-300 hover:text-white" 
                          : "hover:bg-slate-100 text-slate-700 hover:text-black"
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Sign Out or account authentication details footer */}
            <div className="pt-4 border-t border-slate-800/20 space-y-3">
              {user ? (
                <button
                  onClick={() => {
                    handleLogOut();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-between text-xs font-bold text-rose-500 hover:text-rose-400 p-3 hover:bg-rose-500/5 rounded-xl transition"
                >
                  <span className="flex items-center gap-2">
                    <LogOut className="w-4 h-4" />
                    Account Sign Out
                  </span>
                </button>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => {
                      triggerAuthModal("signin");
                      setIsMobileMenuOpen(false);
                    }}
                    className={`py-2.5 border text-xs font-semibold rounded-lg text-center cursor-pointer transition ${
                      theme === "dark" 
                        ? "bg-slate-950 border-slate-800 text-slate-300 hover:text-white" 
                        : "bg-slate-50 border-slate-200 text-slate-700 hover:text-slate-950"
                    }`}
                  >
                    Login
                  </button>
                  <button
                    onClick={() => {
                      triggerAuthModal("signup");
                      setIsMobileMenuOpen(false);
                    }}
                    className="py-2.5 bg-purple-600 hover:bg-purple-550 text-white text-xs font-semibold rounded-lg text-center cursor-pointer transition"
                  >
                    Join
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* -------------------- VIEW ROUTERS -------------------- */}
      <main className="min-h-[calc(100vh-72px)] relative">
        
        {/* LANDING TAB */}
        {activeTab === "landing" && (
          <div>
            <ApkLanding onTriggerDirectEmulator={() => setActiveTab("emulator")} />
            
            {/* Mini visual guidelines dashboard */}
            <div className={`py-16 border-t ${theme === "dark" ? "bg-slate-950/60 border-slate-900" : "bg-slate-100/50 border-slate-200"}`}>
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                  <div className="lg:col-span-4 space-y-4">
                    <div className="text-xs uppercase font-mono tracking-widest text-teal-400 font-bold">ARCENE TECH SPECIFICATIONS</div>
                    <h3 className="text-2xl font-bold tracking-tight">Production Ready System Architecture</h3>
                    <p className="text-sm text-slate-400">
                      Explore the multi-module software suite codes packaged within the sideloaded binary that is coordinated directly with this interactive workspace sandbox.
                    </p>
                    <button
                      onClick={() => setActiveTab("emulator")}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-purple-500 hover:text-purple-400 transition font-mono border border-purple-500/20 px-3 py-1.5 rounded-lg"
                    >
                      Launch Intelligent Workspace <ChevronRight className="w-3" />
                    </button>
                  </div>
                  <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className={`p-5 rounded-xl border space-y-2 ${theme === "dark" ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
                      <div className="flex items-center gap-2 text-purple-500 font-bold text-sm">
                        <Terminal className="w-4 h-4" /> Flutter Native Mobilizer
                      </div>
                      <p className="text-xs text-slate-400">
                        Compiles on Android Studio. Manages direct shared preference sessions, local device push listeners, and multi-agent category routes.
                      </p>
                    </div>
                    <div className={`p-5 rounded-xl border space-y-2 ${theme === "dark" ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
                      <div className="flex items-center gap-2 text-emerald-500 font-bold text-sm">
                        <Database className="w-4 h-4" /> Relational Postgres Schema
                      </div>
                      <p className="text-xs text-slate-400">
                        Structured user logs, chat messages trails, premium transaction ledgers, and auto-router execution reports.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}        {/* INTUITIVE WORKSPACE APP */}
        {activeTab === "emulator" && (
          <ErrorBoundary theme={theme}>
            <WorkspaceSandbox
              theme={theme}
              setTheme={(t: any) => setTheme(t)}
              user={user}
              emulatorView={emulatorView}
              setEmulatorView={setEmulatorView}
              selectedAgent={selectedAgent}
              setSelectedAgent={setSelectedAgent}
              chatInput={chatInput}
              setChatInput={setChatInput}
              chatMessages={chatMessages}
              isChatTyping={isChatTyping}
              chats={chats}
              selectedChatId={selectedChatId}
              setSelectedChatId={setSelectedChatId}
              isRenamingChatId={isRenamingChatId}
              setIsRenamingChatId={setIsRenamingChatId}
              renameInputValue={renameInputValue}
              setRenameInputValue={setRenameInputValue}
              chatSearchQuery={chatSearchQuery}
              setChatSearchQuery={setChatSearchQuery}
              isChatSidebarOpen={isChatSidebarOpen}
              setIsChatSidebarOpen={setIsChatSidebarOpen}
              handleSendMessage={handleSendMessage}
              createNewChatThread={createNewChatThread}
              handleExportChatToPDF={handleExportChatToPDF}
              handleRenameChat={handleRenameChat}
              handleDeleteChat={handleDeleteChat}
              handleTogglePinChat={handleTogglePinChat}
              studioType={studioType}
              setStudioType={setStudioType}
              promptInput={promptInput}
              setPromptInput={setPromptInput}
              imageStyle={imageStyle}
              setImageStyle={setImageStyle}
              handleGenerateMedia={handleGenerateMedia}
              isMediaCreating={isMediaCreating}
              generatedMedia={generatedMedia as any}
              voiceText={voiceText}
              setVoiceText={setVoiceText}
              triggerVoiceSynthesis={triggerVoiceSynthesis}
              voiceWaveActive={voiceWaveActive}
              voiceLogs={voiceLogs}
              workflowInput={workflowInput}
              setWorkflowInput={setWorkflowInput}
              workflowNodes={workflowNodes}
              workflowActiveIndex={workflowActiveIndex}
              workflowProcessing={workflowProcessing}
              handleRunWorkflow={handleRunWorkflow}
              handleResetWorkflow={handleResetWorkflow}
              uploadedDocName={uploadedDocName}
              uploadedDocText={uploadedDocText}
              setUploadedDocText={setUploadedDocText}
              docSummaryLength={docSummaryLength}
              setDocSummaryLength={setDocSummaryLength}
              handleSummarizeDoc={handleSummarizeDoc}
              isSummarizingDoc={isSummarizingDoc}
              docResultSummary={docResultSummary}
              marketSearchQuery={marketSearchQuery}
              setMarketSearchQuery={setMarketSearchQuery}
              installedMarketAgentIds={installedMarketAgentIds}
              handleInstallAgent={handleInstallAgent}
              profileAvatar={profileAvatar}
              profileName={profileName}
              setProfileName={setProfileName}
              profilePassword={profilePassword}
              setProfilePassword={setProfilePassword}
              profileError={profileError}
              profileSaveSuccess={profileSaveSuccess}
              isUpdatingProfile={isUpdatingProfile}
              handleUpdateProfile={handleUpdateProfile}
              handleAvatarFileChange={handleAvatarFileChange}
              handleLanguageChange={handleLanguageChange}
              setShowUpgradeModal={setShowUpgradeModal}
              handleSignOut={handleLogOut}
              triggerManualTour={() => setIsTourActive(true)}
            />
            <TourGuide
              isActive={isTourActive}
              onClose={() => {
                setIsTourActive(false);
                if (user) {
                  localStorage.setItem(`arcene_tour_completed_${user.email}`, "true");
                }
              }}
              theme={theme}
              emulatorView={emulatorView}
              setEmulatorView={setEmulatorView}
              userName={user?.name || "Operator"}
            />
          </ErrorBoundary>
        )}

        {/* DEACTIVATED LEGACY SYSTEM */}
        {false && (
          <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left sidebar: Workspace controllers & Account state */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* Account card & status */}
                <div className={`p-5 rounded-2xl border space-y-4 ${
                  theme === "dark" ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
                }`}>
                  <div className="flex items-center justify-between border-b pb-3 border-slate-705">
                    <h3 className="text-sm font-bold uppercase tracking-wider font-mono">Subscriber Portal</h3>
                    <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-[10px] font-mono rounded border border-emerald-500/10">ACTIVE SESS</span>
                  </div>

                  {user ? (
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        {user.avatar ? (
                          <img src={user.avatar} className="w-10 h-10 rounded-full object-cover border border-purple-500/20" alt="Avatar" referrerPolicy="no-referrer" />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-600 flex items-center justify-center font-bold text-white text-sm">
                            {user.name ? user.name[0].toUpperCase() : "U"}
                          </div>
                        )}
                        <div>
                          <p className="text-xs font-bold text-white leading-none">{user.name}</p>
                          <p className="text-[10px] text-slate-400 font-mono mt-1">{user.email}</p>
                        </div>
                      </div>

                      <div className={`p-3 rounded-xl border space-y-2 text-xs font-mono h-24 overflow-y-auto ${
                        theme === "dark" ? "bg-slate-950 border-slate-800" : "bg-slate-100 border-slate-200"
                      }`}>
                        <div className="flex justify-between">
                          <span>Chat remaining:</span>
                          <span className="text-purple-400">{user.isPro ? "Unlimited (PRO)" : `${user.credits.chat} / 3`}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Studio Media:</span>
                          <span className="text-purple-400">{user.isPro ? "Unlimited (PRO)" : `${user.credits.image} / 3`}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Workflow runs:</span>
                          <span className="text-purple-400">{user.isPro ? "Unlimited (PRO)" : `${user.credits.business} / 3`}</span>
                        </div>
                      </div>

                      {!user.isPro && (
                        <button
                          onClick={handleTriggerProDirect}
                          className="w-full py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold rounded-xl text-xs hover:opacity-90 transition flex items-center justify-center gap-1"
                        >
                          <Unlock className="w-3   h-3" /> Get Permanent PRO Access
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className="text-center py-6 space-y-4">
                      <Info className="w-8 h-8 mx-auto text-purple-400 animate-pulse" />
                      <p className="text-xs text-slate-400 max-w-xs mx-auto">
                        Please sign in or register to permanently save chat histories, design layouts, synthesized voices, and smart documents.
                      </p>
                      <button
                        onClick={() => triggerAuthModal("signup")}
                        className="px-6 py-2 bg-purple-600 text-white font-bold rounded-xl text-xs hover:bg-purple-500 transition shadow"
                      >
                        Create Account
                      </button>
                    </div>
                  )}
                </div>

                {/* Live Emulator Instruction Panel */}
                <div className={`p-5 rounded-2xl border space-y-3 ${
                  theme === "dark" ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
                }`}>
                  <h3 className="text-sm font-bold flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-purple-400" /> Interactive Emulator
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    This smartphone emulator mimics the official ARCENE AI apk. Explore the interactive categories directly. 
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    If you test the MoMo billing sequence, it triggers backend logs in real-time, synced instantly across the admin panel!
                  </p>
                </div>

                {/* Gateway diagnostic logs HUD */}
                <div className={`p-5 rounded-2xl border space-y-3 ${
                  theme === "dark" ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
                }`}>
                  <h3 className="text-xs font-bold uppercase tracking-wide font-mono text-slate-400">Dynamic Gateway Trace</h3>
                  <div className="bg-slate-950 rounded-xl p-3 border border-slate-850 font-mono text-[9px] space-y-1.5 h-36 overflow-y-auto text-slate-300">
                    <p className="text-teal-400">&gt; POOL: Connected to RDBMS (PostgreSQL)...</p>
                    <p>&gt; DEVICE CHECK: v2.4.0 verified successfully.</p>
                    {user && <p className="text-purple-400">&gt; SESSION: Synced user {user.name} secure token</p>}
                    {voiceWaveActive && <p className="text-yellow-400 animate-pulse">&gt; ML PROCESSSOR: Synthesis stream outputs</p>}
                    {isMediaCreating && <p className="text-pink-400 animate-pulse">&gt; STUDIO: visual layers compiled</p>}
                  </div>
                </div>

              </div>

              {/* Middle & Right columns: Professional Responsive Workspace Platform & Chat Sidebar */}
              <div className="lg:col-span-8 flex flex-col md:flex-row gap-6 items-stretch w-full">
                
                {/* Advanced Multi-Intelligence Workspace Terminal */}
                <div className="relative flex-1 w-full min-h-[780px] bg-slate-950 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col transition">
                  
                  {/* Widescreen Workspace Header chrome / title bar */}
                  <div className="bg-slate-900 px-5 py-3 px-8 border-b border-slate-800/80 flex items-center justify-between z-35 select-none text-[10px] font-mono text-slate-400">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500 block"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500 block"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 block"></span>
                      <span className="text-slate-500 ml-1 font-mono">arcene-workstation:~</span>
                    </div>
                    <div className="flex items-center gap-2 text-[9px]">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 block animate-pulse"></span>
                      <span className="text-emerald-400 font-bold uppercase tracking-wider">Gateway Secure Cluster</span>
                      <span className="text-slate-600">|</span>
                      <span>MTN Local Tunnel Active</span>
                    </div>
                  </div>

                  {/* Workspace Content Canvas */}
                  <div className="flex-1 pb-14 flex flex-col bg-[#0b0c16] relative overflow-hidden">
                    
                    {/* Header line of app screen */}
                    <div className="px-4 py-3 bg-slate-900 border-b border-purple-900/10 flex items-center justify-between relative z-10 shadow">
                      <div className="flex items-center gap-2">
                        {emulatorView !== "home" && (
                          <button
                            onClick={() => setEmulatorView("home")}
                            className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white text-xs font-mono"
                          >
                            &larr; Back
                          </button>
                        )}
                        <span className="font-extrabold text-[11px] tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-300">
                          {emulatorView === "home" && "ARCENE SUPER AGENT"}
                          {emulatorView === "chat" && "ARCENE ASSISTANT"}
                          {emulatorView === "studio" && "CREATIVE STUDIO"}
                          {emulatorView === "workflow" && "SMART PIPELINES"}
                          {emulatorView === "marketplace" && "AGENT STORE"}
                          {emulatorView === "documents" && "DOC OCR COMPILER"}
                          {emulatorView === "profile" && "MY ACCOUNT PORTAL"}
                        </span>
                      </div>

                      <div className="flex items-center gap-1 text-[9px] text-slate-400">
                        <span className="px-1.5 py-0.2 bg-slate-950 border border-slate-800 rounded font-mono">v2.4.0</span>
                      </div>
                    </div>

                    {/* Stage views */}
                    <div className="flex-1 overflow-y-auto p-3.5 space-y-4 relative z-10">
                      
                      {/* View A: Phone Home Dashboard */}
                      {emulatorView === "home" && (
                        <div className="space-y-4">
                          {/* Banner */}
                          <div className="p-4 bg-gradient-to-br from-purple-900/50 via-indigo-900/50 to-slate-900/90 rounded-2xl border border-purple-500/20 relative overflow-hidden">
                            <span className="text-[8px] uppercase font-mono tracking-wider font-extrabold text-purple-400 block mb-1">Infinity Intelligent Node</span>
                            <h4 className="text-sm font-bold text-white">Arcene Core AI &amp; Router</h4>
                            <p className="text-[10px] text-slate-300 mt-1">Select a category node below to trigger localized cloud compilation.</p>
                          </div>

                          {/* Horizontal quick languages indicator */}
                          <div className="grid grid-cols-2 gap-2 bg-slate-900 p-2 text-[10px] rounded-xl border border-slate-800">
                            <div>
                              <span className="text-[8px] uppercase font-mono text-slate-400 block">Current Language</span>
                              <span className="font-bold text-white uppercase">{language} preset</span>
                            </div>
                            <div className="text-right">
                              <span className="text-[8px] uppercase font-mono text-indigo-400 block hover:underline cursor-pointer" onClick={() => setEmulatorView("profile")}>Set Lang &rarr;</span>
                            </div>
                          </div>

                          {/* Grid lists */}
                          <div>
                            <span className="text-[8px] uppercase tracking-wider font-mono font-bold text-slate-400 block mb-2">Core Facilities</span>
                            <div className="grid grid-cols-2 gap-3">
                              
                              <button
                                onClick={() => setEmulatorView("chat")}
                                className="p-3 bg-slate-900 hover:bg-slate-850 rounded-xl border border-slate-800 text-left transition flex flex-col justify-between h-20 group text-xs text-white"
                              >
                                <span className="text-purple-400"><Cpu className="w-4 h-4" /></span>
                                <div className="leading-tight">
                                  <span className="font-bold block">{t("tab_chat")}</span>
                                  <span className="text-[8px] text-slate-400 block">6 Active Advisor Agents</span>
                                </div>
                              </button>

                              <button
                                onClick={() => {
                                  setEmulatorView("studio");
                                  setStudioType("image");
                                }}
                                className="p-3 bg-slate-900 hover:bg-slate-850 rounded-xl border border-slate-800 text-left transition flex flex-col justify-between h-20 group text-xs text-white"
                              >
                                <span className="text-purple-400"><ImageIcon className="w-4 h-4" /></span>
                                <div className="leading-tight">
                                  <span className="font-bold block">{t("tab_studio")}</span>
                                  <span className="text-[8px] text-slate-400 block">Render Images/Videos</span>
                                </div>
                              </button>

                              <button
                                onClick={() => setEmulatorView("workflow")}
                                className="p-3 bg-slate-900 hover:bg-slate-850 rounded-xl border border-slate-800 text-left transition flex flex-col justify-between h-20 group text-xs text-white"
                              >
                                <span className="text-purple-400"><Layers className="w-4 h-4" /></span>
                                <div className="leading-tight">
                                  <span className="font-bold block">{t("tab_workflow")}</span>
                                  <span className="text-[8px] text-slate-400 block">Auto task pipeline</span>
                                </div>
                              </button>

                              <button
                                onClick={() => setEmulatorView("documents")}
                                className="p-3 bg-slate-900 hover:bg-slate-850 rounded-xl border border-slate-800 text-left transition flex flex-col justify-between h-20 group text-xs text-white"
                              >
                                <span className="text-purple-400"><FileText className="w-4 h-4" /></span>
                                <div className="leading-tight">
                                  <span className="font-bold block">{t("tab_documents")}</span>
                                  <span className="text-[8px] text-slate-400 block">Smart scanned summary</span>
                                </div>
                              </button>

                            </div>
                          </div>

                          {/* Quick shortcuts */}
                          <div className="grid grid-cols-2 gap-2 text-center text-[10px]">
                            <button
                              onClick={() => setEmulatorView("marketplace")}
                              className="p-2.5 bg-slate-900 border border-slate-800 hover:bg-slate-850 text-slate-300 rounded-lg flex items-center justify-center gap-1 font-bold"
                            >
                              <Search className="w-3" /> {t("tab_marketplace")}
                            </button>
                            <button
                              onClick={() => setEmulatorView("profile")}
                              className="p-2.5 bg-slate-900 border border-slate-800 hover:bg-slate-850 text-slate-300 rounded-lg flex items-center justify-center gap-1 font-bold"
                            >
                              <User className="w-3" /> {t("tab_profile")}
                            </button>
                          </div>

                          {/* Prompt cards slider */}
                          <div className="space-y-2">
                            <span className="text-[8px] uppercase tracking-wider font-mono font-bold text-slate-400 block">Prompts Suggestion Box</span>
                            <div className="space-y-1.5 h-36 overflow-y-auto pr-0.5">
                              {PROMPTS.map((p, idx) => (
                                <div
                                  key={idx}
                                  onClick={() => {
                                    setEmulatorView("chat");
                                    setChatInput(p.prompt);
                                  }}
                                  className="p-2 bg-slate-950 border border-slate-850 hover:border-slate-805 rounded-lg text-left cursor-pointer transition text-[9px] text-slate-200"
                                >
                                  <div className="flex justify-between items-center text-[8px] font-semibold text-purple-400">
                                    <span>#{p.category}</span>
                                    <span className="px-1 bg-slate-900 text-[7px] text-slate-500 rounded font-mono">{p.difficulty}</span>
                                  </div>
                                  <p className="font-extrabold text-slate-300">{p.title}</p>
                                  <p className="italic text-slate-400 truncate mt-0.5">"{p.prompt}"</p>
                                </div>
                              ))}
                            </div>
                          </div>

                        </div>
                      )}

                      {/* View B: Chat thread view */}
                      {emulatorView === "chat" && (
                        <div className="space-y-3 flex flex-col h-full overflow-hidden text-xs">
                          {/* Selected Agent card */}
                          <div className="p-2 bg-slate-900 border border-slate-800 rounded-lg flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Cpu className="w-4 h-4 text-purple-400" />
                              <span className="font-bold text-white text-[10px] block truncate">{selectedAgent.name}</span>
                            </div>
                            <select
                              value={selectedAgent.id}
                              onChange={(e) => {
                                const match = AGENTS.find((a) => a.id === e.target.value);
                                if (match) {
                                  setSelectedAgent(match);
                                  createNewChatThread(match);
                                }
                              }}
                              className="bg-slate-950 text-[9px] text-slate-300 border border-slate-800 p-1.5 rounded focus:outline-none"
                            >
                              {AGENTS.map((a) => (
                                <option key={a.id} value={a.id}>{a.name}</option>
                              ))}
                            </select>
                          </div>

                          {/* Message logs area */}
                          <div className="flex-1 bg-slate-950 rounded-xl p-2.5 border border-slate-900 overflow-y-auto space-y-2 h-[260px] max-h-[280px] text-[10px] text-slate-200">
                            {chatMessages.map((msg, i) => (
                              <div key={i} className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}>
                                <div className={`p-2 rounded-lg max-w-[85%] leading-relaxed ${
                                  msg.sender === "user" ? "bg-purple-600 text-white" : "bg-slate-900 text-slate-300 border border-slate-800"
                                }`}>
                                  {msg.content}
                                </div>
                                <span className="text-[7px] text-slate-500 mt-0.5 tracking-wider uppercase font-mono px-1">
                                  {msg.sender === "user" ? "You" : selectedAgent.name} • {msg.time}
                                </span>
                              </div>
                            ))}
                            {isChatTyping && (
                              <p className="text-[8px] italic text-purple-400 flex items-center gap-1">
                                <Cpu className="w-3 h-3 animate-spin" /> Selecting optimal routes...
                              </p>
                            )}
                          </div>

                          {/* Input row */}
                          <div className="flex gap-1.5">
                            <input
                              type="text"
                              value={chatInput}
                              onChange={(e) => setChatInput(e.target.value)}
                              onKeyDown={(e) => { if (e.key === "Enter") handleSendMessage(); }}
                              placeholder="Ask anything..."
                              className="flex-1 bg-slate-905 border border-slate-800 px-2.5 py-1.5 rounded-lg text-xs font-mono text-white placeholder-slate-650"
                            />
                            <button onClick={handleSendMessage} className="p-2.5 bg-purple-600 text-white rounded-lg hover:bg-purple-505">
                              <Send className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      )}

                      {/* View C: Studio Creative preseter */}
                      {emulatorView === "studio" && (
                        <div className="space-y-3.5 text-xs text-white">
                          <div className="flex border-b border-slate-800">
                            <button
                              onClick={() => setStudioType("image")}
                              className={`flex-1 text-center font-bold text-[10px] pb-1.5 ${
                                studioType === "image" ? "border-b border-purple-500 text-purple-300" : "text-slate-400"
                              }`}
                            >
                              Image Creator
                            </button>
                            <button
                              onClick={() => setStudioType("video")}
                              className={`flex-1 text-center font-bold text-[10px] pb-1.5 ${
                                studioType === "video" ? "border-b border-purple-500 text-purple-300" : "text-slate-400"
                              }`}
                            >
                              Video Chainer
                            </button>
                          </div>

                          <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-2">
                            <span className="text-[8px] uppercase tracking-wider font-mono text-purple-300 block">Prompt Specifications</span>
                            <textarea
                              value={promptInput}
                              onChange={(e) => setPromptInput(e.target.value)}
                              placeholder={
                                studioType === "image"
                                  ? "Epic 3D render of futuristic ARCENE neural interface..."
                                  : "Drone view sweeping through futuristic tech laboratories..."
                              }
                              className="w-full text-[10px] bg-slate-950 border border-slate-850 rounded p-2 text-white h-14 focus:outline-none"
                            />

                            {studioType === "image" && (
                              <div className="grid grid-cols-2 gap-1.5 text-[8px]">
                                {["Cinematic 3D", "Anime Preset", "Product Photo"].map((st) => (
                                  <button
                                    key={st}
                                    onClick={() => setImageStyle(st)}
                                    className={`p-1.5 rounded border text-left truncate ${
                                      imageStyle === st ? "bg-purple-900 border-purple-500 text-white" : "bg-slate-950 border-slate-800 text-slate-400"
                                    }`}
                                  >
                                    {st}
                                  </button>
                                ))}
                              </div>
                            )}

                            <button
                              onClick={handleGenerateMedia}
                              disabled={isMediaCreating}
                              className="w-full py-2 bg-purple-600 text-white font-bold rounded text-[10px] transition hover:bg-purple-500 disabled:opacity-50"
                            >
                              {isMediaCreating ? "Creating..." : "Launch Generative Engine"}
                            </button>
                          </div>

                          {/* Gallery list */}
                          <div className="space-y-1.5">
                            <span className="text-[8px] uppercase tracking-wider font-mono text-slate-400 block">Gallery ({generatedMedia.length})</span>
                            <div className="grid grid-cols-2 gap-2 h-36 overflow-y-auto">
                              {generatedMedia.map((m) => (
                                <div key={m.id} className="bg-slate-900 border border-slate-800 rounded p-1.5 flex flex-col justify-between">
                                  <div className="aspect-square bg-slate-950 rounded relative overflow-hidden flex items-center justify-center">
                                    {m.status === "creating" ? (
                                      <RefreshCw className="w-5 h-5 text-purple-400 animate-spin" />
                                    ) : (
                                      <img src={m.url} alt="art" className="w-full h-full object-cover" />
                                    )}
                                  </div>
                                  <p className="text-[8px] font-mono truncate mt-1 text-slate-300">"{m.prompt}"</p>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Voice synthesized generator */}
                          <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1.5">
                            <span className="text-[8px] uppercase tracking-wider font-mono text-indigo-400 block">Synthetic Web TTS</span>
                            <div className="flex gap-1.5">
                              <input
                                type="text"
                                value={voiceText}
                                onChange={(e) => setVoiceText(e.target.value)}
                                className="flex-1 bg-slate-950 text-[10px] rounded px-2.5 py-1"
                              />
                              <button onClick={triggerVoiceSynthesis} className="px-3 py-1 bg-indigo-600 rounded text-[9px] font-bold">
                                Synthesize
                              </button>
                            </div>

                            {voiceWaveActive && (
                              <div className="flex gap-1 items-center justify-center h-4 py-1">
                                {[...Array(8)].map((_, i) => (
                                  <div key={i} className="w-1 bg-indigo-400 h-full animate-pulse" />
                                ))}
                              </div>
                            )}

                            {voiceLogs.length > 0 && (
                              <p className="text-[7px] font-mono text-indigo-300 truncate font-semibold">Log: {voiceLogs[0]}</p>
                            )}
                          </div>

                        </div>
                      )}

                      {/* View D: Web Workflow Visual Nodes */}
                      {emulatorView === "workflow" && (
                        <div className="space-y-3.5 text-xs text-white">
                          <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-1">
                            <h4 className="text-[10px] font-bold text-white flex items-center gap-1">
                              <Layers className="w-3.5 h-3.5 text-purple-400" /> Auto Chainer Workflow Nodes
                            </h4>
                            <p className="text-[8px] text-slate-400">Pipes strings across multiple sequential agents seamlessly.</p>
                          </div>

                          <div className="space-y-1">
                            <span className="text-[8px] font-mono font-bold text-slate-400 block">Seed Input Material</span>
                            <textarea
                              value={workflowInput}
                              onChange={(e) => setWorkflowInput(e.target.value)}
                              className="w-full h-12 bg-slate-950 border border-slate-850 rounded p-2 text-[9px] font-mono text-slate-300 focus:outline-none"
                            />
                          </div>

                          {/* Visual sequence node list */}
                          <div className="space-y-2 relative pl-3.5">
                            <div className="absolute left-1.5 top-2 bottom-2 w-px bg-slate-800" />
                            {workflowNodes.map((node, nIdx) => (
                              <div
                                key={node.id}
                                className={`p-2 rounded-lg border text-[9px] relative ${
                                  workflowActiveIndex === nIdx
                                    ? "bg-purple-950/40 border-purple-500 text-purple-300"
                                    : "bg-slate-900 border-slate-850 text-slate-300"
                                }`}
                              >
                                <span className="absolute -left-[17px] top-2.5 w-2.5 h-2.5 bg-slate-800 rounded-full border border-slate-705 block" />
                                <div className="font-bold">{node.label}</div>
                                <p className="text-slate-400 text-[8px] truncate mt-0.5">Prompt: {node.prompt}</p>
                                {node.output && (
                                  <div className="mt-1 bg-slate-950 p-1.5 rounded text-[8px] text-emerald-400 font-mono italic leading-normal">
                                    Output: {node.output}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <button
                              onClick={handleRunWorkflow}
                              disabled={workflowProcessing}
                              className="py-2 bg-purple-600 rounded text-[10px] text-white font-bold hover:bg-purple-500 disabled:opacity-50"
                            >
                              {workflowProcessing ? "Processing nodes..." : "Trigger Sequence"}
                            </button>
                            <button
                              onClick={handleResetWorkflow}
                              className="py-2 bg-slate-800 rounded text-[10px] text-white font-bold hover:bg-slate-755"
                            >
                              Reset Outputs
                            </button>
                          </div>

                        </div>
                      )}

                      {/* View E: Smart Scanned Doc Scanner OCR */}
                      {emulatorView === "documents" && (
                        <div className="space-y-3.5 text-xs text-slate-200">
                          <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-1">
                            <h4 className="text-[10px] font-bold text-white flex items-center gap-1.5">
                              <FileText className="w-4 h-4 text-purple-400" /> OCR Summary Engine
                            </h4>
                            <p className="text-[8px] text-slate-400">Paste or drag text contents to outline executive takeaways.</p>
                          </div>

                          <div className="space-y-2 select-none">
                            <div className="border border-dashed border-slate-800 p-4 rounded-xl text-center bg-slate-950/40 cursor-pointer">
                              <FileText className="w-5 h-5 mx-auto text-purple-400 mb-1" />
                              <span className="font-bold text-[9px] block text-slate-320">{uploadedDocName}</span>
                              <span className="text-[7px] text-slate-500 font-mono block">Size: 12.8 KB</span>
                            </div>
                          </div>

                          <textarea
                            value={uploadedDocText}
                            onChange={(e) => setUploadedDocText(e.target.value)}
                            className="w-full text-[9px] bg-slate-950 p-2.5 rounded-lg border border-slate-850 h-24 focus:outline-none"
                          />

                          <div className="flex gap-2">
                            <button
                              onClick={handleSummarizeDoc}
                              disabled={isSummarizingDoc}
                              className="w-full py-2 bg-purple-600 rounded font-bold text-[10px] text-white disabled:opacity-50"
                            >
                              {isSummarizingDoc ? "Analyzing OCR layers..." : "Extract Insights summary"}
                            </button>
                          </div>

                          {docResultSummary && (
                            <div className="p-3 bg-slate-950 rounded-lg border border-slate-850 select-text">
                              <span className="text-[8px] font-mono text-purple-400 block mb-1">Takeaway report:</span>
                              <p className="text-[9px] font-mono leading-relaxed text-emerald-400">{docResultSummary}</p>
                            </div>
                          )}

                        </div>
                      )}

                      {/* View F: Account profile settings & languages list */}
                      {emulatorView === "profile" && (
                        <div className="space-y-3.5 text-xs text-white">
                          <div className="p-3.5 bg-slate-900 rounded-xl border border-slate-800 space-y-4">
                            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase block tracking-wider">Account Portal & Profile Settings</span>

                            {user ? (
                              <form onSubmit={handleUpdateProfile} className="space-y-3.5">
                                {/* Interactive Avatar Upload Circle & Drag & Drop Zone */}
                                <div className="flex flex-col items-center justify-center space-y-2 py-1">
                                  <div className="relative group cursor-pointer w-20 h-20 rounded-full bg-slate-950 border-2 border-dashed border-slate-800 flex items-center justify-center overflow-hidden transition hover:border-purple-500">
                                    {profileAvatar ? (
                                      <img
                                        src={profileAvatar}
                                        className="w-full h-full object-cover"
                                        alt="Current avatar preview"
                                        referrerPolicy="no-referrer"
                                      />
                                    ) : (
                                      <div className="text-xl font-bold font-mono text-purple-400">
                                        {profileName ? profileName.slice(0, 2).toUpperCase() : "AA"}
                                      </div>
                                    )}
                                    <label className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-[8px] transition font-semibold text-slate-200">
                                      <Camera className="w-5 h-5 text-purple-400 mb-0.5" />
                                      <span>Upload</span>
                                      <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleAvatarFileChange}
                                        className="hidden"
                                      />
                                    </label>
                                  </div>
                                  <span className="text-[7.5px] text-slate-400 font-mono text-center">Click or drag image file (&lt;2MB) to update photo</span>
                                </div>

                                {/* Base info validation statuses */}
                                {profileError && (
                                  <div className="p-2.5 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-lg text-[9px] font-mono">
                                    ⚠️ {profileError}
                                  </div>
                                )}
                                {profileSaveSuccess && (
                                  <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg text-[9px] font-mono">
                                    ✨ Profile and safety credentials updated successfully!
                                  </div>
                                )}

                                <div className="space-y-2.5">
                                  {/* Full name input */}
                                  <div>
                                    <label className="text-[8px] font-mono text-slate-400 uppercase tracking-wider block mb-1">Full Name</label>
                                    <input
                                      type="text"
                                      value={profileName}
                                      onChange={(e) => setProfileName(e.target.value)}
                                      className="w-full bg-slate-950 border border-slate-850 rounded px-2.5 py-2 text-[10px] font-sans tracking-wider focus:outline-none focus:border-purple-600/80 transition text-white"
                                      placeholder="Admin or User Name"
                                      required
                                    />
                                  </div>

                                  {/* Email (Protected info) */}
                                  <div>
                                    <label className="text-[8px] font-mono text-slate-400 uppercase tracking-wider block mb-1">Email Address (Secured Key)</label>
                                    <input
                                      type="email"
                                      value={user.email}
                                      disabled
                                      className="w-full bg-slate-950/60 border border-slate-850/40 text-slate-500 rounded px-2.5 py-2 text-[10px] font-mono focus:outline-none select-none"
                                    />
                                  </div>

                                  {/* Secret Code Password update */}
                                  <div>
                                    <label className="text-[8px] font-mono text-slate-400 uppercase tracking-wider block mb-1">New Passcode (Optional)</label>
                                    <input
                                      type="password"
                                      value={profilePassword}
                                      onChange={(e) => setProfilePassword(e.target.value)}
                                      className="w-full bg-slate-950 border border-slate-850 rounded px-2.5 py-2 text-[10px] font-mono tracking-wide focus:outline-none focus:border-purple-600/80 transition text-white"
                                      placeholder="Leave empty to maintain current key"
                                    />
                                  </div>

                                  {/* Multi-language setup */}
                                  <div className="space-y-1">
                                    <label className="text-[8px] font-mono text-slate-400 uppercase tracking-wider block">Workspace Language</label>
                                    <div className="grid grid-cols-2 gap-1.5">
                                      {LANGUAGES.map((lang) => (
                                        <button
                                          type="button"
                                          key={lang.code}
                                          onClick={() => handleLanguageChange(lang.code)}
                                          className={`p-1.5 rounded border text-left truncate flex items-center gap-1.5 text-[9px] ${
                                            language === lang.code ? "bg-purple-905 border-purple-500 text-white" : "bg-slate-955 border-slate-800 text-slate-400"
                                          }`}
                                        >
                                          <span>{lang.flag}</span>
                                          <span>{lang.name}</span>
                                        </button>
                                      ))}
                                    </div>
                                  </div>

                                  {/* Theme switcher */}
                                  <div className="space-y-1">
                                    <label className="text-[8px] font-mono text-slate-400 uppercase tracking-wider block">Visual Theme Mode</label>
                                    <div className="grid grid-cols-2 gap-2 text-[9px]">
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setTheme("dark");
                                          document.documentElement.classList.add("dark");
                                        }}
                                        className={`p-2 rounded border focus:outline-none ${
                                          theme === "dark" ? "bg-purple-900 border-purple-500" : "bg-slate-955 border-slate-800 text-slate-400"
                                        }`}
                                      >
                                        Dark mode
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setTheme("light");
                                          document.documentElement.classList.remove("dark");
                                        }}
                                        className={`p-2 rounded border focus:outline-none ${
                                          theme === "light" ? "bg-purple-900 border-purple-500 text-white" : "bg-slate-955 border-slate-800 text-slate-400"
                                        }`}
                                      >
                                        Light mode
                                      </button>
                                    </div>
                                  </div>

                                  {/* Save trigger button */}
                                  <button
                                    type="submit"
                                    disabled={isUpdatingProfile}
                                    className="w-full mt-3 py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl text-[10px] flex items-center justify-center gap-1.5 shadow-lg shadow-purple-600/20 transition active:scale-95 disabled:opacity-50"
                                  >
                                    {isUpdatingProfile ? (
                                      <>
                                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                                        <span>Syncing system databases...</span>
                                      </>
                                    ) : (
                                      <>
                                        <Upload className="w-3.5 h-3.5" />
                                        <span>Save Profile & Display Settings</span>
                                      </>
                                    )}
                                  </button>
                                </div>
                              </form>
                            ) : (
                              <div className="text-center p-4">
                                <p className="text-slate-400">Please authenticate to activate custom translation tables.</p>
                              </div>
                            )}

                          </div>
                        </div>
                      )}

                      {/* View G: Marketplace */}
                      {emulatorView === "marketplace" && (
                        <div className="space-y-3.5 text-xs text-white">
                          <input
                            type="text"
                            placeholder="Search specialized models..."
                            value={marketSearchQuery}
                            onChange={(e) => setMarketSearchQuery(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-850 rounded px-2.5 py-1.5 text-[10px] placeholder-slate-600"
                          />

                          <div className="space-y-2 h-[340px] overflow-y-auto pr-0.5">
                            {MARKETPLACE_AGENTS.filter((ag) =>
                              ag.name.toLowerCase().includes(marketSearchQuery.toLowerCase())
                            ).map((m) => (
                              <div key={m.id} className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-1">
                                <div className="flex justify-between items-center">
                                  <span className="font-bold text-[10px] block">{m.name}</span>
                                  <button
                                    onClick={() => handleInstallAgent(m.id)}
                                    className={`px-2 py-0.5 rounded text-[8px] font-mono font-bold ${
                                      installedMarketAgentIds.includes(m.id)
                                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/10"
                                        : "bg-purple-600 text-white"
                                    }`}
                                  >
                                    {installedMarketAgentIds.includes(m.id) ? "Installed" : "Install"}
                                  </button>
                                </div>
                                <p className="text-[8px] text-slate-400 leading-normal">{m.description}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                    </div>

                    {/* Quick navigation phone dock */}
                    <div className="absolute bottom-0 inset-x-0 h-13 bg-slate-900/95 border-t border-slate-800 flex items-center justify-around px-4 select-none z-20">
                      <button onClick={() => setEmulatorView("home")} className={`flex flex-col items-center gap-0.5 ${emulatorView === "home" ? "text-purple-400" : "text-slate-400"}`}>
                        <Sliders className="w-4 h-4" />
                        <span className="text-[8px] uppercase tracking-wider font-mono">Hub</span>
                      </button>
                      <button onClick={() => setEmulatorView("chat")} className={`flex flex-col items-center gap-0.5 ${emulatorView === "chat" ? "text-purple-400" : "text-slate-400"}`}>
                        <Cpu className="w-4 h-4" />
                        <span className="text-[8px] uppercase tracking-wider font-mono">{t("nav_home")}</span>
                      </button>
                      <button onClick={() => setEmulatorView("studio")} className={`flex flex-col items-center gap-0.5 ${emulatorView === "studio" ? "text-purple-400" : "text-slate-400"}`}>
                        <ImageIcon className="w-4 h-4" />
                        <span className="text-[8px] uppercase tracking-wider font-mono">Creative</span>
                      </button>
                      <button onClick={() => setEmulatorView("profile")} className={`flex flex-col items-center gap-0.5 ${emulatorView === "profile" ? "text-purple-400" : "text-slate-400"}`}>
                        <User className="w-4 h-4" />
                        <span className="text-[8px] uppercase tracking-wider font-mono">Config</span>
                      </button>
                    </div>

                  </div>

                </div>

                {/* Right Interactive Chat History Drawer (Full persistence) */}
                {user && (
                  <div className={`p-5 rounded-2xl border space-y-4 max-w-sm w-full transition-colors ${
                    theme === "dark" ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
                  }`}>
                    <div className="flex justify-between items-center border-b pb-3 border-slate-755">
                      <h3 className="text-xs uppercase font-mono tracking-wider font-bold">Chat Histories</h3>
                      <button
                        onClick={() => createNewChatThread(selectedAgent)}
                        className="p-1 rounded bg-purple-600 hover:bg-purple-500 text-white"
                        title="New Chat Session"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Search threads..."
                        value={chatSearchQuery}
                        onChange={(e) => setChatSearchQuery(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-850 text-xs px-2.5 py-1.5 rounded-lg placeholder-slate-600 font-mono text-white"
                      />
                    </div>

                    <div className="space-y-1.5 h-80 overflow-y-auto pr-0.5">
                      {filteredChats.length === 0 ? (
                        <p className="text-[10px] text-slate-500 font-semibold font-mono text-center p-6">No matching sessions found on server.</p>
                      ) : (
                        filteredChats.map((c) => (
                          <div
                            key={c.id}
                            className={`p-2 rounded-xl text-xs flex items-center justify-between border cursor-pointer transition-all ${
                              c.id === selectedChatId
                                ? "bg-purple-500/10 border-purple-500 text-purple-300"
                                : "bg-slate-950 border-slate-850 text-slate-400 hover:border-slate-800"
                            }`}
                          >
                            <div className="flex-1 min-w-0" onClick={() => {
                              setSelectedChatId(c.id);
                              setChatMessages(c.messages.length > 0 ? c.messages : [{ sender: "ai", content: AGENTS[0].welcomeMessage, time: "Just now" }]);
                              setEmulatorView("chat");
                            }}>
                              {isRenamingChatId === c.id ? (
                                <input
                                  type="text"
                                  value={renameInputValue}
                                  onChange={(e) => setRenameInputValue(e.target.value)}
                                  onBlur={() => handleRenameChat(c.id)}
                                  onKeyDown={(e) => { if (e.key === "Enter") handleRenameChat(c.id); }}
                                  className="w-full bg-slate-900 p-1 text-[11px] font-mono text-white select-text cursor-text border border-purple-500"
                                  autoFocus
                                />
                              ) : (
                                <>
                                  <span className="font-bold text-[11px] text-white block truncate">{c.title}</span>
                                  <span className="text-[8px] font-mono block text-slate-500 mt-0.5 uppercase tracking-wide">Updated {c.updatedAt ? c.updatedAt.split("T")[0] : ""}</span>
                                </>
                              )}
                            </div>

                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => handleExportChatToPDF(c.id)}
                                className="p-1 hover:bg-slate-800 rounded text-slate-500 hover:text-white"
                                title="Export chat thread"
                              >
                                <ArrowRight className="w-3.5 h-3.5 transform -rotate-45" />
                              </button>
                              <button
                                onClick={() => {
                                  setIsRenamingChatId(c.id);
                                  setRenameInputValue(c.title);
                                }}
                                className="p-1 hover:bg-slate-800 rounded text-slate-500 hover:text-white"
                                title="Rename Chat"
                              >
                                <Edit2 className="w-3 h-3" />
                              </button>
                              <button
                                onClick={() => handleDeleteChat(c.id)}
                                className="p-1 hover:bg-slate-800 rounded text-slate-500 hover:text-rose-500"
                                title="Delete Chat"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>

                    <div className="flex items-center justify-between text-[9px] font-mono text-slate-500 pt-2 border-t border-slate-850">
                      <span>Sync is complete</span>
                      <span>{chats.length} Cloud Session(s)</span>
                    </div>

                  </div>
                )}

              </div>

            </div>
          </div>
        )}

        {/* SPECIFICATIONS TAB */}
        {activeTab === "specs" && (
          <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              <div className="lg:col-span-4 space-y-5">
                <div className={`p-5 rounded-2xl border space-y-4 ${
                  theme === "dark" ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
                }`}>
                  <h3 className="text-sm font-bold uppercase tracking-wider font-mono">App APK installer Guide</h3>
                  <p className="text-xs text-slate-400">
                    To download and sideload the binary securely, click below. This file contains absolute compliance verification triggers.
                  </p>
                  <button
                    onClick={() => { window.location.href = "/api/download-apk"; }}
                    className="w-full py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1 shadow"
                  >
                    <Download className="w-4 h-4" /> Download Latest APK (v2.4.0)
                  </button>
                </div>

                <div className={`p-5 rounded-2xl border space-y-3 ${
                  theme === "dark" ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
                }`}>
                  <span className="text-[9px] uppercase tracking-wider font-mono text-purple-400 block font-bold">APK Release news</span>
                  <div className="space-y-2 text-xs text-slate-400 font-mono">
                    <p>🚀 Auto-updater triggers successfully on launching the APK.</p>
                    <p>🔒 Security integrity certificate confirmed &amp; validated.</p>
                    <p>💳 Live African carriers billing support completed seamlessly.</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8">
                <div className={`p-6 rounded-3xl border space-y-4 ${
                  theme === "dark" ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
                }`}>
                  <div className="flex border-b border-slate-805">
                    <button
                      onClick={() => setSpecSubTab("flutter")}
                      className={`flex-1 text-center font-bold text-xs pb-2 transition-all ${
                        specSubTab === "flutter" ? "border-b border-purple-500 text-purple-300" : "text-slate-400"
                      }`}
                    >
                      Flutter Native Client
                    </button>
                    <button
                      onClick={() => setSpecSubTab("node")}
                      className={`flex-1 text-center font-bold text-xs pb-2 transition-all ${
                        specSubTab === "node" ? "border-b border-purple-500 text-purple-300" : "text-slate-400"
                      }`}
                    >
                      Express API Gateway
                    </button>
                  </div>

                  <div className="bg-slate-950 p-4 rounded-2xl border border-slate-900 overflow-x-auto h-[480px]">
                    <pre className="text-[10px] font-mono text-purple-300 leading-normal text-left">
                      {specSubTab === "flutter" ? PRODUCTION_CODE.flutterMain : `// Express Gateway Code snippet\n// Complete dynamic routers synched:\n\n` + JSON.stringify(adminMetrics, null, 2)}
                    </pre>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ENTERPRISE ADMIN WORKSPACE TAB */}
        {activeTab === "admin" && (
          <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-6">
            
            {/* Admin Header info */}
            <div className={`p-6 rounded-3xl border flex flex-col md:flex-row justify-between items-start md:items-center gap-4 ${
              theme === "dark" ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
            }`}>
              <div>
                <h2 className="text-xl font-extrabold flex items-center gap-2">
                  <LineChart className="w-5 h-5 text-rose-500" /> enterprise super admin portal
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Authorized Administrator Dashboard (<code className="text-rose-400 font-mono">arceneirakoze@proton.me</code>)
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={clearAdminNotifications}
                  className="px-3 py-1.5 bg-slate-800 text-slate-300 rounded-lg hover:text-white hover:bg-slate-705 text-xs font-mono"
                >
                  Clear Notifications Ledger
                </button>
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className={`p-2 rounded-lg border transition ${
                    isMuted ? "border-red-500/20 text-red-400" : "border-slate-700 text-slate-300"
                  }`}
                  title={isMuted ? "Unmute vocal alerts" : "Mute payment voice alerts"}
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick dashboard metrics cards row */}
            {adminMetrics ? (
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                
                {/* Card 1 */}
                <div className={`p-4 rounded-2xl border text-left ${theme === "dark" ? "bg-slate-950/80 border-slate-850" : "bg-slate-100/30 border-slate-200"}`}>
                  <span className="text-[10px] uppercase font-mono text-slate-400 font-bold block">Total Users</span>
                  <span className="text-xl font-extrabold block text-white mt-1">{adminMetrics.users.total}</span>
                </div>

                {/* Card 2 */}
                <div className={`p-4 rounded-2xl border text-left ${theme === "dark" ? "bg-slate-950/80 border-slate-850" : "bg-slate-100/30 border-slate-200"}`}>
                  <span className="text-[10px] uppercase font-mono text-slate-400 font-bold block">Online Users</span>
                  <span className="text-xl font-extrabold block text-emerald-400 mt-1">● {adminMetrics.users.online}</span>
                </div>

                {/* Card 3 */}
                <div className={`p-4 rounded-2xl border text-left ${theme === "dark" ? "bg-slate-950/80 border-slate-850" : "bg-slate-100/30 border-slate-200"}`}>
                  <span className="text-[10px] uppercase font-mono text-slate-400 font-bold block">PRO Subscribers</span>
                  <span className="text-xl font-extrabold block text-purple-400 mt-1">{adminMetrics.users.pro}</span>
                </div>

                {/* Card 4 */}
                <div className={`p-4 rounded-2xl border text-left ${theme === "dark" ? "bg-slate-950/80 border-slate-850" : "bg-slate-100/30 border-slate-200"}`}>
                  <span className="text-[10px] uppercase font-mono text-slate-400 font-bold block">Free Users</span>
                  <span className="text-xl font-extrabold block text-slate-400 mt-1">{adminMetrics.users.free}</span>
                </div>

                {/* Card 5 */}
                <div className={`p-4 rounded-2xl border text-left ${theme === "dark" ? "bg-slate-950/80 border-slate-850" : "bg-slate-100/30 border-slate-200"}`}>
                  <span className="text-[10px] uppercase font-mono text-slate-400 font-bold block">RWF Revenue</span>
                  <span className="text-base font-extrabold block text-purple-400 mt-2">Frw {adminMetrics.revenue.totalRwf.toLocaleString()}</span>
                </div>

                {/* Card 6 */}
                <div className={`p-4 rounded-2xl border text-left ${theme === "dark" ? "bg-slate-950/80 border-slate-850" : "bg-slate-100/30 border-slate-200"}`}>
                  <span className="text-[10px] uppercase font-mono text-slate-400 font-bold block">USD Revenue</span>
                  <span className="text-base font-extrabold block text-purple-400 mt-2">${adminMetrics.revenue.totalUsd.toLocaleString()}</span>
                </div>

              </div>
            ) : (
              <p className="text-xs font-mono text-slate-450">Gathering statistics indices from backplane...</p>
            )}

            {/* Notifications card stack & ledger ledger */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Left Column: Live streaming notification feed SSE */}
              <div className="lg:col-span-4 space-y-4">
                <div className={`p-5 rounded-2xl border space-y-3.5 ${
                  theme === "dark" ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
                }`}>
                  <h3 className="text-xs uppercase tracking-wider font-mono text-indigo-400 font-bold flex items-center justify-between">
                    <span>Live SSE Alerts Stream</span>
                    <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping inline-block" />
                  </h3>

                  <div className="space-y-2 max-h-[380px] overflow-y-auto pr-0.5">
                    {adminNotifications.length === 0 ? (
                      <p className="text-[10px] text-slate-500 font-mono text-center p-6 bg-slate-950 rounded-xl">No trace anomalies on this interval.</p>
                    ) : (
                      adminNotifications.map((notif) => (
                        <div
                          key={notif.id}
                          className={`p-3 rounded-lg border flex items-start justify-between gap-2.5 animate-fade-in ${
                            notif.type === "payment"
                              ? "bg-purple-950/30 border-purple-500 text-purple-300"
                              : notif.type === "register"
                              ? "bg-blue-950/30 border-blue-500"
                              : "bg-slate-950 border-slate-850 text-slate-400"
                          }`}
                        >
                          <div className="space-y-1 flex-1 min-w-0">
                            <span className="text-[10px] font-bold block">{notif.title}</span>
                            <span className="text-[8px] font-semibold text-slate-400 block leading-relaxed break-words">{notif.message}</span>
                            <span className="text-[7px] text-slate-550 block font-mono">Timestamp: {notif.createdAt}</span>
                          </div>
                          <button
                            onClick={() => deleteIndividualNotification(notif.id)}
                            className="p-1 hover:bg-slate-800 text-rose-500 hover:text-rose-400 rounded transition self-center"
                            title="Delete notification"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive transaction ledger table */}
              <div className="lg:col-span-8">
                <div className={`p-5 rounded-3xl border space-y-3.5 ${
                  theme === "dark" ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
                }`}>
                  <h3 className="text-sm font-bold uppercase tracking-wider font-mono">Real-time payment transactions logs</h3>

                  {adminMetrics ? (
                    <div className="overflow-x-auto rounded-xl border border-slate-805 bg-slate-950/40">
                      <table className="w-full text-left text-xs text-slate-300">
                        <thead className="bg-[#121626] text-slate-400 uppercase font-mono text-[9px] border-b border-slate-800">
                          <tr>
                            <th className="p-3.5">User Name</th>
                            <th className="p-3.5">User Email</th>
                            <th className="p-3.5">Payment Method</th>
                            <th className="p-3.5">Amount</th>
                            <th className="p-3.5">Date</th>
                            <th className="p-3.5">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-805">
                          {adminMetrics.latestTransactions.map((tx: any) => (
                            <tr key={tx.id} className="hover:bg-slate-900/40">
                              <td className="p-3.5 font-bold text-white">{tx.name}</td>
                              <td className="p-3.5 font-mono">{tx.email}</td>
                              <td className="p-3.5 text-purple-400 font-semibold">{tx.method}</td>
                              <td className="p-3.5 font-bold text-slate-100">{tx.amount}</td>
                              <td className="p-3.5 text-slate-400">{tx.timestamp}</td>
                              <td className="p-3.5">
                                <div className="flex flex-col sm:flex-row items-center gap-1.5">
                                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold font-mono uppercase ${
                                    tx.status === "completed"
                                      ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                                      : tx.status === "rejected"
                                      ? "bg-rose-550/10 text-rose-400 border border-rose-500/20"
                                      : "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 animate-pulse"
                                  }`}>
                                    {tx.status || "pending"}
                                  </span>
                                  {tx.status === "pending" && (
                                    <div className="flex items-center gap-1">
                                      <button
                                        onClick={() => handleUpdatePaymentStatus(tx.id, "completed", tx.email)}
                                        className="px-1.5 py-0.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-[8px] font-mono font-bold transition whitespace-nowrap"
                                        title="Approve payments"
                                      >
                                        Confirm
                                      </button>
                                      <button
                                        onClick={() => handleUpdatePaymentStatus(tx.id, "rejected", tx.email)}
                                        className="px-1.5 py-0.5 bg-rose-600 hover:bg-rose-500 text-white rounded text-[8px] font-mono font-bold transition whitespace-nowrap"
                                        title="Decline payments"
                                      >
                                        Reject
                                      </button>
                                    </div>
                                  )}
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p className="text-xs text-slate-500 font-mono">Generating transaction arrays...</p>
                  )}

                </div>
              </div>

            </div>

            {/* Registered Users Directory Deck */}
            <div className={`p-5 rounded-3xl border mt-6 space-y-4 ${
              theme === "dark" ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
            }`}>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider font-mono flex items-center gap-2">
                    <User className="w-4 h-4 text-purple-400" /> Registered Users Management Deck
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-1 font-mono">
                    Overview of user directories, active preferences, security credentials, and purge controls.
                  </p>
                </div>
                <div className="px-2.5 py-1 bg-slate-950/80 rounded-lg border border-slate-800 text-[10px] font-mono text-slate-400">
                  Total Managed Index: <span className="text-purple-400 font-bold">{registeredUsers.length}</span>
                </div>
              </div>

              {registeredUsers.length === 0 ? (
                <p className="text-xs text-slate-450 font-mono py-4 text-center">Loading registered databases...</p>
              ) : (
                <div className="overflow-x-auto rounded-xl border border-slate-850 bg-slate-950/40">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-[#121626] text-slate-400 uppercase font-mono text-[9px] border-b border-slate-850">
                      <tr>
                        <th className="p-3.5">User Details</th>
                        <th className="p-3.5">Email Address</th>
                        <th className="p-3.5">Access Rank</th>
                        <th className="p-3.5">Language</th>
                        <th className="p-3.5">Theme</th>
                        <th className="p-3.5">Created At</th>
                        <th className="p-3.5 text-right">Administrative Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850">
                      {registeredUsers.map((u: any) => (
                        <tr key={u.id} className="hover:bg-slate-900/40">
                          <td className="p-3.5 flex items-center gap-2.5">
                            {u.avatar ? (
                              <img src={u.avatar} className="w-7 h-7 rounded-full object-cover border border-purple-500/20" alt="Avatar" referrerPolicy="no-referrer" />
                            ) : (
                              <div className="w-7 h-7 rounded-full bg-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-300">
                                {u.name ? u.name[0].toUpperCase() : "?"}
                              </div>
                            )}
                            <span className="font-bold text-white">{u.name}</span>
                          </td>
                          <td className="p-3.5 font-mono text-[11px] text-slate-300">{u.email}</td>
                          <td className="p-3.5 text-slate-400">
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold font-mono ${
                              u.isPro 
                                ? "bg-purple-500/10 text-purple-400 border border-purple-500/20"
                                : "bg-slate-800/10 text-slate-400 border border-slate-700/20"
                            }`}>
                              {u.isPro ? "PRO" : "FREE"}
                            </span>
                          </td>
                          <td className="p-3.5 font-mono text-purple-400 uppercase text-[10px]">{u.language || "en"}</td>
                          <td className="p-3.5 font-mono text-slate-400 uppercase text-[10px]">{u.theme || "dark"}</td>
                          <td className="p-3.5 text-slate-400">{new Date(u.createdAt).toLocaleDateString()}</td>
                          <td className="p-3.5 text-right">
                            {/* Prohibit deleting the primary developer/admin account or the present logged-in admin email */}
                            {u.email === "arceneirakoze@proton.me" || u.email === user?.email ? (
                              <span className="text-[9px] font-mono text-slate-500">System Protected</span>
                            ) : (
                              <button
                                onClick={() => deleteIndividualUser(u.id)}
                                className="px-2 py-1 bg-red-950/40 hover:bg-red-900 text-rose-400 hover:text-white rounded border border-rose-500/20 text-[9px] font-mono transition inline-flex items-center gap-1.5 ml-auto"
                              >
                                <Trash2 className="w-3 h-3" />
                                <span>Purge User</span>
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

          </div>
        )}

        {/* -------------------- DEDICATED BOTTOM NAVIGATION BAR (FIXED & ALWAYS VISIBLE) -------------------- */}
        <div className={`fixed bottom-0 left-0 right-0 z-50 h-16 border-t backdrop-blur-lg flex items-center justify-around px-4 shadow-xl select-none transition-all duration-300 ${
          theme === "dark" ? "bg-[#0b0f19]/95 border-slate-800/80 text-white" : "bg-white/95 border-slate-200/80 text-slate-900"
        }`}>
          {[
            { code: "home" as const, name: "IntelliHub", icon: Sliders },
            { code: "chat" as const, name: "AI Chat", icon: Cpu },
            { code: "history" as const, name: "History", icon: Clock },
            { code: "studio" as const, name: "Studio", icon: ImageIcon },
            { code: "workflow" as const, name: "Pipelines", icon: Layers },
            { code: "documents" as const, name: "Docs OCR", icon: FileText },
            { code: "marketplace" as const, name: "AgentStore", icon: Search },
            { code: "profile" as const, name: "Account", icon: User }
          ].map((item) => {
            const isActive = activeTab === "emulator" && emulatorView === item.code;
            const IconComponent = item.icon;
            return (
              <button
                key={item.code}
                onClick={() => {
                  setActiveTab("emulator");
                  setEmulatorView(item.code);
                }}
                className="flex flex-col items-center justify-center gap-1 transition-all duration-200 relative group py-1 px-3 rounded-xl cursor-pointer"
                id={`nav-btn-${item.code}`}
              >
                <IconComponent className={`w-5 h-5 transition-transform duration-200 group-hover:scale-110 ${isActive ? "text-purple-500 dark:text-purple-400" : "text-slate-400 group-hover:text-slate-200"}`} />
                <span className={`text-[8px] font-bold font-mono tracking-wide hidden sm:block ${isActive ? "text-purple-500 dark:text-purple-400" : "text-slate-400 group-hover:text-slate-200"}`}>{item.name}</span>
                {isActive && (
                  <span className="absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-purple-600" />
                )}
              </button>
            );
          })}
        </div>

      </main>

      {/* -------------------- UPGRADE BILLING POPUP MODAL -------------------- */}
      {showUpgradeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in text-slate-100">
          <div className="relative bg-[#0d1321] border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-5">
            
            <button
              onClick={() => setShowUpgradeModal(false)}
              className="absolute top-4 right-4 p-1 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-col items-center text-center space-y-2">
              <div className="w-12 h-12 bg-purple-900/50 rounded-xl flex items-center justify-center text-purple-400 border border-purple-500/30">
                <CreditCard className="w-6 h-6 animate-pulse" />
              </div>
              <h3 className="text-lg font-extrabold tracking-tight">Arcene PREMIUM Gateway Activation</h3>
              <p className="text-xs text-slate-400 max-w-xs mt-1">Unlock non-metered inference engines and priority workflow visual routes.</p>
            </div>

            {billingStep === "input" ? (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono tracking-wider uppercase text-slate-400 block font-bold">Billing Channel Selector</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { code: "mtn" as const, name: "MTN MoMo", flag: "💳" },
                      { code: "airtel" as const, name: "Airtel Pay", flag: "💳" },
                      { code: "card" as const, name: "Visa Card", flag: "🌐" }
                    ].map((m) => (
                      <button
                        key={m.code}
                        onClick={() => {
                          setUpgradeMethod(m.code);
                          setMomoPin("");
                        }}
                        className={`p-2.5 rounded-xl border text-center transition flex flex-col items-center gap-1 ${
                          upgradeMethod === m.code
                            ? "bg-purple-950/50 border-purple-500 text-purple-300"
                            : "bg-slate-950 border-slate-850 text-slate-400"
                        }`}
                      >
                        <span className="text-sm">{m.flag}</span>
                        <span className="text-[10px] font-bold block">{m.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {upgradeMethod === "card" ? (
                  <div className="space-y-3">
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-mono uppercase text-slate-400 block">Credit Card Numbers</label>
                      <input
                        type="text"
                        value={creditCardNumber}
                        onChange={(e) => setCreditCardNumber(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 px-3 py-2 text-xs rounded-xl font-mono text-white"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-mono uppercase text-slate-400 block">Subscriber Telephone</label>
                      <input
                        type="text"
                        value={phoneForBilling}
                        onChange={(e) => setPhoneForBilling(e.target.value)}
                        placeholder="e.g. 0788123456"
                        className="w-full bg-slate-950 border border-slate-800 px-3 py-2 text-xs rounded-xl font-mono text-white"
                      />
                    </div>
                  </div>
                )}

                <p className="text-[9px] text-slate-500 text-center">RWF 5,000 / USD 4.00 will be verified via active push tokens.</p>

                <button
                  onClick={triggerPaymentInitiate}
                  disabled={isSubmittingPayment}
                  className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1 shadow-lg shadow-purple-600/20"
                >
                  {isSubmittingPayment ? "Generating billing payload..." : "Initiate Checkout Sequence"}
                </button>
              </div>
            ) : billingStep === "ussd_pending" ? (
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl text-center space-y-4 animate-fade-in text-xs">
                <p className="text-yellow-400 font-bold font-mono uppercase animate-pulse">USSD push terminal triggered</p>
                <div className="p-3.5 bg-slate-900 border border-slate-800 rounded-lg">
                  <span className="text-slate-400 block font-mono text-[10px]">Subscriber USSD matching:</span>
                  <span className="text-lg font-bold block text-white mt-1 select-all">{momoUssdCode}</span>
                </div>
                <div className="space-y-1.5 text-left">
                  <label className="text-[9px] font-mono uppercase text-slate-400 block font-bold">Submit Your Carrier MoMo pin to confirm checkout</label>
                  <input
                    type="password"
                    maxLength={4}
                    placeholder="••••"
                    value={momoPin}
                    onChange={(e) => setMomoPin(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 px-3 py-2 text-center text-sm rounded-xl font-mono text-white"
                  />
                </div>
                <button
                  onClick={handleVerifyUssdMoMoPin}
                  disabled={isSubmittingPayment || momoPin.length < 4}
                  className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl text-xs disabled:opacity-50"
                >
                  {isSubmittingPayment ? "Verifying Transaction..." : "Complete Checkout Validation"}
                </button>
              </div>
            ) : (
              <div className="text-center p-6 space-y-4 animate-fade-in bg-slate-950 rounded-2xl border border-emerald-500/10">
                <div className="w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-400 mx-auto">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-white text-base">Arcene PRO Activated Successfully</h4>
                  <p className="text-[10px] text-slate-400 leading-relaxed">Your premium subscriber licenses are permanently bound on this account session!</p>
                </div>
                <button
                  onClick={() => setShowUpgradeModal(false)}
                  className="w-full py-2 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-semibold text-white transition"
                >
                  Return to Dashboard
                </button>
              </div>
            )}

          </div>
        </div>
      )}

      {/* -------------------- AUTH REGISTRATION DIALOG MODAL -------------------- */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <AuthSystem
            initialMode={authModalMode}
            onAuthSuccess={handleAuthSuccess}
            onClose={() => setShowAuthModal(false)}
          />
        </div>
      )}

    </div>
  );
}
