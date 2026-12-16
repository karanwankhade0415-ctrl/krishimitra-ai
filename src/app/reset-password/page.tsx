"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, Sprout } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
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

export default function ResetPasswordPage() {
  const router = useRouter();
  const { pick, notify } = useApp();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (password.length < 8) {
      setErrorMsg(
        pick("Password must be at least 8 characters.", "पासवर्ड कम से कम 8 अक्षर का हो।")
      );
      return;
    }
    if (password !== confirm) {
      setErrorMsg(pick("Passwords do not match.", "पासवर्ड मेल नहीं खाते।"));
      return;
    }

    const supabase = createClient();
    if (!supabase) {
      setErrorMsg("Supabase is not configured.");
      return;
    }

    setSubmitting(true);
    const { error } = await supabase.auth.updateUser({ password });
    setSubmitting(false);

    if (error) {
      setErrorMsg(error.message);
      return;
    }

    notify({
      title: pick("Password updated", "पासवर्ड अपडेट हो गया"),
      variant: "success",
    });
    router.push("/dashboard");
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
            <CardTitle>{pick("Set New Password", "नया पासवर्ड सेट करें")}</CardTitle>
            <CardDescription>
              {pick(
                "Choose a strong new password for your farmer account.",
                "अपने किसान खाते के लिए नया मजबूत पासवर्ड चुनें।"
              )}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleUpdate} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="new-pass">
                  {pick("New Password", "नया पासवर्ड")}
                </Label>
                <Input
                  id="new-pass"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="conf-pass">
                  {pick("Confirm Password", "पासवर्ड की पुष्टि")}
                </Label>
                <Input
                  id="conf-pass"
                  type="password"
                  required
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                />
              </div>
              {errorMsg ? (
                <p className="text-xs text-red-600 dark:text-red-400">
                  {errorMsg}
                </p>
              ) : null}
              <Button type="submit" className="w-full" disabled={submitting}>
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : null}
                {pick("Update Password", "पासवर्ड अपडेट करें")}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
