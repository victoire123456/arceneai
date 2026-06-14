import React, { createContext, useContext, useState, useEffect } from "react";

export type Language = "en" | "rw" | "fr" | "sw" | "zh" | "de" | "pt";

export interface TranslationDictionary {
  [key: string]: {
    [key in Language]: string;
  };
}

export const LANGUAGES: { code: Language; name: string; flag: string }[] = [
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "rw", name: "Kinyarwanda", flag: "🇷🇼" },
  { code: "fr", name: "Français", flag: "🇫🇷" },
  { code: "sw", name: "Kiswahili", flag: "🇹🇿" },
  { code: "zh", name: "中文", flag: "🇨🇳" },
  { code: "de", name: "Deutsch", flag: "🇩🇪" },
  { code: "pt", name: "Português", flag: "🇵🇹" },
];

export const translations: TranslationDictionary = {
  // Navigation
  nav_home: {
    en: "Home",
    rw: "Ahabanza",
    fr: "Accueil",
    sw: "Nyumbani",
    zh: "首页",
    de: "Startseite",
    pt: "Início",
  },
  nav_features: {
    en: "Features",
    rw: "Ibiranga",
    fr: "Fonctionnalités",
    sw: "Vipengele",
    zh: "核心功能",
    de: "Funktionen",
    pt: "Recursos",
  },
  nav_pricing: {
    en: "Pricing",
    rw: "Ibiciro",
    fr: "Tarification",
    sw: "Bei",
    zh: "价格方案",
    de: "Preise",
    pt: "Preços",
  },
  nav_get_agent: {
    en: "Get Agent",
    rw: "Yifashishe Agent",
    fr: "Télécharger",
    sw: "Pakua Agent",
    zh: "下载客户端 (APK)",
    de: "App Herunterladen",
    pt: "Baixar APK",
  },
  nav_join_me: {
    en: "Join Me",
    rw: "Komeza",
    fr: "S'inscrire",
    sw: "Jiunge Nasi",
    zh: "立即加入",
    de: "Registrieren",
    pt: "Cadastrar-se",
  },
  nav_sign_in: {
    en: "Sign In",
    rw: "Injira",
    fr: "Se Connecter",
    sw: "Ingia",
    zh: "登录",
    de: "Einloggen",
    pt: "Entrar",
  },
  nav_sign_out: {
    en: "Sign Out",
    rw: "Sohoka",
    fr: "Se Déconnecter",
    sw: "Ondoka",
    zh: "退出登录",
    de: "Abmelden",
    pt: "Sair",
  },

  // Auth Forms
  auth_title_join: {
    en: "Create Premium Account",
    rw: "Fungura Konti Yawe",
    fr: "Créer un Compte Premium",
    sw: "Unda Akaunti Mpya",
    zh: "创建高级账户",
    de: "Konto Erstellen",
    pt: "Criar Conta Premium",
  },
  auth_title_sign: {
    en: "Access Your Dashboard",
    rw: "Injira Kuri Dashboard Yawe",
    fr: "Accéder à Votre Tableau",
    sw: "Ingia kwenye Akaunti",
    zh: "访问您的控制板",
    de: "Anmelden im Dashboard",
    pt: "Acesse seu Painel",
  },
  auth_subtitle_join: {
    en: "Save all chat histories, images, videos, and custom voice models permanently.",
    rw: "Bika byose waganiriye, amafoto, amashusho n'amajwi ku buryo buhoraho.",
    fr: "Enregistrez définitivement vos historiques, images, vidéos et modèles vocaux.",
    sw: "Hifadhi gumzo, picha, video na sauti zako zote milele.",
    zh: "永久保存所有的聊天记录、生成的图像、视频和自定义声音模型。",
    de: "Speichern Sie alle Chatverläufe, Bilder, Videos und Stimmen dauerhaft.",
    pt: "Salve históricos de chat, imagens, vídeos e modelos de voz permanentemente.",
  },
  auth_forgot_pass: {
    en: "Forgot Password?",
    rw: "Wibagiwe ijambo ry'ibanga?",
    fr: "Mot de passe oublié ?",
    sw: "Umesahau Nywila?",
    zh: "忘记密码？",
    de: "Passwort vergessen?",
    pt: "Esqueceu a senha?",
  },
  auth_remember_me: {
    en: "Remember Me",
    rw: "Unyibuke",
    fr: "Se souvenir de moi",
    sw: "Nikumbuke",
    zh: "记住我",
    de: "Angemeldet bleiben",
    pt: "Lembrar de mim",
  },
  auth_no_account: {
    en: "Don't have an account?",
    rw: "Nta konti ufite?",
    fr: "Pas encore de compte ?",
    sw: "Huna akaunti?",
    zh: "还没有账户？",
    de: "Noch kein Konto?",
    pt: "Não tem uma conta?",
  },
  auth_have_account: {
    en: "Have an account already?",
    rw: "Ufite konti usanzwe?",
    fr: "Vous avez déjà un compte ?",
    sw: "Tayari una akaunti?",
    zh: "已经有账户了？",
    de: "Bereits registriert?",
    pt: "Já possui uma conta?",
  },
  auth_google: {
    en: "Continue with Google",
    rw: "Komeza na Google",
    fr: "Continuer avec Google",
    sw: "Endelea na Google",
    zh: "使用 Google 登录",
    de: "Mit Google fortfahren",
    pt: "Continuar com o Google",
  },
  auth_facebook: {
    en: "Continue with Facebook",
    rw: "Komeza na Facebook",
    fr: "Continuer avec Facebook",
    sw: "Endelea na Facebook",
    zh: "使用 Facebook 登录",
    de: "Mit Facebook fortfahren",
    pt: "Continuar com o Facebook",
  },
  auth_email_verification: {
    en: "Email Verification Sent!",
    rw: "Ibaruwa yo kwemeza yoherejwe!",
    fr: "E-mail de vérification envoyé !",
    sw: "Barua pepe ya uthibitishaji imetumwa!",
    zh: "验证邮件已发送！",
    de: "Verifizierungs-E-Mail gesendet!",
    pt: "E-mail de verificação enviado!",
  },
  auth_email_verification_desc: {
    en: "Please check your inbox to complete your enterprise registration.",
    rw: "Reba muri inbox yawe kugira ngo wemeze konti yawe.",
    fr: "Veuillez vérifier votre boîte de réception pour valider votre compte.",
    sw: "Mtafute kwenye kikasha chako ili kukamilisha usajili wako.",
    zh: "请检查您的收件箱以完成企业级注册注册过程。",
    de: "Bitte prüfen Sie Ihr Postfach, um Ihre Registrierung abzuschließen.",
    pt: "Verifique sua caixa de entrada para concluir seu registro corporativo.",
  },
  auth_reset_sent: {
    en: "Password reset link transmitted successfully.",
    rw: "Ihuza ryo guhindura ijambo ry'ibanga ryoherejwe.",
    fr: "Le lien de réinitialisation a été envoyé avec succès.",
    sw: "Kiungo cha kuweka upya nywila kimeshatumwa.",
    zh: "重置密码链接已成功发送。",
    de: "Link zum Zurücksetzen des Passworts erfolgreich gesendet.",
    pt: "Link de redefinição de senha enviado com sucesso.",
  },

  // Onboarding & App Landing
  landing_hero_tag: {
    en: "Android Multi-AI Super App Launch",
    rw: "Rutura y'Isoko rishya rya Android Multi-AI",
    fr: "Lancement de la Super-App Android Multi-IA",
    sw: "Uzinduzi wa Programu Kuu ya Android Multi-AI",
    zh: "Android 多智能体超级应用启动",
    de: "Lancement des Android Multi-KI Super-Apps",
    pt: "Lançamento do Super App Android Multi-IA",
  },
  landing_hero_title: {
    en: "Arcene AI: Sideload Your Next Intelligence",
    rw: "Arcene AI: Shyira mu Kigo Ubwenge buhoraho",
    fr: "Arcene IA: Téléchargez Votre Prochaine Intelligence",
    sw: "Arcene AI: Pakua Akili Mpya ya Kujifunza",
    zh: "Arcene AI：侧载您的下一代人工智能",
    de: "Arcene KI: Sideloaden Sie Ihre neue Intelligenz",
    pt: "Arcene AI: Faça o Sideload da sua Nova Inteligência",
  },
  landing_hero_subtitle: {
    en: "Unlock 10+ AI engines in a single, high-performance Android APK. Integrated securely with MTN MoMo, Airtel Money, and local secure billing pipelines.",
    rw: "Fungura moteri z'ubwenge bw'ubukorano 10+ mu ishusho imwe ya Android. Byuzuye MTN MoMo, Airtel Money, hamwe n'uburyo bwo kwishyura bwo mu karere.",
    fr: "Débloquez plus de 10 moteurs d'IA dans un seul APK Android performant. Intégré de manière sécurisée avec MTN MoMo, Airtel Money et les systèmes locaux.",
    sw: "Fungua injini 10+ za AI kwenye APK moja ya Android yenye kasi. Inaendeshwa salama na MTN MoMo, Airtel Money, na mifumo ya malipo ya ndani.",
    zh: "在一个高性能 Android APK 中解锁 10 多个 AI 引擎。安全集成 MTN MoMo、Airtel Money 以及本地安全支付管道。",
    de: "Schalten Sie über 10 KI-Engines in einer einzigen, performanten Android-APK frei. Sicher integriert mit MTN MoMo, Airtel Money und lokalen Abrechnungssystemen.",
    pt: "Desbloqueie mais de 10 engines de IA em um único APK Android de alto desempenho. Integrado com segurança ao MTN MoMo, Airtel Money e canais de cobrança locais.",
  },
  landing_get_agent_cta: {
    en: "GET AGENT (Download APK)",
    rw: "YIFASHISHE AGENT (Download APK)",
    fr: "OBTENIR L'AGENT (Télécharger l'APK)",
    sw: "PAKUA AGENT (Pakua APK)",
    zh: "获取智能体 (下载 APK)",
    de: "JETZT HERUNTERLADEN (APK)",
    pt: "OBTER AGENTE (Baixar APK)",
  },
  landing_launch_emulator: {
    en: "Launch Web Emulator",
    rw: "Ufungure Web Emulator",
    fr: "Lancer l'Émulateur",
    sw: "Fungua Emulator kwenye Wavuti",
    zh: "启动网页模拟器",
    de: "Web-Emulator Starten",
    pt: "Iniciar Emulador Web",
  },
  landing_guide_title: {
    en: "Android Installation & Sideloading Guide",
    rw: "Uburyo bwo gushyira no gufungura porogaramu ya Android",
    fr: "Guide d'Installation et de Sideloading Android",
    sw: "Mwongozo wa Kusakinisha na Kupakua kwa Android",
    zh: "Android 安装与侧载实用指南",
    de: "Android Installations- und Sideloading-Anleitung",
    pt: "Guia de Instalação e Sideloading Android",
  },
  landing_guide_desc: {
    en: "Because Arcene AI incorporates high-performance custom billing rails (Local MoMo / Airtel APIs directly), it bypasses Google Play constraints. Sideload confidently.",
    rw: "Kubera ko Arcene AI ikorana n'uburyo bwo kwishyura MTN MoMo na Airtel mu buryo butaziguye m'uburyo bwo kwirinda amategeko aremereye ya Google Play.",
    fr: "Parce qu'Arcene IA intègre des passerelles de facturation locales (MoMo / Airtel), elle contourne les contraintes de Google Play.",
    sw: "Kwa sababu Arcene AI inatumia njia za malipo ya haraka (MoMo na Airtel), inavuka vizingiti vya Google Play Store.",
    zh: "由于 Arcene AI 融合了高性能定制支付网络（直接整合本地 MoMo / Airtel API），它能够完美越过 Google Play 的规则约束。",
    de: "Da Arcene KI leistungsstarke Schnittstellen direkt mit lokalen Anbietern (MTN/Airtel) verbindet, umgehen wir die Google Play Store Limits.",
    pt: "Como o Arcene AI incorpora canais de pagamento personalizados (MoMo / Airtel APIs diretamente), ele contorna as restrições da Google Play.",
  },

  // Main Emulator Tabs
  tab_chat: {
    en: "Interactive Chat",
    rw: "Kuganira n'Ubwenge",
    fr: "Chat Collaboratif",
    sw: "Mazungumzo ya AI",
    zh: "交互聊天",
    de: "Interaktiver Chat",
    pt: "Chat Interativo",
  },
  tab_studio: {
    en: "Creative Studio",
    rw: "Icyumba cya Sinema",
    fr: "Studio de Création",
    sw: "Studio ya Uundaji",
    zh: "创意工作室",
    de: "Kreativstudio",
    pt: "Estúdio Criativo",
  },
  tab_workflow: {
    en: "Autolink Flows",
    rw: "Ihererekanyamakuru",
    fr: "Flux Automatiques",
    sw: "Mifumo ya Kazi",
    zh: "智能自动化工作流",
    de: "Workflow-Verkettung",
    pt: "Fluxo Automatizado",
  },
  tab_documents: {
    en: "Smart Docs/OCR",
    rw: "Inyandiko no Gusoma",
    fr: "Documents & OCR",
    sw: "Hati na OCR",
    zh: "智能文档/OCR",
    de: "Dokumente & OCR",
    pt: "Documentos Inteligentes/OCR",
  },
  tab_marketplace: {
    en: "Agent Store",
    rw: "Isoko rya Agent",
    fr: "Boutique d'Agents",
    sw: "Soko la Agent",
    zh: "智能体应用市场",
    de: "Agenten Marktplatz",
    pt: "Loja de Agentes",
  },
  tab_profile: {
    en: "My Account",
    rw: "Konti Yanjye",
    fr: "Mon Compte",
    sw: "Akaunti Yangu",
    zh: "个人账户设置",
    de: "Mein Konto",
    pt: "Minha Conta",
  },

  // Interactive Screen buttons
  btn_generate_image: {
    en: "Generate Art (Enrich)",
    rw: "Kora Ifoto canke Ishusho",
    fr: "Générer l'Art Visuel",
    sw: "Tengeneza Picha ya AI",
    zh: "生成艺术图像",
    de: "Bilder Generieren",
    pt: "Gerar Arte de IA",
  },
  btn_generate_voice: {
    en: "Synthesize Voice Model",
    rw: "Kora Ijwi ry'Ubwenge",
    fr: "Synthétiser la Voix",
    sw: "Tengeneza Sauti ya AI",
    zh: "合成人工智能声音",
    de: "Stimme Synthetisieren",
    pt: "Sintetizar Modelo de Voz",
  },
  btn_upgrade_pro: {
    en: "Upgrade to PRO (MoMo)",
    rw: "Gura Konti ya PRO",
    fr: "Passer à la Version PRO",
    sw: "Boresha kuwa PRO",
    zh: "升级至 PRO (MoMo 支付)",
    de: "PRO Version Freischalten",
    pt: "Atualizar para PRO",
  },
  btn_send: {
    en: "Send",
    rw: "Ohereza",
    fr: "Envoyer",
    sw: "Tuma",
    zh: "发送",
    de: "Senden",
    pt: "Enviar",
  },

  // Account Portal UI
  profile_subscription_tier: {
    en: "Subscription Plan",
    rw: "Gahunda y'Ibiciro",
    fr: "Niveau d'Abonnement",
    sw: "Mpango wa Uanachama",
    zh: "当前订阅套餐",
    de: "Abonnement-Stufe",
    pt: "Plano de Assinatura",
  },
  profile_unlimited: {
    en: "UNLIMITED PRO ACCESS",
    rw: "KUGANIRA NA BYOSE NTA MBAGO",
    fr: "ACCÈS PRO ILLIMITÉ",
    sw: "UPATIKANAJI WA PRO BILA KIKOMO",
    zh: "无限 PRO 尊享访问权限",
    de: "UNBEGRENZTER PRO ZUGANG",
    pt: "ACESSO PRO ILIMITADO",
  },
  profile_momo_billing: {
    en: "Mobile Money Terminal",
    rw: "Ishuri ryo Kwishyura",
    fr: "Paiement Mobile Local",
    sw: "Malipo ya Mobile Money",
    zh: "本地移动货币支付终端",
    de: "Mobile Money Zahlung",
    pt: "Terminal Mobile Money",
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load language from storage if present, or detect device navigator language
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("arcene_language") as Language;
    if (saved && ["en", "rw", "fr", "sw", "zh", "de", "pt"].includes(saved)) {
      return saved;
    }
    // Simple locale mapping detection
    const navLanguage = navigator.language?.toLowerCase() || "";
    if (navLanguage.startsWith("rw")) return "rw";
    if (navLanguage.startsWith("fr")) return "fr";
    if (navLanguage.startsWith("sw")) return "sw";
    if (navLanguage.startsWith("zh")) return "zh";
    if (navLanguage.startsWith("de")) return "de";
    if (navLanguage.startsWith("pt")) return "pt";
    return "en";
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("arcene_language", lang);

    // Sync with remote database as requested if a user is signed in
    fetch("/api/user/preferences", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ language: lang }),
    }).catch((e) => console.log("Preferences local sync only"));
  };

  const t = (key: string): string => {
    if (!translations[key]) return key;
    return translations[key][language] || translations[key]["en"] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
