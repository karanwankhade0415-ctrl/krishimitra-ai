"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Globe,
  Loader2,
  ShieldCheck,
  Sprout,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import {
  DEMO_SESSION_COOKIE,
  isSupabaseConfigured,
} from "@/lib/supabase/config";
import { useApp } from "@/components/providers/app-providers";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ConfigAlert } from "@/components/ui/config-alert";

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/dashboard";
  const callbackError = searchParams.get("error");
  const { language, toggleLanguage, pick, notify } = useApp();

  const supabaseReady = isSupabaseConfigured();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(
    callbackError ? "Authentication callback failed. Please try signing in again." : null
  );

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!email.trim() || !password) {
      setErrorMsg(
        pick("Please enter both email and password.", "कृपया ईमेल और पासवर्ड दोनों दर्ज करें।")
      );
      return;
    }

    const supabase = createClient();
    if (!supabase) {
      setErrorMsg(
        pick(
          "Supabase is not configured. Use Demo Preview Mode below or configure .env.local.",
          "Supabase कॉन्फ़िगर नहीं है। नीचे डेमो प्रीव्यू मोड का उपयोग करें।"
        )
      );
      return;
    }

    setSubmitting(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setSubmitting(false);

    if (error) {
      setErrorMsg(error.message);
      return;
    }

    notify({
      title: pick("Signed in successfully", "सफलतापूर्वक लॉगिन हुआ"),
      variant: "success",
    });
    router.push(nextPath);
    router.refresh();
  };

  const handleDemoMode = () => {
    document.cookie = `${DEMO_SESSION_COOKIE}=1; Path=/; Max-Age=604800; SameSite=Lax`;
    notify({
      title: pick("Demo Preview Mode activated", "डेमो प्रीव्यू मोड सक्रिय"),
      description: pick(
        "Loaded sample farmer profile locally.",
        "स्थानीय नमूना किसान प्रोफ़ाइल लोड की गई।"
      ),
    });
    router.push(nextPath);
    router.refresh();
  };

  return (
    <div className="min-h-screen agri-mesh flex flex-col justify-center py-10 px-4 sm:px-6">
      <div className="max-w-md w-full mx-auto space-y-5">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
              <Sprout className="h-5 w-5" />
            </span>
            <span className="font-bold text-lg">KrishiMitra AI</span>
          </Link>
          <Button variant="ghost" size="sm" onClick={toggleLanguage} className="gap-1.5">
            <Globe className="h-4 w-4" />
            {language === "en" ? "हिन्दी" : "English"}
          </Button>
        </div>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-2xl">
              {pick("Welcome Back, Farmer", "किसान लॉगिन")}
            </CardTitle>
            <CardDescription>
              {pick(
                "Sign in to access your farms, live weather alerts, AI advisory, and expense records.",
                "अपने खेत, मौसम अलर्ट, AI सलाह और खर्च खाते देखने के लिए साइन इन करें।"
              )}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            {!supabaseReady ? (
              <ConfigAlert
                serviceName="Supabase Authentication"
                envKeys={[
                  "NEXT_PUBLIC_SUPABASE_URL",
                  "NEXT_PUBLIC_SUPABASE_ANON_KEY",
                ]}
                configured={false}
                description={pick(
                  "Supabase credentials are not configured in .env.local yet. You can evaluate all dashboard features via Demo Preview Mode below.",
                  "Supabase कुंजियां .env.local में सेट नहीं हैं। आप नीचे डेमो प्रीव्यू मोड से सभी सुविधाएं देख सकते हैं।"
                )}
              />
            ) : null}

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="email">{pick("Email Address", "ईमेल पता")}</Label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="farmer@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={submitting}
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">{pick("Password", "पासवर्ड")}</Label>
                  <Link
                    href="/forgot-password"
                    className="text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:underline"
                  >
                    {pick("Forgot password?", "पासवर्ड भूल गए?")}
                  </Link>
                </div>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={submitting}
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {errorMsg ? (
                <div
                  role="alert"
                  className="rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs text-red-800 dark:border-red-900 dark:bg-red-950/50 dark:text-red-200"
                >
                  {errorMsg}
                </div>
              ) : null}

              <Button
                type="submit"
                className="w-full"
                disabled={submitting || !supabaseReady}
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : null}
                {pick("Sign In", "साइन इन करें")}
              </Button>
            </form>

            {!supabaseReady ? (
              <div className="pt-2 border-t border-border/70 space-y-2.5">
                <Button
                  type="button"
                  variant="secondary"
                  className="w-full gap-2"
                  onClick={handleDemoMode}
                >
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  {pick(
                    "Continue in Demo Preview Mode (Sample Data)",
                    "डेमो प्रीव्यू मोड में जारी रखें (सैंपल डेटा)"
                  )}
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <p className="text-[11px] text-center text-muted-foreground">
                  {pick(
                    "Demo Preview Mode stores sample edits locally in your browser without a Supabase backend.",
                    "डेमो प्रीव्यू मोड बिना Supabase के ब्राउज़र में सैंपल डेटा सहेजता है।"
                  )}
                </p>
              </div>
            ) : null}

            <p className="text-center text-xs text-muted-foreground pt-1">
              {pick("New to KrishiMitra AI?", "नए किसान हैं?")}{" "}
              <Link
                href="/register"
                className="font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
              >
                {pick("Create a farmer account", "किसान खाता बनाएं")}
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen agri-mesh" />}>
      <LoginFormContent />
    </Suspense>
  );
}
