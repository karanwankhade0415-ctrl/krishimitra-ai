"use client";

import { useEffect, useState } from "react";
import {
  FlaskConical,
  Loader2,
  Save,
  ShieldAlert,
  Upload,
} from "lucide-react";
import { useApp } from "@/components/providers/app-providers";
import { useFarmData } from "@/components/providers/farm-data-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ConfigAlert } from "@/components/ui/config-alert";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/select";

interface FertilizerResult {
  soilStatusSummary: string;
  deficiencyAnalysis: Array<{
    nutrient: string;
    status: string;
    explanation: string;
  }>;
  fertilizerRecommendations: Array<{
    inputName: string;
    purpose: string;
    referenceGuidance: string;
  }>;
  applicationGuidance: string[];
  safetyPrecautions: string[];
  dataLimitationNote: string;
}

export default function FertilizerAdvisorPage() {
  const { language, pick, notify } = useApp();
  const { saveRecommendation } = useFarmData();

  const [crop, setCrop] = useState("Wheat");
  const [growthStage, setGrowthStage] = useState("Vegetative");
  const [soilType, setSoilType] = useState("Black (Regur)");
  const [soilPh, setSoilPh] = useState("7.1");
  const [nitrogen, setNitrogen] = useState("");
  const [phosphorus, setPhosphorus] = useState("");
  const [potassium, setPotassium] = useState("");
  const [organicCarbon, setOrganicCarbon] = useState("");
  const [reportName, setReportName] = useState("");
  const [reportBase64, setReportBase64] = useState<string | null>(null);
  const [reportMime, setReportMime] = useState<
    "image/jpeg" | "image/png" | "image/webp" | "application/pdf" | null
  >(null);

  const [geminiReady, setGeminiReady] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<FertilizerResult | null>(null);

  useEffect(() => {
    fetch("/api/health")
      .then((r) => r.json())
      .then((d) => setGeminiReady(Boolean(d?.integrations?.gemini)))
      .catch(() => {});
  }, []);

  const handleReportUpload = (file?: File | null) => {
    if (!file) return;
    const allowed = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "application/pdf",
    ];
    if (!allowed.includes(file.type)) {
      setErrorMsg("Upload JPG, PNG, WebP, or PDF soil test report.");
      return;
    }
    setReportName(file.name);
    setReportMime(
      file.type as "image/jpeg" | "image/png" | "image/webp" | "application/pdf"
    );
    const reader = new FileReader();
    reader.onloadend = () => {
      const raw = String(reader.result || "");
      setReportBase64(raw.split(",")[1] || null);
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);
    try {
      const res = await fetch("/api/ai/fertilizer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          crop,
          growthStage,
          soilType,
          soilPh: soilPh ? Number(soilPh) : null,
          nitrogen: nitrogen ? Number(nitrogen) : null,
          phosphorus: phosphorus ? Number(phosphorus) : null,
          potassium: potassium ? Number(potassium) : null,
          organicCarbon: organicCarbon ? Number(organicCarbon) : null,
          reportBase64,
          reportMimeType: reportMime,
          language,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (data.configured === false) setGeminiReady(false);
        setErrorMsg(data.error || "Failed to generate fertilizer guidance.");
        return;
      }
      setResult(data.result);
    } catch {
      setErrorMsg("Network error while contacting Fertilizer Advisor.");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!result) return;
    await saveRecommendation({
      recommendation_type: "fertilizer",
      title: `${crop} (${growthStage}) Nutrient Plan`,
      input_payload: { crop, growthStage, soilType, soilPh, nitrogen, phosphorus, potassium },
      result_payload: result as unknown as Record<string, unknown>,
    });
    notify({
      title: pick("Fertilizer plan saved", "उर्वरक योजना सहेजी गई"),
      variant: "success",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight flex items-center gap-2.5">
          <FlaskConical className="h-7 w-7 text-emerald-600" />
          {pick("Smart Fertilizer & Soil Advisor", "स्मार्ट उर्वरक और मृदा सलाहकार")}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          {pick(
            "Enter Soil Health Card values or upload your soil test report for balanced nutrient & safety guidance.",
            "संतुलित खाद और सुरक्षा मार्गदर्शन के लिए मृदा स्वास्थ्य कार्ड मान दर्ज करें या रिपोर्ट अपलोड करें।"
          )}
        </p>
      </div>

      {!geminiReady ? (
        <ConfigAlert
          serviceName="Gemini Fertilizer Advisor"
          envKeys={["GEMINI_API_KEY"]}
          configured={false}
          description="Set GEMINI_API_KEY in .env.local to enable soil report & nutrient analysis."
        />
      ) : null}

      <div className="grid lg:grid-cols-12 gap-6">
        <Card className="glass-card lg:col-span-5 h-fit">
          <CardHeader>
            <CardTitle>{pick("Crop & Soil Inputs", "फसल और मिट्टी विवरण")}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAnalyze} className="space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>{pick("Crop", "फसल")}</Label>
                  <NativeSelect
                    value={crop}
                    onChange={(e) => setCrop(e.target.value)}
                  >
                    {[
                      "Wheat",
                      "Rice / Paddy",
                      "Soybean",
                      "Chickpea / Gram",
                      "Maize",
                      "Mustard",
                      "Cotton",
                      "Sugarcane",
                      "Potato",
                      "Tomato",
                      "Onion",
                    ].map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </NativeSelect>
                </div>
                <div className="space-y-1.5">
                  <Label>{pick("Growth Stage", "वृद्धि अवस्था")}</Label>
                  <NativeSelect
                    value={growthStage}
                    onChange={(e) => setGrowthStage(e.target.value)}
                  >
                    <option value="Basal / Pre-Sowing">Basal / Pre-Sowing</option>
                    <option value="Vegetative">Vegetative</option>
                    <option value="Flowering / Branching">Flowering</option>
                    <option value="Grain / Fruit Filling">Grain / Fruit Filling</option>
                  </NativeSelect>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>{pick("Soil Type", "मिट्टी")}</Label>
                  <NativeSelect
                    value={soilType}
                    onChange={(e) => setSoilType(e.target.value)}
                  >
                    <option value="Alluvial">Alluvial</option>
                    <option value="Black (Regur)">Black (Regur)</option>
                    <option value="Red & Yellow">Red & Yellow</option>
                    <option value="Loamy">Loamy</option>
                    <option value="Sandy Loam">Sandy Loam</option>
                  </NativeSelect>
                </div>
                <div className="space-y-1.5">
                  <Label>pH</Label>
                  <Input
                    type="number"
                    step="0.1"
                    value={soilPh}
                    onChange={(e) => setSoilPh(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="space-y-1">
                  <Label className="text-xs">N (kg/ha)</Label>
                  <Input
                    type="number"
                    placeholder="210"
                    value={nitrogen}
                    onChange={(e) => setNitrogen(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">P (kg/ha)</Label>
                  <Input
                    type="number"
                    placeholder="25"
                    value={phosphorus}
                    onChange={(e) => setPhosphorus(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">K (kg/ha)</Label>
                  <Input
                    type="number"
                    placeholder="280"
                    value={potassium}
                    onChange={(e) => setPotassium(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">OC (%)</Label>
                  <Input
                    type="number"
                    step="0.05"
                    placeholder="0.55"
                    value={organicCarbon}
                    onChange={(e) => setOrganicCarbon(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>
                  {pick(
                    "Upload Soil Test Report (Optional)",
                    "मृदा जांच रिपोर्ट अपलोड करें (वैकल्पिक)"
                  )}
                </Label>
                <label className="flex items-center justify-center gap-2 rounded-xl border border-dashed p-3 text-xs cursor-pointer hover:bg-secondary/50">
                  <Upload className="h-4 w-4 text-emerald-600" />
                  <span>
                    {reportName ||
                      pick("Select JPG, PNG, or PDF", "JPG, PNG या PDF चुनें")}
                  </span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,application/pdf"
                    className="hidden"
                    onChange={(e) => handleReportUpload(e.target.files?.[0])}
                  />
                </label>
              </div>

              {errorMsg ? (
                <p className="text-xs text-red-600 dark:text-red-400">
                  {errorMsg}
                </p>
              ) : null}

              <Button type="submit" className="w-full gap-2" disabled={loading}>
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <FlaskConical className="h-4 w-4" />
                )}
                {loading
                  ? pick("Analyzing...", "विश्लेषण हो रहा है...")
                  : pick("Get Fertilizer Guidance", "उर्वरक सलाह प्राप्त करें")}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="glass-card lg:col-span-7">
          <CardHeader className="flex flex-row items-start justify-between gap-2">
            <div>
              <CardTitle>{pick("Nutrient & Fertilizer Advisory", "पोषक तत्व सलाह")}</CardTitle>
              <CardDescription>
                {pick(
                  "Grounded in Soil Health Card principles — verify exact quantities locally.",
                  "मृदा स्वास्थ्य कार्ड सिद्धांतों पर आधारित — स्थानीय पुष्टि आवश्यक।"
                )}
              </CardDescription>
            </div>
            {result ? (
              <Button variant="outline" size="sm" onClick={handleSave} className="gap-1.5">
                <Save className="h-4 w-4" />
                {pick("Save", "सहेजें")}
              </Button>
            ) : null}
          </CardHeader>
          <CardContent className="space-y-4 text-xs">
            {!result ? (
              <div className="rounded-2xl border border-dashed p-10 text-center text-sm text-muted-foreground">
                {pick(
                  "Submit crop and soil parameters to view nutrient analysis and safe application guidance.",
                  "पोषक तत्व विश्लेषण देखने के लिए विवरण जमा करें।"
                )}
              </div>
            ) : (
              <>
                <p className="text-sm font-medium leading-relaxed">
                  {result.soilStatusSummary}
                </p>

                <div className="grid sm:grid-cols-2 gap-3">
                  {result.deficiencyAnalysis.map((d) => (
                    <div key={d.nutrient} className="rounded-xl border p-3 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm">{d.nutrient}</span>
                        <Badge variant="outline">{d.status}</Badge>
                      </div>
                      <p className="text-muted-foreground">{d.explanation}</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <p className="font-bold text-sm">
                    {pick("Recommended Inputs", "अनुशंसित पोषक स्रोत")}
                  </p>
                  {result.fertilizerRecommendations.map((f) => (
                    <div key={f.inputName} className="rounded-xl border p-3 space-y-1">
                      <p className="font-semibold text-sm">{f.inputName}</p>
                      <p className="text-muted-foreground">{f.purpose}</p>
                      <p className="text-emerald-700 dark:text-emerald-300 font-medium">
                        {f.referenceGuidance}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border p-3.5 space-y-1">
                  <p className="font-bold text-sm">
                    {pick("Application Guidance", "उपयोग विधि")}
                  </p>
                  <ul className="list-disc pl-4 space-y-1 text-muted-foreground">
                    {result.applicationGuidance.map((g) => (
                      <li key={g}>{g}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5 space-y-1">
                  <p className="font-bold text-sm flex items-center gap-1.5 text-amber-800 dark:text-amber-200">
                    <ShieldAlert className="h-4 w-4" />
                    {pick("Safety & Verification Notes", "सुरक्षा सावधानियां")}
                  </p>
                  <ul className="list-disc pl-4 space-y-1 text-muted-foreground">
                    {result.safetyPrecautions.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  <p className="pt-1 font-medium text-foreground/80">
                    {result.dataLimitationNote}
                  </p>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
