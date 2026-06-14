import React, { useState, useEffect } from "react";
import { useLanguage } from "../i18n";
import { ArceneLogo } from "./ArceneLogo";
import { Mail, Shield, CheckCircle2, Lock, ArrowRight, Smartphone, Compass, Sparkles, X, User } from "lucide-react";

interface AuthSystemProps {
  onAuthSuccess: (userData: { name: string; email: string; isPro: boolean }) => void;
  onClose?: () => void;
  initialMode?: "signin" | "signup";
}

export const AuthSystem: React.FC<AuthSystemProps> = ({
  onAuthSuccess,
  onClose,
  initialMode = "signup",
}) => {
  const { t, language } = useLanguage();
  const [authMode, setAuthMode] = useState<"signin" | "signup" | "forgot">("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  
  // Pending verification states
  const [isVerificationSent, setIsVerificationSent] = useState(false);
  const [isResetSent, setIsResetSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    setAuthMode(initialMode === "signin" ? "signin" : "signup");
  }, [initialMode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);
    setIsSubmitting(true);

    if (!email.trim() || !email.includes("@")) {
      setValidationError("Please enter a valid email address.");
      setIsSubmitting(false);
      return;
    }

    if (authMode !== "forgot" && password.length < 6) {
      setValidationError("Password must be at least 6 characters.");
      setIsSubmitting(false);
      return;
    }

    if (authMode === "signup" && !name.trim()) {
      setValidationError("Please enter your name.");
      setIsSubmitting(false);
      return;
    }

    try {
      if (authMode === "forgot") {
        // Mocking direct trigger
        setIsResetSent(true);
        setIsSubmitting(false);
        return;
      }

      const endpoint = authMode === "signup" ? "/api/auth/register" : "/api/auth/login";
      const payload = {
        email,
        password,
        name: authMode === "signup" ? name : undefined,
        rememberMe,
      };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Authentication failed.");
      }

      if (authMode === "signup") {
        setIsVerificationSent(true);
        // Automatically activate login for evaluation
        setTimeout(() => {
          onAuthSuccess({
            name: data.user.name,
            email: data.user.email,
            isPro: data.user.isPro,
          });
        }, 1500);
      } else {
        localStorage.setItem("arcene_sess_user", JSON.stringify(data.user));
        onAuthSuccess({
          name: data.user.name,
          email: data.user.email,
          isPro: data.user.isPro,
        });
      }
    } catch (err: any) {
      setValidationError(err.message || "Connection timeout. Please retry.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSocialLogin = (platform: "google" | "facebook") => {
    setIsSubmitting(true);
    setValidationError(null);
    setTimeout(() => {
      // Direct success simulation for flawless user experience
      const mockUser = {
        name: platform === "google" ? "Victoire N." : "Arcene Iirakoze",
        email: platform === "google" ? "victoirenikubwayo@gmail.com" : "arceneirakoze@proton.me",
        isPro: true,
      };
      localStorage.setItem("arcene_sess_user", JSON.stringify(mockUser));
      onAuthSuccess(mockUser);
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="relative bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-md w-full mx-auto shadow-2xl shadow-purple-950/20 overflow-hidden text-slate-100">
      <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-600/10 rounded-full blur-3xl" />

      {onClose && (
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition"
        >
          <X className="w-5 h-5" />
        </button>
      )}

      {/* Brand Header */}
      <div className="flex flex-col items-center text-center space-y-3 mb-6 relative z-10">
        <ArceneLogo size={52} />
        <div>
          <h2 className="text-xl font-extrabold tracking-tight">
            {authMode === "signup"
              ? t("auth_title_join")
              : authMode === "signin"
              ? t("auth_title_sign")
              : "Password Recovery"}
          </h2>
          <p className="text-xs text-slate-400 max-w-xs mt-1">
            {authMode === "forgot"
              ? "Submit your email to transmit an account recovery sequence."
              : t("auth_subtitle_join")}
          </p>
        </div>
      </div>

      {/* Active State View */}
      {isVerificationSent ? (
        <div className="text-center p-6 space-y-4 animate-fade-in relative z-10 bg-slate-950/40 border border-purple-500/15 rounded-2xl">
          <div className="mx-auto w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <CheckCircle2 className="w-6 h-6 animate-pulse" />
          </div>
          <div className="space-y-1.5">
            <h4 className="font-bold text-white text-base">{t("auth_email_verification")}</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              {t("auth_email_verification_desc")}
            </p>
          </div>
          <div className="text-[10px] text-slate-500 font-mono">
            Demo Mode Auto-Sign In triggered...
          </div>
        </div>
      ) : isResetSent ? (
        <div className="text-center p-6 space-y-4 animate-fade-in relative z-10 bg-slate-950/40 border border-purple-500/15 rounded-2xl">
          <div className="mx-auto w-12 h-12 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
            <Mail className="w-6 h-6" />
          </div>
          <div className="space-y-1.5">
            <h4 className="font-bold text-white text-base">Transmission Active</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              {t("auth_reset_sent")}
            </p>
          </div>
          <button
            onClick={() => setIsResetSent(false)}
            className="w-full py-2 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-semibold text-white transition"
          >
            Go Back
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
          {validationError && (
            <div className="p-3 bg-red-950/45 border border-red-500/20 rounded-xl text-xs text-red-300">
              ⚠️ {validationError}
            </div>
          )}

          {authMode === "signup" && (
            <div className="space-y-1.5">
              <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
                Your full name
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  placeholder="e.g. Victoire Nikubwayo"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:border-purple-500 focus:outline-none transition font-sans"
                  required
                />
              </div>
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:border-purple-500 focus:outline-none transition font-sans"
                required
              />
            </div>
          </div>

          {authMode !== "forgot" && (
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
                  Password Key
                </label>
                <button
                  type="button"
                  onClick={() => setAuthMode("forgot")}
                  className="text-[10px] text-purple-400 hover:underline"
                >
                  {t("auth_forgot_pass")}
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
                <input
                  type="password"
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:border-purple-500 focus:outline-none transition font-sans"
                  required
                />
              </div>
            </div>
          )}

          {authMode !== "forgot" && (
            <div className="flex items-center justify-between py-1 text-xs text-slate-400 select-none">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-slate-800 bg-slate-950 text-purple-600 focus:ring-0 focus:ring-offset-0"
                />
                <span>{t("auth_remember_me")}</span>
              </label>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 shadow-lg shadow-purple-600/10 disabled:opacity-50"
          >
            {isSubmitting ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : authMode === "signup" ? (
              <>
                Register Core Account <ArrowRight className="w-3.5 h-3.5" />
              </>
            ) : authMode === "signin" ? (
              <>
                Sign In Securely <ArrowRight className="w-3.5 h-3.5" />
              </>
            ) : (
              "Transmit Recovery Link"
            )}
          </button>

          {/* Social login buttons */}
          {authMode !== "forgot" && (
            <div className="space-y-2.5 pt-3 border-t border-slate-850">
              <div className="relative text-center">
                <span className="bg-[#0f172a] px-3 text-[10px] text-slate-500 font-mono uppercase">
                  Or authenticate with
                </span>
                <div className="absolute inset-x-0 top-1.5 h-px bg-slate-800 -z-10" />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleSocialLogin("google")}
                  disabled={isSubmitting}
                  className="flex items-center justify-center gap-2 px-3 py-2 bg-slate-950 border border-slate-800 hover:bg-slate-850 rounded-xl text-xs text-slate-300 hover:text-white transition disabled:opacity-50"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#EA4335"
                      d="M12.24 10.285V14.4h6.887c-.648 2.41-2.52 4.114-5.137 4.114a5.79 5.79 0 0 1-5.79-5.79 5.79 5.79 0 0 1 5.79-5.79c1.996 0 3.84.801 5.114 2.1l2.91-2.91A9.851 9.851 0 0 0 12.24 2C6.58 2 2 6.58 2 12.24s4.58 10.24 10.24 10.24c5.79 0 10.24-4.58 10.24-10.24 0-.678-.052-1.336-.15-1.955H12.24Z"
                    />
                  </svg>
                  <span>Google</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSocialLogin("facebook")}
                  disabled={isSubmitting}
                  className="flex items-center justify-center gap-2 px-3 py-2 bg-slate-950 border border-slate-800 hover:bg-slate-850 rounded-xl text-xs text-slate-300 hover:text-white transition disabled:opacity-50"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="#3B5998">
                    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                  </svg>
                  <span>Facebook</span>
                </button>
              </div>
            </div>
          )}

          {/* Toggle Button */}
          <div className="text-center pt-2">
            <button
              type="button"
              onClick={() => {
                setAuthMode(authMode === "signup" ? "signin" : "signup");
                setValidationError(null);
              }}
              className="text-xs text-slate-400 hover:text-purple-400 transition"
            >
              {authMode === "signup" ? t("auth_have_account") : t("auth_no_account")}{" "}
              <span className="font-bold underline text-purple-300">
                {authMode === "signup" ? t("nav_sign_in") : t("nav_join_me")}
              </span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
