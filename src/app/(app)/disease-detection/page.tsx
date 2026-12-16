"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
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
import { Progress } from "@/components/ui/progress";

interface DiseaseAnalysis {
  isPlantLeaf: boolean;
  isConfident: boolean;
  confidenceScore: number;
  cropIdentified: string;
  possibleDisease: string;
  visibleSymptoms: string[];
  preventiveMeasures: string[];
  treatmentGuidance: string[];
  safetyWarnings: string[];
  uncertaintyNote: string;
}

export default function DiseaseDetectionPage() {
  const { language, pick, notify } = useApp();
  const { diseaseScans, saveDiseaseScan } = useFarmData();

  const [cropHint, setCropHint] = useState("");
  const [imageDataUrl, setImageDataUrl] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<"image/jpeg" | "image/png" | "image/webp">("image/jpeg");
  const [analyzing, setAnalyzing] = useState(false);
  const [geminiReady, setGeminiReady] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<DiseaseAnalysis | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/health")
      .then((r) => r.json())
      .then((d) => setGeminiReady(Boolean(d?.integrations?.gemini)))
      .catch(() => {});
  }, []);

  const handleFile = (file?: File | null) => {
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setErrorMsg(
        pick(
          "Please select a JPG, PNG, or WebP leaf image.",
          "कृपया JPG, PNG या WebP पत्ती की फोटो चुनें।"
        )
      );
      return;
    }
    setErrorMsg(null);
    setResult(null);
    setSaved(false);
    setMimeType(file.type as "image/jpeg" | "image/png" | "image/webp");

    const reader = new FileReader();
    reader.onloadend = () => {
      setImageDataUrl(String(reader.result || ""));
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    if (!imageDataUrl) {
      setErrorMsg(
        pick(
          "Please upload or capture a leaf photo first.",
          "कृपया पहले पत्ती की फोटो अपलोड करें या खींचें।"
        )
      );
      return;
    }
    setErrorMsg(null);
    setAnalyzing(true);
    setSaved(false);

    try {
      const base64 = imageDataUrl.split(",")[1] || "";
      const res = await fetch("/api/ai/disease", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: base64,
          mimeType,
          cropHint: cropHint.trim() || undefined,
          language,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (data.configured === false) setGeminiReady(false);
        setErrorMsg(data.error || "Failed to analyze leaf image.");
        return;
      }
      setResult(data.analysis);
    } catch {
      setErrorMsg(
        pick(
          "Network error while analyzing image.",
          "फोटो विश्लेषण के दौरान नेटवर्क त्रुटि हुई।"
        )
      );
    } finally {
      setAnalyzing(false);
    }
  };

  const handleSaveScan = async () => {
    if (!result || saved) return;
    await saveDiseaseScan({
      crop_name: result.cropIdentified || cropHint || "Crop Leaf",
      image_preview: imageDataUrl?.slice(0, 120000) || null,
      identified_disease: result.possibleDisease,
      is_uncertain: !result.isConfident,
      confidence_score: result.isConfident ? result.confidenceScore : null,
      symptoms: result.visibleSymptoms,
      preventive_measures: result.preventiveMeasures,
      treatment_guidance: result.treatmentGuidance,
      safety_warnings: result.safetyWarnings,
    });
    setSaved(true);
    notify({
      title: pick("Scan saved to history", "रोग स्कैन इतिहास में सहेजा गया"),
      variant: "success",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight flex items-center gap-2.5">
          <Camera className="h-7 w-7 text-emerald-600" />
          {pick("AI Crop Disease Detection", "AI फसल रोग पहचान")}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          {pick(
            "Upload a clear leaf photo or capture directly from your mobile camera for Gemini Vision screening.",
            "साफ पत्ती की फोटो अपलोड करें या मोबाइल कैमरे से खींचें और संभावित रोग व सुरक्षा सलाह देखें।"
          )}
        </p>
      </div>

      {!geminiReady ? (
        <ConfigAlert
          serviceName="Gemini Vision Disease Scanner"
          envKeys={["GEMINI_API_KEY"]}
          configured={false}
          description={pick(
            "Configure GEMINI_API_KEY in .env.local to enable multimodal leaf image analysis.",
            "पत्ती की फोटो जांच के लिए .env.local में GEMINI_API_KEY जोड़ें।"
          )}
        />
      ) : null}

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Upload & Camera Card */}
        <Card className="glass-card lg:col-span-5">
          <CardHeader>
            <CardTitle>{pick("Leaf Image Input", "पत्ती की फोटो चुनें")}</CardTitle>
            <CardDescription>
              {pick(
                "Use bright natural daylight and focus closely on affected leaves.",
                "स्पष्ट पहचान के लिए दिन के उजाले में प्रभावित पत्ती की नजदीकी फोटो लें।"
              )}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="crop-hint">
                {pick("Crop Name (Optional)", "फसल का नाम (वैकल्पिक)")}
              </Label>
              <Input
                id="crop-hint"
                placeholder="e.g. Wheat, Tomato, Soybean, Rice"
                value={cropHint}
                onChange={(e) => setCropHint(e.target.value)}
              />
            </div>

            <div className="rounded-2xl border-2 border-dashed border-emerald-500/35 bg-emerald-500/5 p-5 text-center space-y-3">
              {imageDataUrl ? (
                <img
                  src={imageDataUrl}
                  alt="Selected crop leaf preview"
                  className="mx-auto max-h-60 rounded-xl object-contain"
                />
              ) : (
                <div className="py-6 space-y-2 text-muted-foreground">
                  <Upload className="h-9 w-9 mx-auto text-emerald-600/80" />
                  <p className="text-xs">
                    {pick(
                      "JPG, PNG, or WebP up to 10MB",
                      "JPG, PNG या WebP (अधिकतम 10MB)"
                    )}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap justify-center gap-2.5">
                <label className="cursor-pointer inline-flex items-center gap-2 rounded-xl border bg-background px-3.5 py-2 text-xs font-semibold hover:bg-secondary">
                  <Upload className="h-3.5 w-3.5" />
                  {pick("Upload Photo", "फोटो अपलोड")}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={(e) => handleFile(e.target.files?.[0])}
                  />
                </label>

                <label className="cursor-pointer inline-flex items-center gap-2 rounded-xl border bg-background px-3.5 py-2 text-xs font-semibold hover:bg-secondary">
                  <Camera className="h-3.5 w-3.5" />
                  {pick("Use Camera", "कैमरा खोलें")}
                  <input
                    type="file"
                    accept="image/*"
                    capture="environment"
                    className="hidden"
                    onChange={(e) => handleFile(e.target.files?.[0])}
                  />
                </label>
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
              onClick={handleAnalyze}
              disabled={analyzing || !imageDataUrl}
              className="w-full gap-2"
            >
              {analyzing ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Camera className="h-4 w-4" />
              )}
              {analyzing
                ? pick("Analyzing Leaf Image...", "फोटो की जांच हो रही है...")
                : pick("Run AI Disease Check", "AI रोग जांच करें")}
            </Button>
          </CardContent>
        </Card>

        {/* Results Card */}
        <Card className="glass-card lg:col-span-7">
          <CardHeader className="flex flex-row items-start justify-between gap-2">
            <div>
              <CardTitle>{pick("Screening Result", "जांच परिणाम")}</CardTitle>
              <CardDescription>
                {pick(
                  "Visual AI screening — always verify with local KVK before chemical application.",
                  "विजुअल AI जांच — किसी भी छिड़काव से पहले KVK विशेषज्ञ से पुष्टि करें।"
                )}
              </CardDescription>
            </div>
            {result ? (
              <Button
                variant={saved ? "secondary" : "outline"}
                size="sm"
                onClick={handleSaveScan}
                disabled={saved}
                className="gap-1.5"
              >
                {saved ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                {saved ? pick("Saved", "सहेजा गया") : pick("Save Scan", "सहेजें")}
              </Button>
            ) : null}
          </CardHeader>
          <CardContent className="space-y-4">
            {!result ? (
              <div className="rounded-2xl border border-dashed p-10 text-center text-sm text-muted-foreground">
                {pick(
                  "Upload a leaf photo and click 'Run AI Disease Check' to view symptoms, prevention, and safety warnings.",
                  "लक्षण, बचाव और सुरक्षा चेतावनी देखने के लिए पत्ती की फोटो अपलोड करके जांच करें।"
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {!result.isConfident || !result.isPlantLeaf ? (
                  <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                    <div className="text-xs space-y-1">
                      <p className="font-bold text-amber-900 dark:text-amber-200">
                        {pick(
                          "Uncertain Identification — Clearer Photo Needed",
                          "स्पष्ट पहचान संभव नहीं — बेहतर फोटो आवश्यक"
                        )}
                      </p>
                      <p className="text-muted-foreground">
                        {result.uncertaintyNote}
                      </p>
                    </div>
                  </div>
                ) : null}

                <div className="rounded-xl border p-4 space-y-2.5 bg-background/60">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-xs text-muted-foreground">
                        {result.cropIdentified}
                      </p>
                      <h3 className="text-lg font-bold">{result.possibleDisease}</h3>
                    </div>
                    {result.isConfident ? (
                      <Badge>
                        {Math.round(result.confidenceScore)}%{" "}
                        {pick("Match", "संभावना")}
                      </Badge>
                    ) : (
                      <Badge variant="amber">
                        {pick("Low Confidence", "कम स्पष्टता")}
                      </Badge>
                    )}
                  </div>
                  {result.isConfident ? (
                    <Progress value={result.confidenceScore} />
                  ) : null}
                </div>

                <div className="grid sm:grid-cols-2 gap-4 text-xs">
                  <div className="rounded-xl border p-3.5 space-y-1.5">
                    <p className="font-bold text-sm">
                      {pick("Visible Symptoms", "दिखने वाले लक्षण")}
                    </p>
                    <ul className="list-disc pl-4 space-y-1 text-muted-foreground">
                      {result.visibleSymptoms.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border p-3.5 space-y-1.5">
                    <p className="font-bold text-sm">
                      {pick("Preventive Measures", "बचाव के उपाय")}
                    </p>
                    <ul className="list-disc pl-4 space-y-1 text-muted-foreground">
                      {result.preventiveMeasures.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="rounded-xl border p-3.5 space-y-1.5 text-xs">
                  <p className="font-bold text-sm">
                    {pick("Treatment Guidance", "उपचार मार्गदर्शन")}
                  </p>
                  <ul className="list-disc pl-4 space-y-1 text-muted-foreground">
                    {result.treatmentGuidance.map((tItem) => (
                      <li key={tItem}>{tItem}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-red-500/30 bg-red-500/8 p-3.5 space-y-1.5 text-xs">
                  <p className="font-bold text-sm text-red-700 dark:text-red-300 flex items-center gap-1.5">
                    <ShieldAlert className="h-4 w-4" />
                    {pick("Safety Warnings", "सुरक्षा चेतावनियां")}
                  </p>
                  <ul className="list-disc pl-4 space-y-1 text-red-900/85 dark:text-red-200/85">
                    {result.safetyWarnings.map((w) => (
                      <li key={w}>{w}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Saved Scan History */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>{pick("Saved Scan History", "सहेजा गया स्कैन इतिहास")}</CardTitle>
        </CardHeader>
        <CardContent>
          {diseaseScans.length === 0 ? (
            <p className="text-xs text-muted-foreground">
              {pick("No saved disease scans yet.", "अभी कोई स्कैन सहेजा नहीं गया है।")}
            </p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {diseaseScans.map((scan) => (
                <div key={scan.id} className="rounded-xl border p-3.5 space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold">{scan.crop_name}</span>
                    <Badge variant={scan.is_uncertain ? "amber" : "default"}>
                      {scan.is_uncertain
                        ? pick("Uncertain", "अनिश्चित")
                        : `${Math.round(scan.confidence_score || 0)}%`}
                    </Badge>
                  </div>
                  <p className="font-semibold text-sm">{scan.identified_disease}</p>
                  <p className="text-[11px] text-muted-foreground">
                    {new Date(scan.created_at).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
