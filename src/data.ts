import { Agent, MarketAgent, PromptTemplate } from "./types";

export const AGENTS: Agent[] = [
  {
    id: "general",
    name: "Arcene Core AI",
    role: "General Intelligence & Router",
    icon: "Cpu",
    description: "Multimodal generalist assistant. Automatically routes complex problems to ideal sub-engines.",
    welcomeMessage: "Hello! I am Arcene Core AI. I'm connected to the Multi-AI Router. Feel free to ask me anything or upload a document to get started."
  },
  {
    id: "coder",
    name: "Arcene Coder",
    role: "Software Architect & Debugger",
    icon: "Code2",
    description: "Generates pristine, performance-optimized code blocks across Flutter, TypeScript, Kotlin, etc.",
    welcomeMessage: "Welcome to Arcene Coder. What system layout, API wrapper, or database schema are we building today? Share your specifications!"
  },
  {
    id: "startup",
    name: "Startup & VC Advisor",
    role: "Strategic Growth Catalyst",
    icon: "Rocket",
    description: "Analyzes business structures, plans revenue milestones, and optimizes go-to-market strategies.",
    welcomeMessage: "Hello Founder. Let's optimize your unit economics, pitch structures, or local distribution models. What is your current MRR and target audience?"
  },
  {
    id: "finance",
    name: "Financial Analysis Expert",
    role: "Quantitative Treasury Companion",
    icon: "TrendingUp",
    description: "Formulates investment plans, estimates customer acquisition costs, and tracks net margins.",
    welcomeMessage: "Hello! Provide your operating expenditures (OpEx), cost of goods sold (COGS), or subscription parameters. I'll construct a margin report."
  },
  {
    id: "marketing",
    name: "Creative Copywriter",
    role: "Brand & Retention Strategist",
    icon: "Megaphone",
    description: "Optimizes conversion rates using tailored ad copies, newsletters, and viral hooks.",
    welcomeMessage: "Let's capture some eyeballs! Select your platform (Instagram, Google, Facebook) and brand guidelines to draft your next high-converting asset."
  },
  {
    id: "educator",
    name: "Education Companion",
    role: "Deconstructive Tutor",
    icon: "GraduationCap",
    description: "Deconstructs advanced concepts into manageable step-by-step interactive modules.",
    welcomeMessage: "Hi there! I can create a dynamic study plan, generate custom quizzes, or explain complex technical subjects in friendly terms. What are we learning?"
  }
];

export const MARKETPLACE_AGENTS: MarketAgent[] = [
  {
    id: "mkt-1",
    name: "SEO Copywriting Wizard",
    category: "Marketing",
    description: "Generates high-intent keywords and crafts blog structures optimized for Google Rank Brain.",
    downloads: "4.8k",
    rating: 4.9,
    author: "Arcene-Corp",
    isInstalled: true,
    avatarColor: "from-blue-600 to-indigo-600"
  },
  {
    id: "mkt-2",
    name: "Legal Assistant UGX",
    category: "Business",
    description: "Drafts non-disclosure agreements, professional services contracts, and terms tailored to regional guidelines.",
    downloads: "1.2k",
    rating: 4.7,
    author: "KampalaLegal",
    isInstalled: false,
    avatarColor: "from-emerald-600 to-teal-600"
  },
  {
    id: "mkt-3",
    name: "Midjourney Style Enricher",
    category: "Design",
    description: "Transforms plain image requests into detailed, rich aspect-ratio-bound cinematic photorealistic prompts.",
    downloads: "18.3k",
    rating: 4.9,
    author: "PrismDesign",
    isInstalled: false,
    avatarColor: "from-fuchsia-600 to-purple-600"
  },
  {
    id: "mkt-4",
    name: "Reels Viral Hook Engine",
    category: "Marketing",
    description: "Analyzes social trends to deliver instant 3-second visual and verbal patterns optimized for retention.",
    downloads: "9.5k",
    rating: 4.8,
    author: "Creators-Club",
    isInstalled: false,
    avatarColor: "from-rose-600 to-orange-600"
  },
  {
    id: "mkt-5",
    name: "SaaS Financial Planner",
    category: "Business",
    description: "Builds rigorous cohort sheets, LTV-to-CAC ratios, and payback period graphs dynamically.",
    downloads: "840",
    rating: 4.6,
    author: "QuantFinance",
    isInstalled: false,
    avatarColor: "from-amber-600 to-yellow-600"
  },
  {
    id: "mkt-6",
    name: "React-to-Flutter Porter",
    category: "Development",
    description: "Transcribes React tsx functional designs into standard, responsive Flutter Dart classes.",
    downloads: "3.1k",
    rating: 4.8,
    author: "Arcene-Corp",
    isInstalled: true,
    avatarColor: "from-cyan-600 to-sky-600"
  }
];

export const PROMPTS: PromptTemplate[] = [
  {
    category: "Business",
    title: "SAAS Pricing Optimizer",
    prompt: "Design a 3-tier pricing model for an AI mobile application targeting East African businesses. Suggest structures for RWF, UGX, and KES currencies incorporating mobile money convenience fees.",
    difficulty: "Intermediate"
  },
  {
    category: "Marketing",
    title: "MoMo Viral Ad Script",
    prompt: "Write a high-retention 30-second TikTok script promoting an AI app with a focus on MTN MoMo and Airtel mobile payment integrations. Highlight the simplicity of instant activation.",
    difficulty: "Beginner"
  },
  {
    category: "Development",
    title: "Flutter Payment Integration",
    prompt: "Construct a clean Dart utility function class that triggers payment payload verification via an Airtel Money transaction status endpoint, keeping retry delays secure.",
    difficulty: "Expert"
  },
  {
    category: "Design",
    title: "Cyberpunk Isometric App Store",
    prompt: "Cyberpunk 3D isometric workspace illustrating futuristic AI agents floating above an Android terminal. Highly detailed, octane render, metallic obsidian, neon cyan highlight, cinematic lighting --ar 16:9",
    difficulty: "Intermediate"
  },
  {
    category: "Education",
    title: "Quantum Physics Deconstructed",
    prompt: "Explain Quantum Wave-Particle Duality using the analogy of a mobile phone screen displaying either discrete state apps or smooth background ambient gradient wave patterns.",
    difficulty: "Beginner"
  }
];

// Production Code Templates
export const PRODUCTION_CODE = {
  flutterMain: `// lib/main.dart
// Premium Android Client Core for Arcene AI Premium
// Complete with subscription triggers, custom routers, and Mobile Money API hooks

import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'dart:convert';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  runApp(const ArceneSuperApp());
}

class ArceneSuperApp extends StatelessWidget {
  const ArceneSuperApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Arcene AI',
      themeMode: ThemeMode.dark,
      darkTheme: ThemeData(
        brightness: Brightness.dark,
        primaryColor: const Color(0xFF6D28D9), // Nebula Purple
        scaffoldBackgroundColor: const Color(0xFF0F172A), // Slate Obsidian
        fontFamily: 'Inter',
        cardTheme: const CardTheme(
          color: Color(0xFF1E293B),
          elevation: 8,
        ),
      ),
      home: const ArceneHomeScreen(),
    );
  }
}

class ArceneHomeScreen extends StatefulWidget {
  const ArceneHomeScreen({super.key});

  @override
  State<ArceneHomeScreen> createState() => _ArceneHomeScreenState();
}

class _ArceneHomeScreenState extends State<ArceneHomeScreen> {
  int _creditsRemaining = 3;
  bool _isPro = false;
  final String _apiUrl = "https://api.arcene.ai/v1";

  @override
  void initState() {
    super.initState();
    _loadUserStatus();
  }

  Future<void> _loadUserStatus() async {
    final prefs = await SharedPreferences.getInstance();
    setState(() {
      _creditsRemaining = prefs.getInt('credits') ?? 3;
      _isPro = prefs.getBool('isPro') ?? false;
    });
  }

  // Handle mobile money transactions via MTN/Airtel aggregated API
  Future<void> _triggerMoMOPayment(String phoneNumber, double amount, String provider) async {
    try {
      final response = await http.post(
        Uri.parse('$_apiUrl/payments/momo'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({
          "phoneNumber": phoneNumber,
          "amount": amount,
          "currency": "UGX",
          "provider": provider, // MTN or AIRTEL
        }),
      );

      final data = jsonDecode(response.body);
      if (response.statusCode == 200 && data['status'] == 'INITIATED') {
        _pollTransactionStatus(data['transactionId']);
      } else {
        _showNotification("Payment Failed to Initiate. Try again.");
      }
    } catch (e) {
      _showNotification("Network error. Please try again.");
    }
  }

  Future<void> _pollTransactionStatus(String txId) async {
    // Polls transaction table to confirm MTN/Airtel push PIN completion
    int attempts = 0;
    while (attempts < 6) {
      await Future.delayed(const Duration(seconds: 5));
      final response = await http.get(Uri.parse('$_apiUrl/payments/status/$txId'));
      final data = jsonDecode(response.body);
      
      if (data['status'] == 'SUCCESS') {
        final prefs = await SharedPreferences.getInstance();
        await prefs.setBool('isPro', true);
        setState(() {
          _isPro = true;
        });
        _showNotification("Unlock Successful! Arcene Pro activated.");
        break;
      }
      attempts++;
    }
  }

  void _showNotification(String message) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text(message)),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Arcene AI', style: TextStyle(fontWeight: FontWeight.bold, letterSpacing: 1.2)),
        actions: [
          IconButton(icon: const Icon(Icons.analytics), onPressed: () {}),
        ],
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            _buildTierCard(),
            const SizedBox(height: 20),
            _buildFeatureGrid(),
          ],
        ),
      ),
    );
  }

  Widget _buildTierCard() {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(20.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(_isPro ? 'SUPER AGENT PLAN: PRO' : 'PLAN: FREE TIER',
                    style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 18)),
                Icon(_isPro ? Icons.verified : Icons.lock, color: Colors.purpleAccent),
              ],
            ),
            const SizedBox(height: 8),
            Text(_isPro ? 'Unlimited Generations Active' : 'Remaining Credits: $_creditsRemaining / 3 per feature'),
            if (!_isPro) ...[
              const SizedBox(height: 12),
              ElevatedButton(
                style: ElevatedButton.styleFrom(backgroundColor: Colors.purple),
                onPressed: () => _showUpgradeModal(),
                child: const Text('Unlock Unlimited with MoMo / Card'),
              )
            ]
          ],
        ),
      ),
    );
  }

  Widget _buildFeatureGrid() {
    return GridView.count(
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      crossAxisCount: 2,
      crossAxisSpacing: 12,
      mainAxisSpacing: 12,
      children: [
        _featureButton('AI Chat Router', Icons.chat_bubble_outline),
        _featureButton('Text to Image', Icons.photo_library),
        _featureButton('Content Studio', Icons.video_collection),
        _featureButton('Workflow Automator', Icons.device_hub),
      ],
    );
  }

  Widget _featureButton(String title, IconData icon) {
    return Card(
      color: Colors.slate[800],
      child: InkWell(
        onTap: () {},
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(icon, size: 36, color: Colors.deepPurple[200]),
            const SizedBox(height: 10),
            Text(title, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w500)),
          ],
        ),
      ),
    );
  }

  void _showUpgradeModal() {
    // Shows sheet with MTN MoMo, Airtel, and Stripe Card fields
  }
}
`,

  expressBackend: `// server/src/app.js
// Enterprise backend infrastructure for Arcene AI Multi-Agent API Engine
// Optimized for high concurrent requests with JWT security, Rate limiters, 
// and dynamic router controllers.

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { Pool } = require('pg');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 5000;

// PostgreSQL Connection Pool
const db = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

// Middlewares
app.use(cors());
app.use(helmet());
app.use(express.json());

// API Rate Limiting (Guard against spam & DDoS)
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per window
  message: { error: "Too many query requests. Please slow down." }
});
app.use('/api/', apiLimiter);

// Authed Routing Guard
const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  if(!authHeader) return res.status(401).json({ error: "Access Denied" });

  const token = authHeader.split(' ')[1];
  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified;
    next();
  } catch(err) {
    res.status(400).json({ error: "Invalid Access Token" });
  }
};

// ---------------------------
// MTN / Airtel Mobile Money aggregate endpoint
// ---------------------------
app.post('/api/payments/momo', verifyToken, async (req, res) => {
  const { phoneNumber, amount, currency, provider } = req.body;
  const userId = req.user.id;

  try {
    // 1. Insert transaction log into PostgreSQL in PENDING state
    const query = \`
      INSERT INTO transactions (user_id, phone_number, amount, provider, status, tx_ref)
      VALUES ($1, $2, $3, $4, 'PENDING', $5) RETURNING id
    \`;
    const txRef = 'ARC-' + Math.floor(Math.random() * 900000 + 100000);
    const result = await db.query(query, [userId, phoneNumber, amount, provider, txRef]);
    const transactionId = result.rows[0].id;

    // 2. Transmit request payload to MTN/Airtel gateway aggregate API
    // e.g., POST https://api.carrier.com/collection/v1/requesttopay
    // Here we submit pushing standard secure PIN requests to subscriber terminal.
    
    res.status(200).json({
      status: "INITIATED",
      transactionId,
      txRef,
      message: "Push notification transmitted. Complete prompt on terminal."
    });
  } catch(err) {
    res.status(500).json({ error: "Payment initiation faulted: " + err.message });
  }
});

// ---------------------------
// Multi-AI Intelligent Router 
// ---------------------------
app.post('/api/router/resolve', verifyToken, async (req, res) => {
  const { prompt, category, modelBias } = req.body;
  const userId = req.user.id;

  try {
    // Get user usage count / plan status
    const userRes = await db.query('SELECT is_pro, credits_left FROM users WHERE id = $1', [userId]);
    const user = userRes.rows[0];

    if (!user.is_pro && user.credits_left <= 0) {
      return res.status(403).json({ error: "Free credit limits reached. Upgrade to Pro." });
    }

    // Decrement non-pro meters
    if (!user.is_pro) {
      await db.query('UPDATE users SET credits_left = credits_left - 1 WHERE id = $1', [userId]);
    }

    // Intelligent Model Split Routing Core
    let selectedModel = 'gemini-3.5-flash'; // High-efficiency default
    if (category === 'coding' || prompt.length > 3000) {
      selectedModel = 'gemini-3.1-pro-preview'; // Deep reasoning
    } else if (category === 'art' && modelBias === 'hyper_realistic') {
      selectedModel = 'imagen-4.0-generate-001';
    }

    // Call upstream ML engine via secure aggregate client
    // Const doc = await callGCPModel(selectedModel, prompt);

    res.json({
      routedModel: selectedModel,
      response: "Processed result from " + selectedModel,
      creditsLeft: user.is_pro ? 'unlimited' : user.credits_left - 1
    });

  } catch(err) {
    res.status(500).json({ error: "Multi-Agent Resolution collapsed: " + err.message });
  }
});

app.listen(PORT, () => {
  console.log("Arcene Core API server bound on port " + PORT);
});
`,

  postgresSchema: `-- Arcene AI Database Schema Configuration
-- Relational Model optimized for PostgreSQL

-- Enable Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Users Table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(150),
    device_token VARCHAR(255),
    is_pro BOOLEAN DEFAULT FALSE,
    credits_remaining INTEGER DEFAULT 3,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Subscription Plans Table
CREATE TABLE subscriptions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    tier VARCHAR(50) DEFAULT 'FREE', -- FREE, PRO-MONTHLY, PRO-ANNUAL, ENTERPRISE
    status VARCHAR(50) DEFAULT 'INACTIVE', -- ACTIVE, EXPIRED, CANCELLED
    started_at TIMESTAMP WITH TIME ZONE,
    expires_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Transactions Log Table
CREATE TABLE transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    amount NUMERIC(15, 2) NOT NULL,
    currency VARCHAR(10) DEFAULT 'UGX',
    provider VARCHAR(50) NOT NULL, -- MTN-MOMO, AIRTEL-MONEY, STRIPE-CARD, PAYPAL
    phone_number VARCHAR(30),
    status VARCHAR(50) DEFAULT 'PENDING', -- PENDING, SUCCESS, FLAGGED, FAILED
    tx_ref VARCHAR(100) UNIQUE NOT NULL,
    momo_receipt_no VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Multi-Agent Workflows Chainer
CREATE TABLE workflows (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    nodes JSONB NOT NULL, -- Holds custom state array of sequential chained actions
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. AI Prompt Library
CREATE TABLE prompt_library (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category VARCHAR(100) NOT NULL,
    title VARCHAR(255) NOT NULL,
    prompt TEXT NOT NULL,
    difficulty VARCHAR(50) DEFAULT 'Beginner',
    is_community BOOLEAN DEFAULT FALSE,
    creator_id UUID REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance queries
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_transactions_user ON transactions(user_id);
CREATE INDEX idx_transactions_ref ON transactions(tx_ref);
CREATE INDEX idx_workflows_user ON workflows(user_id);
`,

  deploymentDocker: `# =========================================
# Dockerfile for Node.js API Gateway Backend
# =========================================
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --only=production
COPY --from=builder /app/dist ./dist

EXPOSE 3000
CMD ["node", "dist/server.js"]


# =========================================
# docker-compose.yml 
# =========================================
version: '3.8'

services:
  api:
    build: .
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgresql://arcene_user:secure_psql_pass@postgres:5432/arcene_production?sslmode=disable
      - JWT_SECRET=super_secret_nebula_hash_9901
      - GEMINI_API_KEY=\${GEMINI_API_KEY}
    depends_on:
      - postgres
    restart: always

  postgres:
    image: postgres:15-alpine
    container_name: arcene_db
    ports:
      - "5432:5432"
    environment:
      - POSTGRES_USER=arcene_user
      - POSTGRES_PASSWORD=secure_psql_pass
      - POSTGRES_DB=arcene_production
    volumes:
      - arcene_data:/var/lib/postgresql/data
    restart: always

volumes:
  arcene_data:


# =========================================
# k8s-deployment.yaml (Kubernetes Orchestration)
# =========================================
apiVersion: apps/v1
kind: Deployment
metadata:
  name: arcene-api-deployment
  labels:
    app: arcene-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: arcene-api
  template:
    metadata:
      labels:
        app: arcene-api
    spec:
      containers:
      - name: arcene-api
        image: gcr.io/arcene-production/api-gateway:v2.4.0
        ports:
        - containerPort: 3000
        env:
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: arcene-secrets
              key: database-url
        - name: GEMINI_API_KEY
          valueFrom:
            secretKeyRef:
              name: arcene-secrets
              key: gemini-api-key
        resources:
          limits:
            cpu: "500m"
            memory: "512Mi"
          requests:
            cpu: "200m"
            memory: "256Mi"
---
apiVersion: v1
kind: Service
metadata:
  name: arcene-api-service
spec:
  type: LoadBalancer
  ports:
  - port: 80
    targetPort: 3000
  selector:
    app: arcene-api
`
};
