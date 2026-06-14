import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import fs from "fs";
import crypto from "crypto";
import { initPostgresDb, dbQueries } from "./src/db.ts";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "15mb" }));
app.use(express.urlencoded({ limit: "15mb", extended: true }));

// Initialize Google GenAI
let ai: GoogleGenAI | null = null;
const API_KEY = process.env.GEMINI_API_KEY;

if (API_KEY && API_KEY !== "MY_GEMINI_API_KEY") {
  try {
    ai = new GoogleGenAI({
      apiKey: API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
    console.log("Successfully initialized Gemini AI Client.");
  } catch (err) {
    console.error("Failed to initialize GoogleGenAI:", err);
  }
} else {
  console.log("GEMINI_API_KEY not set or placeholder. Operating in high-fidelity simulated mode.");
}

// ------------------------------------------------------------------
// SIMPLE ROBUST JSON FILE DATABASE
// ------------------------------------------------------------------
interface StoredUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  isPro: boolean;
  language: string;
  theme: string;
  createdAt: string;
}

interface StoredChat {
  id: string;
  userId: string;
  title: string;
  agentId: string;
  messages: { sender: "user" | "ai"; content: string; time: string }[];
  updatedAt: string;
}

interface StoredMedia {
  id: string;
  userId: string;
  type: "image" | "video";
  prompt: string;
  style?: string;
  url: string;
  status: "ready" | "creating";
  createdAt: string;
}

interface StoredVoice {
  id: string;
  userId: string;
  text: string;
  voiceType: string;
  logs: string[];
  audioUrl?: string;
  createdAt: string;
}

interface StoredDoc {
  id: string;
  userId: string;
  name: string;
  content: string;
  summary: string;
  createdAt: string;
}

interface StoredNotification {
  id: string;
  type: "register" | "subscription" | "payment" | "ticket" | "alert";
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  metadata?: any;
}

interface StoredTransaction {
  id: string;
  name: string;
  email: string;
  method: string;
  amount: string;
  status: "completed" | "pending" | "failed";
  timestamp: string;
}

const DB_PATH = path.join(process.cwd(), "db_store.json");

function initDatabase() {
  if (!fs.existsSync(DB_PATH)) {
    const defaultDb = {
      users: [
        {
          id: "usr-admin",
          name: "Arcene Admin",
          email: "arceneirakoze@proton.me",
          passwordHash: crypto.createHash("sha256").update("my_mother").digest("hex"),
          isPro: true,
          language: "en",
          theme: "dark",
          createdAt: new Date().toISOString()
        }
      ],
      chats: [],
      media: [],
      voice: [],
      documents: [],
      notifications: [
        {
          id: "notif-1",
          type: "alert",
          title: "System Online",
          message: "Arcene AI Multi-Agent routing cluster completed setup successfully.",
          read: false,
          createdAt: new Date().toISOString()
        }
      ],
      transactions: [
        { id: "TX-9011", name: "Victoire N.", email: "victoirenikubwayo@gmail.com", method: "MTN MoMo", amount: "RWF 5,000", status: "completed", timestamp: "Just now" },
        { id: "TX-9010", name: "Gabriel O.", email: "gabriel@test.com", method: "Airtel Money", amount: "UGX 15,000", status: "completed", timestamp: "12m ago" },
        { id: "TX-9009", name: "Aisha M.", email: "aisha@domain.com", method: "Visa Card", amount: "$12.00", status: "completed", timestamp: "45m ago" }
      ]
    };
    fs.writeFileSync(DB_PATH, JSON.stringify(defaultDb, null, 2));
  }
}

initDatabase();
initPostgresDb();

function readDb(): any {
  try {
    const content = fs.readFileSync(DB_PATH, "utf-8");
    return JSON.parse(content);
  } catch (e) {
    console.error("Error reading database file, returning fresh template", e);
    return { users: [], chats: [], media: [], voice: [], documents: [], notifications: [], transactions: [] };
  }
}

function writeDb(data: any) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
  } catch (e) {
    console.error("Error writing database file", e);
  }
}

// ------------------------------------------------------------------
// SSE BROADCASST CHANNELS (Real-time live updates system)
// ------------------------------------------------------------------
let sseClients: any[] = [];

function broadcastToAdmins(event: string, data: any) {
  sseClients.forEach((client) => {
    client.write(`event: ${event}\n`);
    client.write(`data: ${JSON.stringify(data)}\n\n`);
  });
}

app.get("/api/admin/sse", (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  sseClients.push(res);
  console.log(`Admin SSE channel active. Total clients: ${sseClients.length}`);

  req.on("close", () => {
    sseClients = sseClients.filter((client) => client !== res);
    console.log(`Admin SSE channel disconnected. Active clients: ${sseClients.length}`);
  });
});

// ------------------------------------------------------------------
// AUTH SECURITY CONTROLLERS
// ------------------------------------------------------------------
const hashPassword = (pass: string) => crypto.createHash("sha256").update(pass).digest("hex");

app.post("/api/auth/register", async (req, res) => {
  const { email, password, name } = req.body;
  if (!email || !password || !name) {
    return res.status(400).json({ error: "Missing required registration parameters" });
  }

  const lowerEmail = email.toLowerCase().trim();
  try {
    const existing = await dbQueries.getUserByEmail(lowerEmail);
    if (existing) {
      return res.status(400).json({ error: "Account with this email already exists." });
    }

    const passwordHash = hashPassword(password);
    const userId = "usr-" + Math.floor(Math.random() * 1000000);
    const user = await dbQueries.createUser(userId, name, email, passwordHash);

    // System Broadcast
    const notifId = "notif-" + Math.floor(Math.random() * 100000);
    const title = "New User Registered";
    const message = `${user.name} created an account with ${user.email}`;
    
    await dbQueries.createNotification(notifId, "register", title, message, {
      userName: user.name,
      userEmail: user.email
    });

    const newNotif = {
      id: notifId,
      type: "register" as const,
      title,
      message,
      read: false,
      createdAt: new Date().toISOString()
    };

    broadcastToAdmins("register", { user, notification: newNotif });

    res.json({ success: true, user: { name: user.name, email: user.email, isPro: false, language: "en", theme: "dark", avatar: null } });
  } catch (err) {
    console.error("Auth register error:", err);
    res.status(500).json({ error: "Internal server error during registration." });
  }
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "Missing required credentials." });
  }

  try {
    const user = await dbQueries.getUserByEmail(email);
    if (!user || user.passwordHash !== hashPassword(password)) {
      return res.status(401).json({ error: "Invalid email address or passcode key." });
    }

    res.json({
      success: true,
      user: {
        name: user.name,
        email: user.email,
        isPro: user.isPro,
        language: user.language,
        theme: user.theme,
        avatar: user.avatar
      }
    });
  } catch (err) {
    console.error("Auth login error:", err);
    res.status(500).json({ error: "Internal server error during authentication." });
  }
});

app.post("/api/user/preferences", async (req, res) => {
  const { email, language, theme } = req.body;
  if (!email) return res.status(400).json({ error: "Missing email profile" });

  try {
    const user = await dbQueries.getUserByEmail(email);
    if (user) {
      await dbQueries.updateUserPreferences(email, language, theme);
      return res.json({ success: true });
    }
    res.status(404).json({ error: "User profile not found in sync store." });
  } catch (err) {
    console.error("Update preferences error:", err);
    res.status(500).json({ error: "Failed to update user preferences." });
  }
});

app.post("/api/user/update-profile", async (req, res) => {
  const { email, name, password, avatar } = req.body;
  if (!email || !name) {
    return res.status(400).json({ error: "Email and name are required." });
  }

  try {
    const user = await dbQueries.getUserByEmail(email);
    if (!user) {
      return res.status(404).json({ error: "User profile not found." });
    }

    let passwordHash: string | undefined = undefined;
    if (password && password.trim() !== "") {
      passwordHash = hashPassword(password);
    }

    await dbQueries.updateUserProfile(email, name, passwordHash, avatar);

    const updatedUser = await dbQueries.getUserByEmail(email);
    if (updatedUser) {
      res.json({
        success: true,
        user: {
          name: updatedUser.name,
          email: updatedUser.email,
          isPro: updatedUser.isPro,
          language: updatedUser.language,
          theme: updatedUser.theme,
          avatar: updatedUser.avatar
        }
      });
    } else {
      res.status(500).json({ error: "Failed to retrieve updated profile." });
    }
  } catch (err) {
    console.error("Update profile error:", err);
    res.status(500).json({ error: "Failed to update user profile information." });
  }
});

// ------------------------------------------------------------------
// CHAT PERSISTENT SESSIONS ENDPOINTS
// ------------------------------------------------------------------
app.get("/api/chats", async (req, res) => {
  const email = req.query.email as string;
  if (!email) return res.json({ chats: [] });

  try {
    const user = await dbQueries.getUserByEmail(email);
    if (!user) return res.json({ chats: [] });

    const userChats = await dbQueries.getUserChats(user.id);
    res.json({ chats: userChats });
  } catch (err) {
    console.error("Get chats error:", err);
    res.json({ chats: [] });
  }
});

app.post("/api/chats", async (req, res) => {
  const { email, agentId, title } = req.body;
  if (!email) return res.status(400).json({ error: "Email is required to persist sessions." });

  try {
    const user = await dbQueries.getUserByEmail(email);
    if (!user) return res.status(404).json({ error: "User session expired." });

    const newChatId = "chat-" + Math.floor(Math.random() * 1000000);
    const newChat = await dbQueries.createChat(
      newChatId,
      user.id,
      title || "New Conversations Cluster",
      agentId || "general"
    );
    res.json({ success: true, chat: newChat });
  } catch (err) {
    console.error("Create chat error:", err);
    res.status(500).json({ error: "Failed to allocate chat session." });
  }
});

app.put("/api/chats/:id", async (req, res) => {
  const { title } = req.body;
  const id = req.params.id;

  try {
    const updated = await dbQueries.updateChatTitle(id, title);
    if (updated) {
      return res.json({ success: true, chat: updated });
    }
    res.status(404).json({ error: "Conversations thread not found." });
  } catch (err) {
    console.error("Update chat title error:", err);
    res.status(500).json({ error: "Failed to update chat session title." });
  }
});

app.put("/api/chats/:id/pin", async (req, res) => {
  const { pinned } = req.body;
  const id = req.params.id;

  try {
    const updated = await dbQueries.updateChatPinned(id, !!pinned);
    if (updated) {
      return res.json({ success: true, chat: updated });
    }
    res.status(404).json({ error: "Conversations thread not found." });
  } catch (err) {
    console.error("Update chat pinned error:", err);
    res.status(500).json({ error: "Failed to update chat session pinned status." });
  }
});

app.delete("/api/chats/:id", async (req, res) => {
  const id = req.params.id;
  try {
    await dbQueries.deleteChat(id);
    res.json({ success: true });
  } catch (err) {
    console.error("Delete chat error:", err);
    res.status(500).json({ error: "Failed to decommission chat session." });
  }
});

app.post("/api/chats/:id/messages", async (req, res) => {
  const chatId = req.params.id;
  const { message, sender } = req.body;

  if (!message) return res.status(400).json({ error: "Missing message payload" });

  try {
    const success = await dbQueries.appendChatMessage(chatId, sender || "user", message);
    if (!success) return res.status(404).json({ error: "Chat thread expired." });
    res.json({ success: true });
  } catch (err) {
    console.error("Save message error:", err);
    res.status(500).json({ error: "Failed to persist chat message." });
  }
});

// Exports thread directly
app.get("/api/chats/:id/export", async (req, res) => {
  const id = req.params.id;
  try {
    const chat = await dbQueries.getChat(id);
    if (!chat) {
      return res.status(404).send("Chat thread index missing.");
    }

    let formatted = `===========================================
  ARCENE AI PREMIUM CHAT SESSIONS REPORT
===========================================
Created On: ${chat.updatedAt}
Agent Router Profile: ${chat.agentId.toUpperCase()}
Session ID: ${chat.id}
-------------------------------------------\n\n`;

    const messages = Array.isArray(chat.messages) ? chat.messages : [];
    messages.forEach((msg: any) => {
      formatted += `[${msg.sender.toUpperCase()}] (${msg.time || "Just now"}):\n${msg.content}\n\n`;
    });

    formatted += `\n===========================================
  End of Session Audit Stream
  Securely synchronized via Arcene Core Systems.
===========================================`;

    res.setHeader("Content-Disposition", `attachment; filename=arcene_chat_${chat.id}.txt`);
    res.setHeader("Content-Type", "text/plain");
    res.send(formatted);
  } catch (err) {
    console.error("Export chat error:", err);
    res.status(500).send("Failed to export chat report.");
  }
});

// ------------------------------------------------------------------
// CHAT & ASSISTANT PERSONAS
// ------------------------------------------------------------------
app.post("/api/chat", async (req, res) => {
  const { messages, agentId, promptOverride } = req.body;
  if (!messages && !promptOverride) {
    return res.status(400).json({ error: "Missing message query" });
  }

  const userMessage = promptOverride || (messages && messages[messages.length - 1]?.content);
  
  // Personas matching "Arcene AI" Mini Agents / Categories
  let systemInstruction = "You are Arcene AI, a premium, hyper-intelligent multi-agent assistant.";
  switch (agentId) {
    case "startup":
      systemInstruction += " You are the Startup & VC Advisor. Give sharp, actionable, strategic advice on growth, pitch decks, and metrics.";
      break;
    case "finance":
      systemInstruction += " You are the Financial Analysis Expert. Synthesize data, suggest budget optimization, and answer investment logic clearly.";
      break;
    case "coder":
      systemInstruction = "You are Arcene-Coder, a senior software architect. Provide direct, clean, industry-standard code blocks without excessive preambles.";
      break;
    case "marketing":
      systemInstruction += " You are an expert Copywriter and Brand Strategist. Write engaging, conversion-optimized slogans, ad hooks, and newsletters.";
      break;
    case "educator":
      systemInstruction += " You are the personal tutor designed for step-by-step academic explanations. Breakdown complex subjects into clear micro-modules.";
      break;
    case "translator":
      systemInstruction += " You are a world-class translation agent. Provide immaculate contextual translations and localized syntax adjustments.";
      break;
    default:
      systemInstruction += " Answer the user's queries directly, professionally, with elegant formatting and structured highlights.";
  }

  // Realtime System Broadcast
  broadcastToAdmins("alert", {
    type: "usage",
    title: "AI Chat Operation",
    message: `Running core inference on node: ${agentId || "general"}`
  });

  if (ai) {
    try {
      const chatResponse = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: userMessage,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });
      return res.json({ text: chatResponse.text, isSimulated: false });
    } catch (err: any) {
      console.error("Gemini API call failed:", err);
    }
  }

  // Fallback dynamic responses
  const lower = userMessage.toLowerCase();
  let simText = "";

  if (agentId === "coder" || lower.includes("code") || lower.includes("program")) {
    simText = `### Arcene Coder Solution
Here is a premium Flutter API implementation for communicating with the **Multi-AI Router** of Arcene AI:

\`\`\`dart
import 'package:http/http.dart' as http;
import 'dart:convert';

class ArceneRouter {
  final String apiBase = "https://api.arcene.ai/v1";
  
  Future<String> routeRequest(String prompt, String category) async {
    final response = await http.post(
      Uri.parse('$apiBase/router/resolve'),
      headers: {"Content-Type": "application/json"},
      body: jsonEncode({
        "prompt": prompt,
        "category": category,
        "optimizeFor": "cost_efficiency"
      }),
    );
    if (response.statusCode == 200) {
      return jsonDecode(response.body)['response'];
    }
    throw Exception('Failed to route through Arcene Router');
  }
}
\`\`\``;
  } else if (agentId === "startup" || lower.includes("business") || lower.includes("startup")) {
    simText = `### Arcene AI Business Advisor Blueprint
Here is a 3-stage strategic expansion checklist for Arcene AI's mobile launch in East Africa:

1. **Local Payment Rails Support**
   - MTN Mobile Money (MoMo) and Airtel Money APIs integrated through an aggregator like Rave or Flutterwave.
   - Micro-bundles of 10-50 generations for high conversion in emerging markets.

2. **Mini-Agent Marketplace Expansion**
   - Enable local developers to upload and monetize specialized agents.
   
3. **Optimized Multi-AI Router**
   - Route smaller queries through quick local pipelines and switch to advanced models only for complex documents.`;
  } else {
    simText = `### Arcene AI Premium Assistant Response

Thank you for exploring Arcene AI. Here is a curated breakdown for your query:

* **Dynamic Processing:** Arcene AI's **Multi-AI Router** automatically identifies the context of your query and maps it to the ideal engine.
* **Pro Scale:** Users on the Free tier receive 3 complimentary actions per feature, before prompting a Mobile Money / Card premium unlock modal.
* **Credential Setup:** Add your \`GEMINI_API_KEY\` inside the Secrets panel of AI Studio to unleash real un-metered live replies.`;
  }

  return res.json({ text: simText, isSimulated: true });
});

// ------------------------------------------------------------------
// STATIC MEDIA STORES
// ------------------------------------------------------------------
app.post("/api/media", async (req, res) => {
  const { email, type, prompt, style, url } = req.body;
  if (!email) return res.status(400).json({ error: "Missing email validation." });

  try {
    const user = await dbQueries.getUserByEmail(email);
    if (!user) return res.status(404).json({ error: "User session expired." });

    const medId = "med-" + Math.floor(Math.random() * 1000000);
    const item = await dbQueries.createMediaItem(
      medId,
      user.id,
      type || "image",
      prompt || "",
      style || "",
      url || ""
    );

    broadcastToAdmins("alert", {
      type: "media",
      title: "Media Asset Generated",
      message: `${user.name} created a new ${type} from prompt "${prompt.substring(0,30)}"`
    });

    res.json({ success: true, item });
  } catch (err) {
    console.error("Create media error:", err);
    res.status(500).json({ error: "Failed to generate media record." });
  }
});

app.get("/api/media", async (req, res) => {
  const email = req.query.email as string;
  if (!email) return res.json({ media: [] });

  try {
    const user = await dbQueries.getUserByEmail(email);
    if (!user) return res.json({ media: [] });

    const media = await dbQueries.getUserMedia(user.id);
    res.json({ media });
  } catch (err) {
    console.error("Get media error:", err);
    res.json({ media: [] });
  }
});

// ------------------------------------------------------------------
// DOCUMENT OCR & SUMMARIZER
// ------------------------------------------------------------------
app.post("/api/summarize-doc", async (req, res) => {
  const { docText, docName, length, email } = req.body;
  if (!docText) return res.status(400).json({ error: "Missing document content" });

  let wordCountOutput = length === "short" ? "100 words" : length === "medium" ? "250 words" : "500 words";
  let prompt = `Analyze and summarize the following document titled "${docName || "Uploaded Doc"}". Offer a clean key points summary of approximately ${wordCountOutput}:\n\n${docText}`;

  let summaryText = `### Arcene Smart Summarizer [Simulated]
**Document Analyzed:** ${docName || "arcene_briefing_note.pdf"} (${docText.length} characters)

**Executive Core Summary:**
This document introduces a disruptive multi-capabilities platform named **Arcene AI**, combining chat, workflow logic, media creators, branding tools, and billing hubs into a unified interface. It highlights an innovative **Multi-AI Router** that automatically directs processing queries to maximize accuracy.

**Key Actionable Pillars:**
* **Monetization Mechanics:** Incorporates dynamic credit meters limiting free users to 3 runs, paired with instantaneous MoMo and Airtel billing widgets.
* **Smart Flows:** Leverages node-based sequential chaining.`;

  if (ai) {
    try {
      const summary = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
      });
      summaryText = summary.text || summaryText;
    } catch (err) {
      console.error(err);
    }
  }

  // Save document state if email is passed
  if (email) {
    try {
      const user = await dbQueries.getUserByEmail(email);
      if (user) {
        const docId = "doc-" + Math.floor(Math.random() * 1000000);
        await dbQueries.createDocument(
          docId,
          user.id,
          docName || "Smart Scan Report",
          docText,
          summaryText
        );
      }
    } catch (err) {
      console.error("Create document summary log error:", err);
    }
  }

  return res.json({ summary: summaryText, isSimulated: !ai });
});

app.get("/api/documents", async (req, res) => {
  const email = req.query.email as string;
  if (!email) return res.json({ documents: [] });

  try {
    const user = await dbQueries.getUserByEmail(email);
    if (!user) return res.json({ documents: [] });

    const documents = await dbQueries.getUserDocuments(user.id);
    res.json({ documents });
  } catch (err) {
    console.error("Get documents error:", err);
    res.json({ documents: [] });
  }
});

// ------------------------------------------------------------------
// WORKFLOW PIEPLINE CHAINER
// ------------------------------------------------------------------
app.post("/api/workflow/run", async (req, res) => {
  const { steps, initialInput } = req.body;
  if (!steps || !Array.isArray(steps)) {
    return res.status(400).json({ error: "Invalid workflow format" });
  }

  const results: any[] = [];
  let currentInput = initialInput || "";

  for (let i = 0; i < steps.length; i++) {
    const step = steps[i];
    const systemPrompt = `You are a dynamic step in an AI workflow chain. This step type is "${step.type}". Your task is: "${step.prompt}". Respond to the current input context with the results of your task, outputting a clear text block.`;
    
    let stepOutput = "";
    if (ai) {
      try {
        const stepResponse = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: `Current Context / Input text to process:\n${currentInput}`,
          config: {
            systemInstruction: systemPrompt,
          }
        });
        stepOutput = stepResponse.text || `Step ${i+1} completed with empty output.`;
      } catch (err: any) {
        stepOutput = `[API Offline] Fallback solution for: "${step.prompt}". Optimized output derived from context.`;
      }
    } else {
      // Offline fallback chain simulator
      if (step.type === "translation") {
        stepOutput = `[PROCESSED - Translation to Spanish] Estimados usuarios, aquí está la solución optimizada basándonos en su entrada: "${currentInput.substring(0, 40)}"`;
      } else if (step.type === "marketing") {
        stepOutput = `[PROCESSED - Sales Hook Generation] 🚀 UNLEASH ACTION: Ready to transform simple concepts into cash? Arcene AI integrates MTN Mobile Money instantly. Click below to experience future automation!`;
      } else if (step.type === "summarizer") {
        stepOutput = `[PROCESSED - Synthesized Insights] • Primary Action: Activate subscriber profiles • Key metrics: +24% click-through-ratio • Growth: Immediate monetization via Airtel & MTN MoMo API.`;
      } else {
        stepOutput = `[PROCESSED - Custom Block] Answer matching task completed correctly.`;
      }
    }

    results.push({
      stepId: step.id,
      label: step.label,
      output: stepOutput
    });
    // Pipe current output to next step
    currentInput = stepOutput;
  }

  res.json({ results });
});

// ------------------------------------------------------------------
// MOCK APK DOWNLOAD API
// ------------------------------------------------------------------
app.get("/api/download-apk", (req, res) => {
  res.setHeader("Content-Disposition", "attachment; filename=arcene_ai_v2.4.0.apk");
  res.setHeader("Content-Type", "application/vnd.android.package-archive");
  
  const mockApkContent = `Arcene AI Premium Android APK File.
=========================================
Version: v2.4.0 (Enterprise Release)
Build Fingerprint: arcene-334399-signed-release
SHA-256: e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855

Thank you for downloading the official Arcene AI Android client!
To install this on your Android device:
1. Tap 'Download Anyway' on your browser warning.
2. Open Settings > Security on your device.
3. Enable 'Install from Unknown Sources'.
4. Navigate to your Downloads folder and tap 'arcene_ai_v2.4.0.apk' to install.

For auto-update support and Mobile Money token sync, sign in to your registered account inside the app.`;

  res.send(mockApkContent);
});

// ------------------------------------------------------------------
// PREMIUM PAYMENT SYSTEM (MTN, AIRTEL, CARD) & REAL-TIME EMITTERS
// ------------------------------------------------------------------
// PREMIUM PAYMENT SYSTEM (MTN, AIRTEL, CARD) & REAL-TIME EMITTERS
// ------------------------------------------------------------------
app.post("/api/payments/momo", async (req, res) => {
  const { email, amount, paymentMethod, phone } = req.body;
  if (!email || !amount) {
    return res.status(400).json({ error: "Missing payment billing specifications." });
  }

  const lowerEmail = email.toLowerCase().trim();
  try {
    const user = await dbQueries.getUserByEmail(lowerEmail);
    // User is NOT automatically upgraded to PRO immediately - they remain pending
    const cleanName = user ? user.name : "Subscribed Agent";
    const methodLabel = paymentMethod === "mtn" ? "MTN MoMo" : paymentMethod === "airtel" ? "Airtel Money" : "Visa Card";
    const amountLabel = paymentMethod === "card" ? `$${amount}` : `RWF ${Number(amount).toLocaleString()}`;
    const txId = "TX-" + Math.floor(Math.random() * 10000 + 9000);

    const newTx = await dbQueries.createTransaction(txId, cleanName, lowerEmail, methodLabel, amountLabel, "pending");

    // 1. Create database notification
    const notifId = "notif-pay-" + Math.floor(Math.random() * 100000);
    const notifTitle = "New Payment Awaiting Verification";
    const notifMessage = `${cleanName} initiated ${amountLabel} premium billing draft using ${methodLabel}. Verification key required.`;
    
    const metadataObj = {
      userName: cleanName,
      userEmail: lowerEmail,
      paymentMethod: methodLabel,
      amount: amountLabel,
      date: new Date().toLocaleDateString()
    };

    await dbQueries.createNotification(notifId, "payment", notifTitle, notifMessage, metadataObj);

    const paymentNotification = {
      id: notifId,
      type: "payment" as const,
      title: notifTitle,
      message: notifMessage,
      read: false,
      createdAt: new Date().toISOString(),
      metadata: metadataObj
    };

    // 2. Real-time broadcast notification event
    broadcastToAdmins("payment", {
      transaction: newTx,
      notification: paymentNotification
    });

    // 3. System Subscription event
    broadcastToAdmins("subscription", {
      email: lowerEmail,
      name: cleanName,
      amount: amountLabel
    });

    res.json({ success: true, transaction: newTx });
  } catch (err) {
    console.error("Momo Payment controller error:", err);
    res.status(500).json({ error: "Failed to dispatch momo payment webhook trigger." });
  }
});

// ------------------------------------------------------------------
// SERVER METRICS (ADMIN REVENUE ANALYTICS ENGINE)
// ------------------------------------------------------------------
app.get("/api/admin/metrics", async (req, res) => {
  const uptime = process.uptime();
  try {
    const stats = await dbQueries.getAdminStats();
    res.json({
      uptime: Math.floor(uptime),
      users: stats.users,
      revenue: stats.revenue,
      system: {
        cpuLoad: Math.floor(Math.random() * 18) + 8,
        memoryUsage: Math.floor(Math.random() * 10) + 42,
      },
      latestTransactions: stats.latestTransactions,
      notifications: stats.notifications
    });
  } catch (err) {
    console.error("Admin metrics error:", err);
    res.status(500).json({ error: "Failed to gather analytical metrics." });
  }
});

app.post("/api/admin/notifications/clear", async (req, res) => {
  try {
    await dbQueries.markAllNotificationsRead();
    res.json({ success: true });
  } catch (err) {
    console.error("Clear notifications error:", err);
    res.status(500).json({ error: "Failed to purge database alerts." });
  }
});

app.post("/api/admin/notifications/delete", async (req, res) => {
  const { id } = req.body;
  if (!id) return res.status(400).json({ error: "Notification ID is required." });
  try {
    await dbQueries.deleteNotification(id);
    res.json({ success: true, message: "Notification alert deleted." });
  } catch (err) {
    console.error("Delete notification error:", err);
    res.status(500).json({ error: "Failed todelete target notification alert." });
  }
});

app.get("/api/admin/users", async (req, res) => {
  try {
    const users = await dbQueries.getAllUsers();
    res.json({ success: true, users });
  } catch (err) {
    console.error("Fetch admin users list error:", err);
    res.status(500).json({ error: "Failed to retrieve registered users list." });
  }
});

app.post("/api/admin/users/delete", async (req, res) => {
  const { id } = req.body;
  if (!id) return res.status(400).json({ error: "User ID is required." });
  try {
    await dbQueries.deleteUser(id);
    res.json({ success: true, message: "User pruned successfully." });
  } catch (err) {
    console.error("Delete user error:", err);
    res.status(500).json({ error: "Could not prune registered user." });
  }
});

app.post("/api/admin/transactions/status", async (req, res) => {
  const { id, status, email } = req.body;
  if (!id || !status || !email) {
    return res.status(400).json({ error: "Missing required specifications (id, status, email)." });
  }
  try {
    await dbQueries.updateTransactionStatus(id, status);

    const isUpgrade = status === "completed";
    await dbQueries.updateUserProStatus(email, isUpgrade);

    // Create notifications for trace logs
    const notifId = "notif-tx-" + Math.floor(Math.random() * 100000);
    const notifTitle = isUpgrade ? "Manual Payment Confirmed" : "Manual Payment Rejected";
    const notifMessage = isUpgrade 
      ? `Transaction ${id} for ${email} was manually verified and user account has been upgraded to PRO.`
      : `Transaction ${id} for ${email} was rejected/declined. User is downgraded from PRO.`;

    await dbQueries.createNotification(notifId, "alert", notifTitle, notifMessage, { id, status, email });

    // Broadcast SSE alert
    broadcastToAdmins("alert", {
      notification: {
        id: notifId,
        type: isUpgrade ? "payment" : "alert",
        title: notifTitle,
        message: notifMessage,
        createdAt: new Date().toISOString()
      }
    });

    res.json({ success: true, message: `Completed manual review database synchronization.` });
  } catch (err) {
    console.error("Confirm/reject transaction error:", err);
    res.status(500).json({ error: "Failed to sign reviewer checklist." });
  }
});

// ------------------------------------------------------------------
// VITE OR STATIC MIDDLEWARE
// ------------------------------------------------------------------
if (process.env.NODE_ENV !== "production") {
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: "spa",
  });
  app.use(vite.middlewares);
} else {
  const distPath = path.join(process.cwd(), "dist");
  app.use(express.static(distPath));
  app.get("*", (req, res) => {
    res.sendFile(path.join(distPath, "index.html"));
  });
}

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Arcene AI Server running on http://localhost:${PORT}`);
});
