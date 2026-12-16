"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Bot,
  CalendarDays,
  Camera,
  CloudSun,
  Coins,
  Droplets,
  FlaskConical,
  Landmark,
  Loader2,
  MapPin,
  Sprout,
  Store,
  Thermometer,
  Wind,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useApp } from "@/components/providers/app-providers";
import { useFarmData } from "@/components/providers/farm-data-provider";
import { VERIFIED_GOV_SCHEMES } from "@/lib/data/schemes";
import { formatINR, getCurrentIndianSeason } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface WeatherData {
  ok: boolean;
  location: { name: string };
  current: {
    temperature: number;
    humidity: number;
    windSpeed: number;
    condition: string;
    conditionHi: string;
  };
  daily: Array<{
    date: string;
    tempMax: number;
    tempMin: number;
    precipitationProb: number;
  }>;
  alerts: Array<{
    id: string;
    severity: "info" | "warning" | "critical";
    title: string;
    titleHi: string;
    message: string;
    messageHi: string;
  }>;
  recommendations: Array<{
    category: string;
    categoryHi: string;
    advice: string;
    adviceHi: string;
    status: "optimal" | "caution" | "avoid";
  }>;
}

interface MandiSnapshot {
  ok: boolean;
  configured: boolean;
  message?: string;
  updatedAt?: string;
  records: Array<{
    market: string;
    state: string;
    commodity: string;
    modal_price: number;
    arrival_date: string;
  }>;
}

export default function DashboardPage() {
  const { t, language, pick } = useApp();
  const { profile, farms, crops, diseaseScans, expenses } = useFarmData();

  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [wxLoading, setWxLoading] = useState(true);
  const [mandi, setMandi] = useState<MandiSnapshot | null>(null);

  const season = getCurrentIndianSeason();

  useEffect(() => {
    let active = true;
    const load = async () => {
      setWxLoading(true);
      try {
        const res = await fetch(
          `/api/weather?state=${encodeURIComponent(
            profile.state
          )}&district=${encodeURIComponent(profile.district)}`
        );
        if (res.ok && active) {
          setWeather(await res.json());
        }
      } catch {
        // Ignore network errors cleanly
      } finally {
        if (active) setWxLoading(false);
      }

      try {
        const mRes = await fetch(
          `/api/mandi?state=${encodeURIComponent(profile.state)}&limit=5`
        );
        if (mRes.ok && active) {
          setMandi(await mRes.json());
        }
      } catch {
        // Ignore
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [profile.district, profile.state]);

  const totalAcres = useMemo(() => {
    const plotSum = farms.reduce((acc, f) => acc + Number(f.area_acres || 0), 0);
    return plotSum > 0 ? plotSum : Number(profile.total_land_acres || 0);
  }, [farms, profile.total_land_acres]);

  const activeCrops = useMemo(
    () => crops.filter((c) => c.status === "active"),
    [crops]
  );

  const healthSummary = useMemo(() => {
    if (activeCrops.length === 0) {
      return { label: pick("No active crops", "कोई सक्रिय फसल नहीं"), tone: "secondary" as const };
    }
    const attentionCount = activeCrops.filter(
      (c) => c.health_status === "attention"
    ).length;
    const watchCount = activeCrops.filter(
      (c) => c.health_status === "watch"
    ).length;
    if (attentionCount > 0) {
      return {
        label: pick(`${attentionCount} Need Attention`, `${attentionCount} पर ध्यान दें`),
        tone: "destructive" as const,
      };
    }
    if (watchCount > 0) {
      return {
        label: pick(`${watchCount} Under Watch`, `${watchCount} निगरानी में`),
        tone: "amber" as const,
      };
    }
    return {
      label: pick("Healthy Standing Crops", "स्वस्थ खड़ी फसलें"),
      tone: "default" as const,
    };
  }, [activeCrops, pick]);

  const totalSpend = useMemo(
    () =>
      expenses
        .filter((e) => e.transaction_type === "expense")
        .reduce((s, e) => s + Number(e.amount_inr || 0), 0),
    [expenses]
  );

  const aiQuickLinks = [
    {
      href: "/assistant",
      title: t.nav.assistant,
      desc: pick("Hindi, Hinglish & Voice AI", "हिन्दी, हिंग्लिश और वॉइस चैट"),
      icon: Bot,
    },
    {
      href: "/disease-detection",
      title: t.nav.diseaseDetection,
      desc: pick("Scan leaf photo via camera", "पत्ती की फोटो से रोग जांच"),
      icon: Camera,
    },
    {
      href: "/crop-recommendation",
      title: t.nav.cropRecommendation,
      desc: pick("Soil & season crop match", "मिट्टी व मौसम अनुसार फसल"),
      icon: Sprout,
    },
    {
      href: "/fertilizer-advisor",
      title: t.nav.fertilizerAdvisor,
      desc: pick("NPK & soil report guidance", "खाद व मृदा रिपोर्ट सलाह"),
      icon: FlaskConical,
    },
    {
      href: "/irrigation",
      title: t.nav.irrigation,
      desc: pick("Rain-aware water schedule", "बारिश आधारित सिंचाई योजना"),
      icon: Droplets,
    },
    {
      href: "/expenses",
      title: t.nav.expenses,
      desc: `${pick("Logged spend:", "कुल खर्च:")} ${formatINR(totalSpend)}`,
      icon: Coins,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <Card className="glass-card border-emerald-500/25 overflow-hidden">
        <CardContent className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge>{season} {pick("Season", "सीजन")}</Badge>
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 text-emerald-600" />
                {profile.district}, {profile.state}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {t.dashboard.welcomeBack}, {profile.full_name}
            </h1>
            <p className="text-sm text-muted-foreground max-w-2xl">
              {pick(
                `Location-based farming intelligence for ${profile.district}. Track live weather windows, crop health, mandi rates, and personalized AI guidance.`,
                `${profile.district} के लिए स्थानीय कृषि जानकारी। लाइव मौसम, फसल स्वास्थ्य, मंडी भाव और AI सलाह एक जगह देखें।`
              )}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link href="/assistant">
              <Button className="gap-2">
                <Bot className="h-4 w-4" />
                {pick("Ask KrishiMitra AI", "AI से पूछें")}
              </Button>
            </Link>
            <Link href="/disease-detection">
              <Button variant="outline" className="gap-2">
                <Camera className="h-4 w-4" />
                {pick("Scan Leaf", "पत्ती स्कैन")}
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Top 4 KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <Card className="glass-card">
          <CardContent className="p-5 space-y-2">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{t.dashboard.totalLand}</span>
              <MapPin className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="text-2xl font-bold">
              {totalAcres.toFixed(1)} {pick("Acres", "एकड़")}
            </p>
            <p className="text-xs text-muted-foreground">
              {farms.length} {pick("registered plot(s)", "पंजीकृत प्लॉट")}
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardContent className="p-5 space-y-2">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{t.dashboard.activeCrops}</span>
              <Sprout className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="text-2xl font-bold">{activeCrops.length}</p>
            <p className="text-xs text-muted-foreground truncate">
              {activeCrops.length > 0
                ? activeCrops.map((c) => c.crop_name).join(", ")
                : pick("Add crops in My Farm", "मेरा खेत में फसल जोड़ें")}
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardContent className="p-5 space-y-2">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{t.dashboard.cropHealth}</span>
              <Camera className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="pt-0.5">
              <Badge variant={healthSummary.tone}>{healthSummary.label}</Badge>
            </div>
            <p className="text-xs text-muted-foreground">
              {diseaseScans.length} {pick("saved leaf scan(s)", "सहेजे गए रोग स्कैन")}
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardContent className="p-5 space-y-2">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{t.dashboard.liveWeather}</span>
              <CloudSun className="h-4 w-4 text-amber-500" />
            </div>
            {wxLoading ? (
              <div className="flex items-center gap-2 text-sm text-muted-foreground py-1">
                <Loader2 className="h-4 w-4 animate-spin" />
                {t.common.loading}
              </div>
            ) : weather?.ok ? (
              <>
                <p className="text-2xl font-bold">
                  {Math.round(weather.current.temperature)}°C{" "}
                  <span className="text-sm font-medium text-muted-foreground">
                    • {language === "hi" ? weather.current.conditionHi : weather.current.condition}
                  </span>
                </p>
                <p className="text-xs text-muted-foreground">
                  {weather.alerts.length} {pick("active alert(s)", "सक्रिय अलर्ट")} •{" "}
                  {weather.current.humidity}% RH
                </p>
              </>
            ) : (
              <p className="text-xs text-muted-foreground">
                {pick("Weather feed temporarily unavailable.", "मौसम डेटा अस्थायी रूप से अनुपलब्ध है।")}
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Main Analytics + Recommendations */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Weather Forecast & Alerts */}
        <Card className="glass-card lg:col-span-7">
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-3">
            <div>
              <CardTitle>{t.dashboard.liveWeather} & 7-Day Trend</CardTitle>
              <CardDescription>
                Open-Meteo live telemetry • {profile.district}, {profile.state}
              </CardDescription>
            </div>
            <Link href="/weather">
              <Button variant="outline" size="sm" className="gap-1">
                {t.common.viewAll}
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="space-y-4">
            {weather?.ok ? (
              <>
                <div className="grid grid-cols-3 gap-3 text-xs">
                  <div className="rounded-xl bg-secondary/60 p-3 flex items-center gap-2">
                    <Thermometer className="h-4 w-4 text-amber-600 shrink-0" />
                    <div>
                      <p className="text-muted-foreground">{pick("Temp", "तापमान")}</p>
                      <p className="font-bold">{Math.round(weather.current.temperature)}°C</p>
                    </div>
                  </div>
                  <div className="rounded-xl bg-secondary/60 p-3 flex items-center gap-2">
                    <Droplets className="h-4 w-4 text-sky-600 shrink-0" />
                    <div>
                      <p className="text-muted-foreground">{pick("Humidity", "नमी")}</p>
                      <p className="font-bold">{weather.current.humidity}%</p>
                    </div>
                  </div>
                  <div className="rounded-xl bg-secondary/60 p-3 flex items-center gap-2">
                    <Wind className="h-4 w-4 text-emerald-600 shrink-0" />
                    <div>
                      <p className="text-muted-foreground">{pick("Wind", "हवा")}</p>
                      <p className="font-bold">{Math.round(weather.current.windSpeed)} km/h</p>
                    </div>
                  </div>
                </div>

                <div className="h-52 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={weather.daily.map((d) => ({
                        day: d.date.slice(5),
                        max: Math.round(d.tempMax),
                        rainProb: d.precipitationProb,
                      }))}
                    >
                      <defs>
                        <linearGradient id="tempFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                      <XAxis dataKey="day" fontSize={11} />
                      <YAxis fontSize={11} />
                      <Tooltip />
                      <Area
                        type="monotone"
                        dataKey="max"
                        name={pick("Max °C", "अधिकतम °C")}
                        stroke="#059669"
                        fill="url(#tempFill)"
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                {weather.alerts.length > 0 ? (
                  <div className="space-y-2">
                    {weather.alerts.slice(0, 2).map((a) => (
                      <div
                        key={a.id}
                        className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs"
                      >
                        <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold">
                            {language === "hi" ? a.titleHi : a.title}
                          </p>
                          <p className="text-muted-foreground mt-0.5">
                            {language === "hi" ? a.messageHi : a.message}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : null}
              </>
            ) : (
              <p className="text-sm text-muted-foreground py-8 text-center">
                {wxLoading
                  ? t.common.loading
                  : pick("Unable to load weather chart.", "मौसम चार्ट लोड नहीं हो सका।")}
              </p>
            )}
          </CardContent>
        </Card>

        {/* Today's Farming Recommendations */}
        <Card className="glass-card lg:col-span-5">
          <CardHeader>
            <CardTitle>{t.dashboard.todaysGuidance}</CardTitle>
            <CardDescription>
              {pick(
                "Actionable windows derived from your location's forecast",
                "आपके क्षेत्र के मौसम पर आधारित आज की कृषि सलाह"
              )}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {weather?.recommendations?.map((rec) => (
              <div
                key={rec.category}
                className="rounded-xl border p-3.5 space-y-1 bg-background/60"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold">
                    {language === "hi" ? rec.categoryHi : rec.category}
                  </span>
                  <Badge
                    variant={
                      rec.status === "optimal"
                        ? "default"
                        : rec.status === "caution"
                        ? "amber"
                        : "destructive"
                    }
                  >
                    {rec.status}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {language === "hi" ? rec.adviceHi : rec.advice}
                </p>
              </div>
            ))}

            <div className="pt-2 flex flex-wrap gap-2">
              <Link href="/crop-calendar">
                <Button variant="outline" size="sm" className="gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {t.nav.cropCalendar}
                </Button>
              </Link>
              <Link href="/irrigation">
                <Button variant="outline" size="sm" className="gap-1.5">
                  <Droplets className="h-3.5 w-3.5" />
                  {t.nav.irrigation}
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Access to AI Tools */}
      <div className="space-y-3">
        <h2 className="text-lg font-bold tracking-tight">
          {t.dashboard.quickAiTools}
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {aiQuickLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href}>
                <Card className="glass-card h-full hover:border-emerald-500/40 hover:-translate-y-0.5">
                  <CardContent className="p-4 flex items-center gap-3.5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 shrink-0">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-sm truncate">{item.title}</p>
                      <p className="text-xs text-muted-foreground truncate">
                        {item.desc}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0" />
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Mandi Snapshot & Govt Schemes */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between gap-2">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Store className="h-5 w-5 text-emerald-600" />
                {t.dashboard.mandiSnapshot}
              </CardTitle>
              <CardDescription>
                India AGMARKNET • {profile.state}
              </CardDescription>
            </div>
            <Link href="/mandi-prices">
              <Button variant="outline" size="sm">
                {t.common.viewAll}
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {mandi?.ok && mandi.records.length > 0 ? (
              <div className="space-y-2.5">
                {mandi.records.slice(0, 4).map((r, i) => (
                  <div
                    key={`${r.market}-${r.commodity}-${i}`}
                    className="flex items-center justify-between rounded-xl border p-3 text-xs"
                  >
                    <div>
                      <p className="font-semibold">{r.commodity}</p>
                      <p className="text-muted-foreground">
                        {r.market} • {r.arrival_date}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-emerald-700 dark:text-emerald-300">
                        {formatINR(r.modal_price)}/qtl
                      </p>
                      <p className="text-[11px] text-muted-foreground">Modal</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed p-4 text-xs text-muted-foreground space-y-2">
                <p>
                  {mandi?.message ||
                    pick(
                      "Connect DATA_GOV_API_KEY in .env.local to view live AGMARKNET mandi rates.",
                      "लाइव मंडी भाव देखने के लिए .env.local में DATA_GOV_API_KEY सेट करें।"
                    )}
                </p>
                <Link
                  href="/mandi-prices"
                  className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                >
                  {pick("Open Mandi Tracker", "मंडी ट्रैकर खोलें")}
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between gap-2">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Landmark className="h-5 w-5 text-emerald-600" />
                {t.dashboard.schemeUpdates}
              </CardTitle>
              <CardDescription>
                {pick(
                  "Verified central & state farmer portals",
                  "सत्यापित केंद्र एवं राज्य कृषि योजनाएं"
                )}
              </CardDescription>
            </div>
            <Link href="/schemes">
              <Button variant="outline" size="sm">
                {t.common.viewAll}
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {VERIFIED_GOV_SCHEMES.slice(0, 4).map((s) => (
              <div
                key={s.id}
                className="flex items-center justify-between gap-3 rounded-xl border p-3 text-xs"
              >
                <div className="min-w-0">
                  <p className="font-semibold truncate">
                    {language === "hi" ? s.nameHi : s.name}
                  </p>
                  <p className="text-muted-foreground truncate">
                    {language === "hi" ? s.benefitSummaryHi : s.benefitSummary}
                  </p>
                </div>
                <Badge variant="outline" className="shrink-0">
                  {s.shortCode}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
