"use client";

import { useEffect, useMemo, useState } from "react";
import { Loader2, Save, Sprout } from "lucide-react";
import { useApp } from "@/components/providers/app-providers";
import { useFarmData } from "@/components/providers/farm-data-provider";
import { INDIA_STATES_DISTRICTS } from "@/lib/data/india-locations";
import { getCurrentIndianSeason } from "@/lib/utils";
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

interface CropRecommendationItem {
  cropName: string;
  suitabilityScore: number;
  reasons: string[];
  suitableSeason: string;
  waterRequirement: string;
  cultivationDuration: string;
  potentialRisks: string[];
  estimatedProfitability: {
    estimatedCostPerAcreInr: string;
    estimatedGrossReturnPerAcreInr: string;
    estimatedNetMarginPerAcreInr: string;
    assumptions: string[];
  };
}

export default function CropRecommendationPage() {
  const { language, pick, notify } = useApp();
  const { profile, saveRecommendation } = useFarmData();

  const [state, setState] = useState(profile.state || "Madhya Pradesh");
  const [district, setDistrict] = useState(profile.district || "Indore");
  const [soilType, setSoilType] = useState(profile.primary_soil_type || "Black (Regur)");
  const [soilPh, setSoilPh] = useState("7.0");
  const [nitrogen, setNitrogen] = useState("");
  const [phosphorus, setPhosphorus] = useState("");
  const [potassium, setPotassium] = useState("");
  const [landAreaAcres, setLandAreaAcres] = useState(
    String(profile.total_land_acres || 2.5)
  );
  const [irrigation, setIrrigation] = useState("Tube Well");
  const [season, setSeason] = useState<"Kharif" | "Rabi" | "Zaid">(
    getCurrentIndianSeason()
  );

  const [geminiReady, setGeminiReady] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [summaryNote, setSummaryNote] = useState<string>("");
  const [items, setItems] = useState<CropRecommendationItem[]>([]);

  useEffect(() => {
    fetch("/api/health")
      .then((r) => r.json())
      .then((d) => setGeminiReady(Boolean(d?.integrations?.gemini)))
      .catch(() => {});
  }, []);

  const districts = useMemo(
    () =>
      INDIA_STATES_DISTRICTS.find((s) => s.state === state)?.districts || [],
    [state]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);
    try {
      const res = await fetch("/api/ai/crop-recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          state,
          district,
          soilType,
          soilPh: Number(soilPh) || 7.0,
          nitrogen: nitrogen ? Number(nitrogen) : null,
          phosphorus: phosphorus ? Number(phosphorus) : null,
          potassium: potassium ? Number(potassium) : null,
          landAreaAcres: Number(landAreaAcres) || 1,
          irrigationAvailability: irrigation,
          season,
          language,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (data.configured === false) setGeminiReady(false);
        setErrorMsg(data.error || "Failed to generate recommendations.");
        return;
      }
      setSummaryNote(data.result.summaryNote || "");
      setItems(data.result.recommendations || []);
    } catch {
      setErrorMsg("Network error while calling Crop Advisor.");
    } finally {
      setLoading(false);
    }
  };

  const handleSavePlan = async () => {
    if (items.length === 0) return;
    await saveRecommendation({
      recommendation_type: "crop",
      title: `${season} Crop Plan — ${district}, ${state}`,
      input_payload: { state, district, soilType, soilPh, season, irrigation },
      result_payload: { summaryNote, recommendations: items },
    });
    notify({
      title: pick("Crop plan saved", "फसल योजना सहेजी गई"),
      variant: "success",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight flex items-center gap-2.5">
          <Sprout className="h-7 w-7 text-emerald-600" />
          {pick("Smart Crop Recommendation", "स्मार्ट फसल सलाहकार")}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          {pick(
            "Evaluate crops tailored to your district, soil NPK & pH, irrigation source, and season with transparent profitability assumptions.",
            "अपने जिले, मिट्टी pH, NPK, सिंचाई और मौसम के अनुसार उपयुक्त फसलों व संभावित लाभ अनुमान की जानकारी पाएं।"
          )}
        </p>
      </div>

      {!geminiReady ? (
        <ConfigAlert
          serviceName="Gemini Crop Recommendation AI"
          envKeys={["GEMINI_API_KEY"]}
          configured={false}
          description="Set GEMINI_API_KEY in .env.local to generate AI crop suitability reports."
        />
      ) : null}

      <div className="grid lg:grid-cols-12 gap-6">
        <Card className="glass-card lg:col-span-4 h-fit">
          <CardHeader>
            <CardTitle>{pick("Farm & Soil Inputs", "खेत व मिट्टी विवरण")}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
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

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>{pick("Soil Type", "मिट्टी प्रकार")}</Label>
                  <NativeSelect
                    value={soilType}
                    onChange={(e) => setSoilType(e.target.value)}
                  >
                    <option value="Alluvial">Alluvial</option>
                    <option value="Black (Regur)">Black (Regur)</option>
                    <option value="Red & Yellow">Red & Yellow</option>
                    <option value="Loamy">Loamy</option>
                    <option value="Sandy Loam">Sandy Loam</option>
                    <option value="Clayey">Clayey</option>
                  </NativeSelect>
                </div>
                <div className="space-y-1.5">
                  <Label>{pick("Soil pH", "मिट्टी pH")}</Label>
                  <Input
                    type="number"
                    step="0.1"
                    min="3.5"
                    max="9.5"
                    value={soilPh}
                    onChange={(e) => setSoilPh(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div className="space-y-1">
                  <Label className="text-xs">N (kg/ha)</Label>
                  <Input
                    type="number"
                    placeholder="Optional"
                    value={nitrogen}
                    onChange={(e) => setNitrogen(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">P (kg/ha)</Label>
                  <Input
                    type="number"
                    placeholder="Optional"
                    value={phosphorus}
                    onChange={(e) => setPhosphorus(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">K (kg/ha)</Label>
                  <Input
                    type="number"
                    placeholder="Optional"
                    value={potassium}
                    onChange={(e) => setPotassium(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>{pick("Area (Acres)", "क्षेत्र (एकड़)")}</Label>
                  <Input
                    type="number"
                    step="0.1"
                    min="0.1"
                    value={landAreaAcres}
                    onChange={(e) => setLandAreaAcres(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>{pick("Season", "सीजन")}</Label>
                  <NativeSelect
                    value={season}
                    onChange={(e) =>
                      setSeason(e.target.value as "Kharif" | "Rabi" | "Zaid")
                    }
                  >
                    <option value="Kharif">Kharif</option>
                    <option value="Rabi">Rabi</option>
                    <option value="Zaid">Zaid</option>
                  </NativeSelect>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>{pick("Irrigation Availability", "सिंचाई सुविधा")}</Label>
                <NativeSelect
                  value={irrigation}
                  onChange={(e) => setIrrigation(e.target.value)}
                >
                  <option value="Drip">Drip Irrigation</option>
                  <option value="Sprinkler">Sprinkler</option>
                  <option value="Tube Well">Tube Well / Borewell</option>
                  <option value="Canal">Canal</option>
                  <option value="Rainfed">Rainfed Only</option>
                </NativeSelect>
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
                  <Sprout className="h-4 w-4" />
                )}
                {loading
                  ? pick("Generating Plan...", "सुझाव तैयार हो रहे हैं...")
                  : pick("Recommend Crops", "फसल सुझाव प्राप्त करें")}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="lg:col-span-8 space-y-4">
          {items.length === 0 ? (
            <Card className="glass-card">
              <CardContent className="p-10 text-center text-sm text-muted-foreground">
                {pick(
                  "Enter your farm parameters on the left to receive AI-backed crop recommendations.",
                  "फसल सुझाव देखने के लिए बाईं ओर अपने खेत व मिट्टी का विवरण भरें।"
                )}
              </CardContent>
            </Card>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-muted-foreground max-w-2xl">
                  {summaryNote}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleSavePlan}
                  className="gap-1.5"
                >
                  <Save className="h-4 w-4" />
                  {pick("Save Plan", "योजना सहेजें")}
                </Button>
              </div>

              {items.map((crop) => (
                <Card key={crop.cropName} className="glass-card">
                  <CardHeader className="pb-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <CardTitle>{crop.cropName}</CardTitle>
                      <div className="flex items-center gap-2">
                        <Badge>{Math.round(crop.suitabilityScore)}% Fit</Badge>
                        <Badge variant="outline">{crop.suitableSeason}</Badge>
                      </div>
                    </div>
                    <CardDescription>
                      {pick("Duration:", "अवधि:")} {crop.cultivationDuration} •{" "}
                      {pick("Water:", "पानी:")} {crop.waterRequirement}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3 text-xs">
                    <div>
                      <p className="font-semibold mb-1">
                        {pick("Why Recommended", "अनुशंसा के कारण")}
                      </p>
                      <ul className="list-disc pl-4 space-y-1 text-muted-foreground">
                        {crop.reasons.map((r) => (
                          <li key={r}>{r}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="grid sm:grid-cols-3 gap-2.5 rounded-xl bg-secondary/50 p-3">
                      <div>
                        <p className="text-muted-foreground">
                          {pick("Est. Cost / Acre", "अनुमानित लागत/एकड़")}
                        </p>
                        <p className="font-bold">
                          {crop.estimatedProfitability.estimatedCostPerAcreInr}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">
                          {pick("Est. Gross / Acre", "अनुमानित कुल आय")}
                        </p>
                        <p className="font-bold">
                          {crop.estimatedProfitability.estimatedGrossReturnPerAcreInr}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">
                          {pick("Est. Margin / Acre", "अनुमानित शुद्ध लाभ")}
                        </p>
                        <p className="font-bold text-emerald-700 dark:text-emerald-300">
                          {crop.estimatedProfitability.estimatedNetMarginPerAcreInr}
                        </p>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <p className="font-semibold mb-1">
                          {pick("Assumptions", "मान्यताएं (Assumptions)")}
                        </p>
                        <ul className="list-disc pl-4 space-y-1 text-muted-foreground">
                          {crop.estimatedProfitability.assumptions.map((a) => (
                            <li key={a}>{a}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="font-semibold mb-1 text-amber-700 dark:text-amber-300">
                          {pick("Potential Risks", "संभावित जोखिम")}
                        </p>
                        <ul className="list-disc pl-4 space-y-1 text-muted-foreground">
                          {crop.potentialRisks.map((rk) => (
                            <li key={rk}>{rk}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
