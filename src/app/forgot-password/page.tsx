"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Loader2, Sprout } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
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

export default function ForgotPasswordPage() {
  const { pick } = useApp();
  const supabaseReady = isSupabaseConfigured();
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!email.trim()) {
      setErrorMsg(pick("Please enter your registered email.", "कृपया अपना ईमेल दर्ज करें।"));
      return;
    }

    const supabase = createClient();
    if (!supabase) {
      setErrorMsg(
        pick("Supabase Auth is not configured yet.", "Supabase Auth कॉन्फ़िगर नहीं है।")
      );
      return;
    }

    setSubmitting(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
    });
    setSubmitting(false);

    if (error) {
      setErrorMsg(error.message);
      return;
    }
    setSent(true);
  };

  return (
    <div className="min-h-screen agri-mesh flex flex-col justify-center py-10 px-4">
      <div className="max-w-md w-full mx-auto space-y-5">
        <Link href="/" className="inline-flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white">
            <Sprout className="h-5 w-5" />
          </span>
          <span className="font-bold text-lg">KrishiMitra AI</span>
        </Link>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle>{pick("Reset Password", "पासवर्ड रीसेट करें")}</CardTitle>
            <CardDescription>
              {pick(
                "Enter your email address to receive a secure password recovery link.",
                "पासवर्ड रिकवरी लिंक प्राप्त करने के लिए अपना ईमेल दर्ज करें।"
              )}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {!supabaseReady ? (
              <ConfigAlert
                serviceName="Supabase Auth"
                envKeys={[
                  "NEXT_PUBLIC_SUPABASE_URL",
                  "NEXT_PUBLIC_SUPABASE_ANON_KEY",
                ]}
                configured={false}
                description="Password recovery emails require an active Supabase project."
              />
            ) : null}

            {sent ? (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-center space-y-2">
                <CheckCircle2 className="h-8 w-8 text-emerald-600 mx-auto" />
                <p className="text-sm font-semibold">
                  {pick("Recovery Link Sent", "रिकवरी लिंक भेजा गया")}
                </p>
                <p className="text-xs text-muted-foreground">
                  {pick(
                    `Check ${email} for the reset instructions.`,
                    `पासवर्ड बदलने के लिए ${email} का इनबॉक्स देखें।`
                  )}
                </p>
              </div>
            ) : (
              <form onSubmit={handleReset} className="space-y-3.5">
                <div className="space-y-1.5">
                  <Label htmlFor="reset-email">
                    {pick("Email Address", "ईमेल पता")}
                  </Label>
                  <Input
                    id="reset-email"
                    type="email"
                    required
                    placeholder="farmer@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                {errorMsg ? (
                  <p className="text-xs text-red-600 dark:text-red-400">
                    {errorMsg}
                  </p>
                ) : null}

                <Button
                  type="submit"
                  className="w-full"
                  disabled={submitting || !supabaseReady}
                >
                  {submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : null}
                  {pick("Send Recovery Link", "लिंक भेजें")}
                </Button>
              </form>
            )}

            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {pick("Back to Sign In", "लॉगिन पर वापस जाएं")}
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
