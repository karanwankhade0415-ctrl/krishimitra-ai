"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  CloudRain,
  CloudSun,
  Compass,
  Droplets,
  Loader2,
  MapPin,
  Search,
  Thermometer,
  Wind,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useApp } from "@/components/providers/app-providers";
import { useFarmData } from "@/components/providers/farm-data-provider";
import { INDIA_STATES_DISTRICTS } from "@/lib/data/india-locations";
import { DynamicFarmMap } from "@/components/maps/dynamic-farm-map";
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
import { NativeSelect } from "@/components/ui/select";

interface WeatherApiResponse {
  ok: boolean;
  source: string;
  location: { name: string; latitude: number; longitude: number };
  current: {
    time: string;
    temperature: number;
    feelsLike: number;
    humidity: number;
    precipitation: number;
    windSpeed: number;
    windDirection: number;
    pressure: number;
    cloudCover: number;
    condition: string;
    conditionHi: string;
  };
  daily: Array<{
    date: string;
    condition: string;
    conditionHi: string;
    tempMax: number;
    tempMin: number;
    precipitationSum: number;
    precipitationProb: number;
    windMax: number;
    uvMax: number;
    et0Mm: number;
  }>;
  hourly: Array<{
    time: string;
    temp: number;
    humidity: number;
    rainProb: number;
    rainMm: number;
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

export default function WeatherPage() {
  const { language, pick } = useApp();
  const { profile } = useFarmData();

  const [state, setState] = useState(profile.state || "Madhya Pradesh");
  const [district, setDistrict] = useState(profile.district || "Indore");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [data, setData] = useState<WeatherApiResponse | null>(null);

  const districts = useMemo(
    () =>
      INDIA_STATES_DISTRICTS.find((s) => s.state === state)?.districts || [],
    [state]
  );

  const fetchWeather = useCallback(async (url: string) => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch(url);
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setErrorMsg(json.error || "Unable to load live weather.");
        return;
      }
      setData(json);
    } catch {
      setErrorMsg("Network error fetching Open-Meteo weather.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchWeather(
      `/api/weather?state=${encodeURIComponent(state)}&district=${encodeURIComponent(
        district
      )}`
    );
  }, [district, fetchWeather, state]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    fetchWeather(`/api/weather?query=${encodeURIComponent(searchQuery.trim())}`);
  };

  const handleUseGps = () => {
    if (!navigator.geolocation) {
      setErrorMsg("Geolocation is not supported in your browser.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        fetchWeather(
          `/api/weather?lat=${pos.coords.latitude}&lon=${pos.coords.longitude}`
        );
      },
      () => {
        setErrorMsg("Location permission denied or unavailable.");
      }
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight flex items-center gap-2.5">
            <CloudSun className="h-7 w-7 text-amber-500" />
            {pick("Live Weather & Farming Alerts", "लाइव मौसम और कृषि अलर्ट")}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {pick(
              "7-day Open-Meteo forecast, rain probability, wind spraying windows, and location map.",
              "7-दिन का लाइव पूर्वानुमान, बारिश की संभावना, छिड़काव विंडो और मानचित्र।"
            )}
          </p>
        </div>

        <form
          onSubmit={handleSearch}
          className="flex flex-wrap items-center gap-2"
        >
          <NativeSelect
            className="w-40"
            value={state}
            onChange={(e) => {
              setState(e.target.value);
              const first =
                INDIA_STATES_DISTRICTS.find((s) => s.state === e.target.value)
                  ?.districts[0]?.name || "";
              setDistrict(first);
            }}
          >
            {INDIA_STATES_DISTRICTS.map((s) => (
              <option key={s.state} value={s.state}>
                {language === "hi" ? s.stateHi : s.state}
              </option>
            ))}
          </NativeSelect>
          <NativeSelect
            className="w-36"
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
          >
            {districts.map((d) => (
              <option key={d.name} value={d.name}>
                {language === "hi" ? d.nameHi : d.name}
              </option>
            ))}
          </NativeSelect>
          <div className="flex items-center gap-1.5">
            <Input
              placeholder={pick("Search town/city...", "शहर/गांव खोजें...")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-40"
            />
            <Button type="submit" size="icon" variant="outline" aria-label="Search city">
              <Search className="h-4 w-4" />
            </Button>
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={handleUseGps}
            className="gap-1.5"
          >
            <MapPin className="h-3.5 w-3.5" />
            GPS
          </Button>
        </form>
      </div>

      {errorMsg ? (
        <div className="rounded-xl border border-red-300 bg-red-50 p-4 text-xs text-red-800 dark:border-red-900 dark:bg-red-950/50 dark:text-red-200">
          {errorMsg}
        </div>
      ) : null}

      {loading && !data ? (
        <Card className="glass-card">
          <CardContent className="p-12 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin text-emerald-600" />
            {pick("Fetching live Open-Meteo telemetry...", "लाइव मौसम डेटा लोड हो रहा है...")}
          </CardContent>
        </Card>
      ) : data ? (
        <>
          {/* Current Weather Hero + Map */}
          <div className="grid lg:grid-cols-12 gap-6">
            <Card className="glass-card lg:col-span-7">
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <CardTitle>{data.location.name}</CardTitle>
                    <CardDescription>{data.source}</CardDescription>
                  </div>
                  <Badge>
                    {language === "hi"
                      ? data.current.conditionHi
                      : data.current.condition}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="flex items-baseline gap-4">
                  <span className="text-5xl font-extrabold tracking-tight">
                    {Math.round(data.current.temperature)}°C
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {pick("Feels like", "महसूस तापमान")}{" "}
                    {Math.round(data.current.feelsLike)}°C
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="rounded-xl bg-secondary/60 p-3">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Droplets className="h-3.5 w-3.5 text-sky-600" />
                      {pick("Humidity", "नमी")}
                    </div>
                    <p className="text-base font-bold mt-1">
                      {data.current.humidity}%
                    </p>
                  </div>
                  <div className="rounded-xl bg-secondary/60 p-3">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Wind className="h-3.5 w-3.5 text-emerald-600" />
                      {pick("Wind", "हवा")}
                    </div>
                    <p className="text-base font-bold mt-1">
                      {Math.round(data.current.windSpeed)} km/h
                    </p>
                  </div>
                  <div className="rounded-xl bg-secondary/60 p-3">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <CloudRain className="h-3.5 w-3.5 text-indigo-600" />
                      {pick("Rain Now", "वर्तमान बारिश")}
                    </div>
                    <p className="text-base font-bold mt-1">
                      {data.current.precipitation} mm
                    </p>
                  </div>
                  <div className="rounded-xl bg-secondary/60 p-3">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Compass className="h-3.5 w-3.5 text-amber-600" />
                      {pick("Pressure", "दबाव")}
                    </div>
                    <p className="text-base font-bold mt-1">
                      {Math.round(data.current.pressure)} hPa
                    </p>
                  </div>
                </div>

                {/* Alerts */}
                {data.alerts.length > 0 ? (
                  <div className="space-y-2">
                    {data.alerts.map((a) => (
                      <div
                        key={a.id}
                        className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3 flex items-start gap-2.5 text-xs"
                      >
                        <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold">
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
              </CardContent>
            </Card>

            <Card className="glass-card lg:col-span-5">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">
                  {pick("Weather Station Map", "मौसम स्थान मानचित्र")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <DynamicFarmMap
                  center={[data.location.latitude, data.location.longitude]}
                  zoom={10}
                  markers={[
                    {
                      id: "wx-loc",
                      label: data.location.name,
                      subtitle: `${Math.round(data.current.temperature)}°C • ${
                        data.current.condition
                      }`,
                      lat: data.location.latitude,
                      lon: data.location.longitude,
                    },
                  ]}
                  heightClass="h-72"
                />
              </CardContent>
            </Card>
          </div>

          {/* Hourly Rain Probability Chart + Farming Advisories */}
          <div className="grid lg:grid-cols-12 gap-6">
            <Card className="glass-card lg:col-span-7">
              <CardHeader>
                <CardTitle className="text-base">
                  {pick(
                    "Next 24 Hours — Rain Probability (%) & Temperature",
                    "अगले 24 घंटे — बारिश की संभावना (%) व तापमान"
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={data.hourly.map((h) => ({
                      hour: h.time.slice(11, 16),
                      rainProb: h.rainProb,
                      temp: Math.round(h.temp),
                    }))}
                  >
                    <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                    <XAxis dataKey="hour" fontSize={10} />
                    <YAxis fontSize={11} />
                    <Tooltip />
                    <Bar
                      dataKey="rainProb"
                      name={pick("Rain Prob %", "वर्षा %")}
                      fill="#0ea5e9"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="glass-card lg:col-span-5">
              <CardHeader>
                <CardTitle className="text-base">
                  {pick("Field Activity Windows", "कृषि कार्य सलाह")}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {data.recommendations.map((r) => (
                  <div key={r.category} className="rounded-xl border p-3 text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold">
                        {language === "hi" ? r.categoryHi : r.category}
                      </span>
                      <Badge
                        variant={
                          r.status === "optimal"
                            ? "default"
                            : r.status === "caution"
                            ? "amber"
                            : "destructive"
                        }
                      >
                        {r.status}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground">
                      {language === "hi" ? r.adviceHi : r.advice}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* 7-Day Forecast Grid */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Thermometer className="h-4 w-4 text-emerald-600" />
                {pick("7-Day Agricultural Forecast", "7-दिन का कृषि पूर्वानुमान")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                {data.daily.map((d) => (
                  <div
                    key={d.date}
                    className="rounded-xl border p-3 text-xs space-y-1.5 bg-background/60"
                  >
                    <p className="font-bold">{d.date}</p>
                    <p className="text-muted-foreground truncate">
                      {language === "hi" ? d.conditionHi : d.condition}
                    </p>
                    <p className="text-sm font-bold">
                      {Math.round(d.tempMax)}° / {Math.round(d.tempMin)}°C
                    </p>
                    <p className="text-sky-600 dark:text-sky-400">
                      💧 {d.precipitationProb}% ({d.precipitationSum.toFixed(1)}mm)
                    </p>
                    <p className="text-muted-foreground">
                      ET₀: {d.et0Mm.toFixed(1)} mm
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </>
      ) : null}
    </div>
  );
}
