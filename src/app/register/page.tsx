"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, Globe, Loader2, Sprout } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { INDIA_STATES_DISTRICTS } from "@/lib/data/india-locations";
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
import { NativeSelect } from "@/components/ui/select";
import { ConfigAlert } from "@/components/ui/config-alert";

export default function RegisterPage() {
  const router = useRouter();
  const { language, toggleLanguage, pick, notify } = useApp();
  const supabaseReady = isSupabaseConfigured();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [state, setState] = useState("Madhya Pradesh");
  const [district, setDistrict] = useState("Indore");
  const [village, setVillage] = useState("");
  const [landAcres, setLandAcres] = useState("2.5");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [emailSent, setEmailSent] = useState(false);

  const districts = useMemo(() => {
    return (
      INDIA_STATES_DISTRICTS.find((s) => s.state === state)?.districts || []
    );
  }, [state]);

  const handleStateChange = (nextState: string) => {
    setState(nextState);
    const firstDist =
      INDIA_STATES_DISTRICTS.find((s) => s.state === nextState)?.districts[0]
        ?.name || "";
    setDistrict(firstDist);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!fullName.trim() || !email.trim()) {
      setErrorMsg(
        pick("Full name and email are required.", "नाम और ईमेल आवश्यक हैं।")
      );
      return;
    }
    if (password.length < 8) {
      setErrorMsg(
        pick(
          "Password must be at least 8 characters long.",
          "पासवर्ड कम से कम 8 अक्षरों का होना चाहिए।"
        )
      );
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg(
        pick("Passwords do not match.", "दोनों पासवर्ड मेल नहीं खाते।")
      );
      return;
    }

    const supabase = createClient();
    if (!supabase) {
      setErrorMsg(
        pick(
          "Supabase is not configured. Configure .env.local or sign in with Demo Preview Mode on the Login page.",
          "Supabase कॉन्फ़िगर नहीं है। लॉगिन पेज पर डेमो प्रीव्यू मोड का उपयोग करें।"
        )
      );
      return;
    }

    setSubmitting(true);
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
        data: {
          full_name: fullName.trim(),
          phone: phone.trim(),
          state,
          district,
          village: village.trim(),
          total_land_acres: Number(landAcres) || 0,
        },
      },
    });
    setSubmitting(false);

    if (error) {
      setErrorMsg(error.message);
      return;
    }

    if (data.session) {
      notify({
        title: pick("Account created!", "खाता बन गया!"),
        variant: "success",
      });
      router.push("/dashboard");
      router.refresh();
    } else {
      setEmailSent(true);
    }
  };

  return (
    <div className="min-h-screen agri-mesh flex flex-col justify-center py-10 px-4 sm:px-6">
      <div className="max-w-lg w-full mx-auto space-y-5">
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
              {pick("Create Your Farmer Account", "नया किसान खाता बनाएं")}
            </CardTitle>
            <CardDescription>
              {pick(
                "Personalize AI advisories, live weather alerts, and private farm records.",
                "व्यक्तिगत AI सलाह, मौसम अलर्ट और निजी खेत डेटा के लिए पंजीकरण करें।"
              )}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {!supabaseReady ? (
              <ConfigAlert
                serviceName="Supabase Auth & Database"
                envKeys={[
                  "NEXT_PUBLIC_SUPABASE_URL",
                  "NEXT_PUBLIC_SUPABASE_ANON_KEY",
                ]}
                configured={false}
                description={pick(
                  "Supabase credentials are required for live farmer registration. Or use Demo Preview Mode on the Sign In page.",
                  "लाइव पंजीकरण के लिए Supabase कुंजियां आवश्यक हैं, या साइन इन पेज पर डेमो मोड उपयोग करें।"
                )}
              />
            ) : null}

            {emailSent ? (
              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-50/80 dark:bg-emerald-950/50 p-5 text-center space-y-3">
                <CheckCircle2 className="h-10 w-10 text-emerald-600 mx-auto" />
                <h3 className="font-bold text-base">
                  {pick("Verify Your Email Address", "अपना ईमेल सत्यापित करें")}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {pick(
                    `We sent a verification link to ${email}. Open it to activate your private KrishiMitra AI dashboard.`,
                    `हमने ${email} पर एक सत्यापन लिंक भेजा है। खाता सक्रिय करने के लिए उस पर क्लिक करें।`
                  )}
                </p>
                <Link href="/login" className="inline-block">
                  <Button variant="outline">
                    {pick("Back to Sign In", "लॉगिन पेज पर जाएं")}
                  </Button>
                </Link>
              </div>
            ) : (
              <form onSubmit={handleRegister} className="space-y-3.5">
                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <Label htmlFor="fullName">{pick("Full Name", "पूरा नाम")}</Label>
                    <Input
                      id="fullName"
                      required
                      placeholder="Ramesh Kumar"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="phone">
                      {pick("Phone (Optional)", "मोबाइल (वैकल्पिक)")}
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+91 98XXXXXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="reg-email">{pick("Email Address", "ईमेल पता")}</Label>
                  <Input
                    id="reg-email"
                    type="email"
                    required
                    placeholder="farmer@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <Label htmlFor="reg-state">{pick("State", "राज्य")}</Label>
                    <NativeSelect
                      id="reg-state"
                      value={state}
                      onChange={(e) => handleStateChange(e.target.value)}
                    >
                      {INDIA_STATES_DISTRICTS.map((s) => (
                        <option key={s.state} value={s.state}>
                          {language === "hi" ? s.stateHi : s.state}
                        </option>
                      ))}
                    </NativeSelect>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="reg-district">{pick("District", "जिला")}</Label>
                    <NativeSelect
                      id="reg-district"
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                    >
                      {districts.map((d) => (
                        <option key={d.name} value={d.name}>
                          {language === "hi" ? d.nameHi : d.name}
                        </option>
                      ))}
                    </NativeSelect>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <Label htmlFor="village">
                      {pick("Village / Tehsil", "गांव / तहसील")}
                    </Label>
                    <Input
                      id="village"
                      placeholder="Sanwer"
                      value={village}
                      onChange={(e) => setVillage(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="landAcres">
                      {pick("Total Land (Acres)", "कुल भूमि (एकड़)")}
                    </Label>
                    <Input
                      id="landAcres"
                      type="number"
                      min="0"
                      step="0.1"
                      value={landAcres}
                      onChange={(e) => setLandAcres(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <Label htmlFor="reg-password">
                      {pick("Password (min 8 chars)", "पासवर्ड (न्यूनतम 8 अक्षर)")}
                    </Label>
                    <Input
                      id="reg-password"
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="confirm-password">
                      {pick("Confirm Password", "पासवर्ड की पुष्टि करें")}
                    </Label>
                    <Input
                      id="confirm-password"
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                    />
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
                  {pick("Create Farmer Account", "खाता बनाएं")}
                </Button>
              </form>
            )}

            <p className="text-center text-xs text-muted-foreground pt-1">
              {pick("Already registered?", "पहले से खाता है?")}{" "}
              <Link
                href="/login"
                className="font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
              >
                {pick("Sign in", "साइन इन करें")}
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
