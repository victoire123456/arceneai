export interface UserProfile {
  name: string;
  email: string;
  isPro: boolean;
  language?: string;
  theme?: string;
  avatar?: string | null;
  momoNumber?: string;
  paymentMethod?: "mtn" | "airtel" | "card";
  credits: {
    chat: number;
    image: number;
    video: number;
    voice: number;
    editing: number;
    document: number;
    marketing: number;
    business: number;
    education: number;
  };
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  icon: string;
  description: string;
  welcomeMessage: string;
}

export interface MarketAgent {
  id: string;
  name: string;
  category: string;
  description: string;
  downloads: string;
  rating: number;
  author: string;
  isInstalled: boolean;
  avatarColor: string;
}

export interface PromptTemplate {
  category: string;
  title: string;
  prompt: string;
  difficulty: "Beginner" | "Intermediate" | "Expert";
}

export interface WorkflowNode {
  id: string;
  type: "translation" | "marketing" | "summarizer" | "voiceover" | "image";
  label: string;
  prompt: string;
  output?: string;
  isProcessing?: boolean;
}

export interface AppVersion {
  latestVersion: string;
  requiredUpdate: boolean;
  downloadUrl: string;
  releaseNotes: string[];
}

export interface ChatSession {
  id: string;
  title: string;
  agentId: string;
  messages: { sender: "user" | "ai"; content: string; time: string }[];
  pinned?: boolean;
  updatedAt: string;
}
