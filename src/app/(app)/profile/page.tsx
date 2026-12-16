"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Download,
  FileText,
  Printer,
  Save,
  Settings,
  User,
} from "lucide-react";
import { useApp } from "@/components/providers/app-providers";
import { useFarmData } from "@/components/providers/farm-data-provider";
import { INDIA_STATES_DISTRICTS } from "@/lib/data/india-locations";
import { Badge } from "@/components/ui/badge";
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

interface IntegrationHealth {
  supabase: boolean;
  gemini: boolean;
  mandiAgmarknet: boolean;
  openMeteoWeather: boolean;
}

export default function ProfileSettingsPage() {
  const { language, setLanguage, theme, setTheme, pick, notify } = useApp();
  const {
    profile,
    farms,
    crops,
    diseaseScans,
    expenses,
    updateProfile,
    signOutUser,
  } = useFarmData();

  const [fullName, setFullName] = useState(profile.full_name);
  const [phone, setPhone] = useState(profile.phone);
  const [state, setState] = useState(profile.state);
  const [district, setDistrict] = useState(profile.district);
  const [village, setVillage] = useState(profile.village);
  const [landAcres, setLandAcres] = useState(String(profile.total_land_acres));
  const [soilType, setSoilType] = useState(profile.primary_soil_type);
  const [saving, setSaving] = useState(false);
  const [health, setHealth] = useState<IntegrationHealth | null>(null);

  useEffect(() => {
    setFullName(profile.full_name);
    setPhone(profile.phone);
    setState(profile.state);
    setDistrict(profile.district);
    setVillage(profile.village);
    setLandAcres(String(profile.total_land_acres));
    setSoilType(profile.primary_soil_type);
  }, [profile]);

  useEffect(() => {
    fetch("/api/health")
      .then((r) => r.json())
      .then((d) => setHealth(d.integrations || null))
      .catch(() => {});
  }, []);

  const districts = useMemo(
    () =>
      INDIA_STATES_DISTRICTS.find((s) => s.state === state)?.districts || [],
    [state]
  );

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await updateProfile({
      full_name: fullName.trim() || "Farmer",
      phone: phone.trim(),
      state,
      district,
      village: village.trim(),
      total_land_acres: Number(landAcres) || 0,
      primary_soil_type: soilType,
      preferred_language: language,
    });
    setSaving(false);
    notify({
      title: pick("Profile updated", "प्रोफ़ाइल सहेजी गई"),
      variant: "success",
    });
  };

  const downloadJsonReport = () => {
    const report = {
      generatedAt: new Date().toISOString(),
      platform: "KrishiMitra AI",
      farmerProfile: profile,
      farms,
      crops,
      diseaseScansCount: diseaseScans.length,
      expenses,
    };
    const blob = new Blob([JSON.stringify(report, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `krishimitra-farm-report-${new Date()
      .toISOString()
      .slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight flex items-center gap-2.5">
          <User className="h-7 w-7 text-emerald-600" />
          {pick("Profile, Settings & Farm Reports", "प्रोफ़ाइल, सेटिंग्स और रिपोर्ट")}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          {pick(
            "Manage your personal details, language & theme preferences, API integration status, and downloadable farm reports.",
            "अपनी व्यक्तिगत जानकारी, भाषा, थीम, API स्थिति और डाउनलोड करने योग्य कृषि रिपोर्ट प्रबंधित करें।"
          )}
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <Card className="glass-card lg:col-span-7">
          <CardHeader>
            <CardTitle>{pick("Farmer Profile", "किसान प्रोफ़ाइल")}</CardTitle>
            <CardDescription>{profile.email}</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>{pick("Full Name", "पूरा नाम")}</Label>
                  <Input
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>{pick("Phone", "मोबाइल")}</Label>
                  <Input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>{pick("State", "राज्य")}</Label>
                  <NativeSelect
                    value={state}
                    onChange={(e) => {
                      setState(e.target.value);
                      const first =
                        INDIA_STATES_DISTRICTS.find(
                          (s) => s.state === e.target.value
                        )?.districts[0]?.name || "";
                      setDistrict(first);
                    }}
                  >
                    {INDIA_STATES_DISTRICTS.map((s) => (
                      <option key={s.state} value={s.state}>
                        {language === "hi" ? s.stateHi : s.state}
                      </option>
                    ))}
                  </NativeSelect>
                </div>
                <div className="space-y-1.5">
                  <Label>{pick("District", "जिला")}</Label>
                  <NativeSelect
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

              <div className="grid sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <Label>{pick("Village", "गांव")}</Label>
                  <Input
                    value={village}
                    onChange={(e) => setVillage(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>{pick("Land (Acres)", "भूमि (एकड़)")}</Label>
                  <Input
                    type="number"
                    step="0.1"
                    value={landAcres}
                    onChange={(e) => setLandAcres(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>{pick("Primary Soil", "मुख्य मिट्टी")}</Label>
                  <Input
                    value={soilType}
                    onChange={(e) => setSoilType(e.target.value)}
                  />
                </div>
              </div>

              <Button type="submit" className="gap-2" disabled={saving}>
                <Save className="h-4 w-4" />
                {saving ? pick("Saving...", "सहेजा जा रहा है...") : pick("Save Profile", "प्रोफ़ाइल सहेजें")}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="lg:col-span-5 space-y-5">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Settings className="h-4 w-4 text-emerald-600" />
                {pick("App Preferences", "ऐप प्राथमिकताएं")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label>{pick("Language", "भाषा")}</Label>
                <NativeSelect
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as "en" | "hi")}
                >
                  <option value="en">English</option>
                  <option value="hi">हिन्दी (Hindi)</option>
                </NativeSelect>
              </div>
              <div className="space-y-1.5">
                <Label>{pick("Appearance Theme", "थीम")}</Label>
                <NativeSelect
                  value={theme}
                  onChange={(e) => setTheme(e.target.value as "light" | "dark")}
                >
                  <option value="light">Light Mode</option>
                  <option value="dark">Dark Mode</option>
                </NativeSelect>
              </div>
              <Button variant="outline" onClick={signOutUser} className="w-full">
                {pick("Sign Out", "साइन आउट करें")}
              </Button>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <FileText className="h-4 w-4 text-emerald-600" />
                {pick("Downloadable Farming Reports", "कृषि रिपोर्ट डाउनलोड")}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2.5">
              <Button onClick={downloadJsonReport} variant="outline" className="gap-2">
                <Download className="h-4 w-4" />
                {pick("Export JSON Report", "JSON रिपोर्ट")}
              </Button>
              <Button
                onClick={() => window.print()}
                variant="secondary"
                className="gap-2"
              >
                <Printer className="h-4 w-4" />
                {pick("Print / Save PDF", "प्रिंट / PDF")}
              </Button>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-base">
                {pick("Service Integration Status", "सेवा कनेक्शन स्थिति")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-xs">
              {[
                { label: "Open-Meteo Weather API", ok: health?.openMeteoWeather ?? true },
                { label: "Supabase Auth & PostgreSQL", ok: health?.supabase ?? false },
                { label: "Google Gemini AI API", ok: health?.gemini ?? false },
                { label: "India AGMARKNET Mandi API", ok: health?.mandiAgmarknet ?? false },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-xl border px-3 py-2"
                >
                  <span>{item.label}</span>
                  <Badge variant={item.ok ? "default" : "amber"}>
                    {item.ok ? (
                      <span className="inline-flex items-center gap-1">
                        <CheckCircle2 className="h-3 w-3" /> Active
                      </span>
                    ) : (
                      "Env Key Needed"
                    )}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
