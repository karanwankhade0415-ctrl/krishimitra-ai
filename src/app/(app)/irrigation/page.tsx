"use client";

import { useEffect, useMemo, useState } from "react";
import { Droplets, Loader2, Save } from "lucide-react";
import { useApp } from "@/components/providers/app-providers";
import { useFarmData } from "@/components/providers/farm-data-provider";
import { CROP_CALENDAR_DATA } from "@/lib/data/agriculture-knowledge";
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

interface DailyForecastItem {
  date: string;
  precipitationSum: number;
  precipitationProb: number;
  et0Mm: number;
  tempMax: number;
}

const SOIL_WATER_FACTOR: Record<string, number> = {
  Sandy: 1.12,
  "Sandy Loam": 1.05,
  Loamy: 1.0,
  "Black (Regur)": 0.92,
  Clayey: 0.9,
};

const METHOD_EFFICIENCY: Record<string, number> = {
  Drip: 0.9,
  Sprinkler: 0.78,
  "Furrow / Flood": 0.58,
  Canal: 0.6,
};

export default function IrrigationPage() {
  const { language, pick, notify } = useApp();
  const { profile, saveRecommendation } = useFarmData();

  const [cropId, setCropId] = useState("wheat");
  const [soilType, setSoilType] = useState("Black (Regur)");
  const [growthStage, setGrowthStage] = useState<
    "initial" | "vegetative" | "flowering" | "maturity"
  >("vegetative");
  const [method, setMethod] = useState("Drip");
  const [areaAcres, setAreaAcres] = useState(
    String(profile.total_land_acres || 2.0)
  );
  const [wxDays, setWxDays] = useState<DailyForecastItem[]>([]);
  const [loadingWx, setLoadingWx] = useState(true);

  useEffect(() => {
    fetch(
      `/api/weather?state=${encodeURIComponent(
        profile.state
      )}&district=${encodeURIComponent(profile.district)}`
    )
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && Array.isArray(d.daily)) setWxDays(d.daily);
      })
      .catch(() => {})
      .finally(() => setLoadingWx(false));
  }, [profile.district, profile.state]);

  const selectedCrop = useMemo(
    () => CROP_CALENDAR_DATA.find((c) => c.id === cropId) || CROP_CALENDAR_DATA[0],
    [cropId]
  );

  const plan = useMemo(() => {
    const kc = selectedCrop.kcStages[growthStage];
    const soilFactor = SOIL_WATER_FACTOR[soilType] ?? 1.0;
    const eff = METHOD_EFFICIENCY[method] ?? 0.75;
    const acres = Math.max(Number(areaAcres) || 1, 0.1);
    const areaSqM = acres * 4046.86;

    const schedule = wxDays.map((d) => {
      const cropEtcMm = d.et0Mm * kc * soilFactor;
      const effectiveRainMm =
        d.precipitationProb >= 50 ? d.precipitationSum * 0.75 : 0;
      const netNeedMm = Math.max(0, cropEtcMm - effectiveRainMm);
      const grossAppliedMm = netNeedMm / eff;
      const litersNeeded = Math.round(grossAppliedMm * areaSqM);

      const action =
        d.precipitationProb >= 65 || d.precipitationSum >= 10
          ? "Hold (Rain Expected)"
          : netNeedMm < 2.0
          ? "Light Monitoring"
          : "Schedule Morning/Evening";

      return {
        date: d.date,
        et0Mm: d.et0Mm,
        rainProb: d.precipitationProb,
        rainMm: d.precipitationSum,
        netNeedMm,
        litersNeeded,
        action,
      };
    });

    const weeklyNetMm = schedule.reduce((s, d) => s + d.netNeedMm, 0);
    const weeklyLiters = schedule.reduce((s, d) => s + d.litersNeeded, 0);

    return { kc, eff, weeklyNetMm, weeklyLiters, schedule };
  }, [areaAcres, growthStage, method, selectedCrop, soilType, wxDays]);

  const handleSave = async () => {
    await saveRecommendation({
      recommendation_type: "irrigation",
      title: `${selectedCrop.name} (${growthStage}) — ${profile.district}`,
      input_payload: { cropId, soilType, growthStage, method, areaAcres },
      result_payload: {
        weeklyNetMm: Number(plan.weeklyNetMm.toFixed(1)),
        weeklyLiters: plan.weeklyLiters,
        schedule: plan.schedule,
      },
    });
    notify({
      title: pick("Irrigation schedule saved", "सिंचाई योजना सहेजी गई"),
      variant: "success",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight flex items-center gap-2.5">
            <Droplets className="h-7 w-7 text-sky-600" />
            {pick("Smart Irrigation Advisor", "स्मार्ट सिंचाई सलाहकार")}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {pick(
              `Live Open-Meteo ET₀ and 7-day rain-adjusted water planning for ${profile.district}, ${profile.state}.`,
              `${profile.district}, ${profile.state} के लाइव ET₀ और बारिश पूर्वानुमान आधारित सिंचाई योजना।`
            )}
          </p>
        </div>
        <Button variant="outline" onClick={handleSave} className="gap-2 w-fit">
          <Save className="h-4 w-4" />
          {pick("Save Schedule", "योजना सहेजें")}
        </Button>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <Card className="glass-card lg:col-span-4 h-fit">
          <CardHeader>
            <CardTitle>{pick("Field Parameters", "खेत विवरण")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3.5">
            <div className="space-y-1.5">
              <Label>{pick("Crop", "फसल")}</Label>
              <NativeSelect
                value={cropId}
                onChange={(e) => setCropId(e.target.value)}
              >
                {CROP_CALENDAR_DATA.map((c) => (
                  <option key={c.id} value={c.id}>
                    {language === "hi" ? c.nameHi : c.name}
                  </option>
                ))}
              </NativeSelect>
            </div>
            <div className="space-y-1.5">
              <Label>{pick("Growth Stage", "फसल अवस्था")}</Label>
              <NativeSelect
                value={growthStage}
                onChange={(e) =>
                  setGrowthStage(
                    e.target.value as
                      | "initial"
                      | "vegetative"
                      | "flowering"
                      | "maturity"
                  )
                }
              >
                <option value="initial">Initial / Establishment</option>
                <option value="vegetative">Vegetative Growth</option>
                <option value="flowering">Flowering / Peak Moisture</option>
                <option value="maturity">Maturity / Ripening</option>
              </NativeSelect>
            </div>
            <div className="space-y-1.5">
              <Label>{pick("Soil Type", "मिट्टी प्रकार")}</Label>
              <NativeSelect
                value={soilType}
                onChange={(e) => setSoilType(e.target.value)}
              >
                {Object.keys(SOIL_WATER_FACTOR).map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </NativeSelect>
            </div>
            <div className="space-y-1.5">
              <Label>{pick("Irrigation Method", "सिंचाई विधि")}</Label>
              <NativeSelect
                value={method}
                onChange={(e) => setMethod(e.target.value)}
              >
                {Object.keys(METHOD_EFFICIENCY).map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </NativeSelect>
            </div>
            <div className="space-y-1.5">
              <Label>{pick("Plot Area (Acres)", "क्षेत्रफल (एकड़)")}</Label>
              <Input
                type="number"
                step="0.1"
                min="0.1"
                value={areaAcres}
                onChange={(e) => setAreaAcres(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        <div className="lg:col-span-8 space-y-5">
          <div className="grid sm:grid-cols-3 gap-4">
            <Card className="glass-card">
              <CardContent className="p-4">
                <p className="text-xs text-muted-foreground">
                  {pick("7-Day Net Crop Water", "7-दिन शुद्ध जल आवश्यकता")}
                </p>
                <p className="text-2xl font-bold mt-1">
                  {plan.weeklyNetMm.toFixed(1)} mm
                </p>
                <p className="text-[11px] text-muted-foreground">
                  Crop coeff (Kc): {plan.kc}
                </p>
              </CardContent>
            </Card>
            <Card className="glass-card">
              <CardContent className="p-4">
                <p className="text-xs text-muted-foreground">
                  {pick("Est. Gross Volume", "अनुमानित कुल पानी")}
                </p>
                <p className="text-2xl font-bold mt-1">
                  {(plan.weeklyLiters / 1000).toFixed(1)} kL
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {method} efficiency: {Math.round(plan.eff * 100)}%
                </p>
              </CardContent>
            </Card>
            <Card className="glass-card">
              <CardContent className="p-4">
                <p className="text-xs text-muted-foreground">
                  {pick("Water-Saving Tip", "जल बचत सुझाव")}
                </p>
                <p className="text-xs font-semibold mt-1.5 leading-relaxed">
                  {method === "Furrow / Flood"
                    ? pick(
                        "Switching to Drip or Sprinkler can save 25–40% water (check PMKSY subsidy).",
                        "ड्रिप/स्प्रिंकलर अपनाने से 25-40% पानी की बचत हो सकती है (PMKSY सब्सिडी देखें)।"
                      )
                    : pick(
                        "Irrigate before 9 AM or after 5 PM to minimize wind evaporation losses.",
                        "वाष्पीकरण रोकने हेतु सुबह 9 बजे से पहले या शाम 5 बजे के बाद सिंचाई करें।"
                      )}
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-base">
                {pick("7-Day Rain-Adjusted Schedule", "7-दिन का वर्षा-समायोजित शेड्यूल")}
              </CardTitle>
              <CardDescription>
                {pick(
                  "Estimated using Open-Meteo FAO ET₀, crop stage Kc, and forecast rainfall.",
                  "Open-Meteo ET₀ और वर्षा पूर्वानुमान के आधार पर गणना।"
                )}
              </CardDescription>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              {loadingWx ? (
                <div className="flex items-center gap-2 text-xs text-muted-foreground py-6">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Loading live weather ET₀...
                </div>
              ) : (
                <table className="w-full text-xs text-left">
                  <thead className="border-b bg-muted/50">
                    <tr>
                      <th className="p-3">Date</th>
                      <th className="p-3">ET₀ (mm)</th>
                      <th className="p-3">Rain Prob</th>
                      <th className="p-3">Net Need (mm)</th>
                      <th className="p-3">Guidance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {plan.schedule.map((row) => (
                      <tr key={row.date}>
                        <td className="p-3 font-medium">{row.date}</td>
                        <td className="p-3">{row.et0Mm.toFixed(1)}</td>
                        <td className="p-3">
                          {row.rainProb}% ({row.rainMm.toFixed(1)}mm)
                        </td>
                        <td className="p-3 font-bold">
                          {row.netNeedMm.toFixed(1)} mm
                        </td>
                        <td className="p-3">
                          <Badge
                            variant={
                              row.action.startsWith("Hold")
                                ? "sky"
                                : row.action.startsWith("Light")
                                ? "secondary"
                                : "default"
                            }
                          >
                            {row.action}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
