"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Loader2, RefreshCw, Search, Store } from "lucide-react";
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
import { formatINR } from "@/lib/utils";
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

interface MandiRecord {
  state: string;
  district: string;
  market: string;
  commodity: string;
  variety: string;
  grade: string;
  arrival_date: string;
  min_price: number;
  max_price: number;
  modal_price: number;
}

const POPULAR_COMMODITIES = [
  "All",
  "Wheat",
  "Soyabean",
  "Paddy(Dhan)(Common)",
  "Bengal Gram(Gram)(Whole)",
  "Mustard",
  "Maize",
  "Onion",
  "Potato",
  "Tomato",
  "Cotton",
];

export default function MandiPricesPage() {
  const { pick } = useApp();
  const { profile } = useFarmData();

  const [state, setState] = useState(profile.state || "All");
  const [commodity, setCommodity] = useState("All");
  const [marketSearch, setMarketSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [configured, setConfigured] = useState(true);
  const [updatedAt, setUpdatedAt] = useState<string>("");
  const [message, setMessage] = useState<string | null>(null);
  const [records, setRecords] = useState<MandiRecord[]>([]);

  const loadPrices = useCallback(async () => {
    setLoading(true);
    setMessage(null);
    try {
      const params = new URLSearchParams();
      if (state && state !== "All") params.set("state", state);
      if (commodity && commodity !== "All") params.set("commodity", commodity);
      params.set("limit", "60");

      const res = await fetch(`/api/mandi?${params.toString()}`);
      const json = await res.json();
      setConfigured(Boolean(json.configured));
      setUpdatedAt(json.updatedAt || "");
      setRecords(json.records || []);
      if (!json.ok) {
        setMessage(json.message || "Live mandi data unavailable.");
      }
    } catch {
      setMessage("Network error reaching AGMARKNET proxy.");
    } finally {
      setLoading(false);
    }
  }, [commodity, state]);

  useEffect(() => {
    loadPrices();
  }, [loadPrices]);

  const filteredRecords = useMemo(() => {
    const q = marketSearch.trim().toLowerCase();
    if (!q) return records;
    return records.filter(
      (r) =>
        r.market.toLowerCase().includes(q) ||
        r.district.toLowerCase().includes(q) ||
        r.commodity.toLowerCase().includes(q)
    );
  }, [marketSearch, records]);

  const chartData = useMemo(
    () =>
      filteredRecords.slice(0, 10).map((r) => ({
        market: `${r.market.slice(0, 14)} (${r.commodity.slice(0, 8)})`,
        min: r.min_price,
        modal: r.modal_price,
        max: r.max_price,
      })),
    [filteredRecords]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight flex items-center gap-2.5">
            <Store className="h-7 w-7 text-emerald-600" />
            {pick("Live AGMARKNET Mandi Price Tracker", "लाइव मंडी भाव ट्रैकर")}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {pick(
              "Official daily wholesale rates (₹/Quintal) from India's AGMARKNET Open Government Data API.",
              "भारत सरकार के आधिकारिक AGMARKNET डेटा से ताज़ा मंडी भाव (₹/क्विंटल)।"
            )}
          </p>
        </div>

        <Button
          variant="outline"
          onClick={loadPrices}
          disabled={loading}
          className="gap-2 w-fit"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          {pick("Refresh Rates", "भाव ताज़ा करें")}
        </Button>
      </div>

      {!configured ? (
        <ConfigAlert
          serviceName="India AGMARKNET Live Mandi API"
          envKeys={["DATA_GOV_API_KEY"]}
          configured={false}
          description={
            message ||
            pick(
              "Add DATA_GOV_API_KEY in .env.local to fetch live mandi prices. KrishiMitra AI never displays fabricated live prices.",
              "लाइव मंडी भाव देखने के लिए .env.local में DATA_GOV_API_KEY जोड़ें। हम कभी नकली भाव नहीं दिखाते।"
            )
          }
          docsHint="Register at https://data.gov.in/ and generate an API key for resource 9ef84268-d588-465a-a308-a864a43d0070."
        />
      ) : null}

      {/* Filters */}
      <Card className="glass-card">
        <CardContent className="p-4 sm:p-5 grid sm:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <Label>{pick("State", "राज्य")}</Label>
            <NativeSelect
              value={state}
              onChange={(e) => setState(e.target.value)}
            >
              <option value="All">All India</option>
              {INDIA_STATES_DISTRICTS.map((s) => (
                <option key={s.state} value={s.state}>
                  {s.state}
                </option>
              ))}
            </NativeSelect>
          </div>
          <div className="space-y-1.5">
            <Label>{pick("Commodity", "फसल / जिंस")}</Label>
            <NativeSelect
              value={commodity}
              onChange={(e) => setCommodity(e.target.value)}
            >
              {POPULAR_COMMODITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </NativeSelect>
          </div>
          <div className="space-y-1.5">
            <Label>{pick("Filter Mandi / District", "मंडी या जिला खोजें")}</Label>
            <div className="relative">
              <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                className="pl-9"
                placeholder="e.g. Indore, Sehore, Nashik"
                value={marketSearch}
                onChange={(e) => setMarketSearch(e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {loading ? (
        <Card className="glass-card">
          <CardContent className="p-12 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin text-emerald-600" />
            {pick("Querying AGMARKNET...", "मंडी भाव लोड हो रहे हैं...")}
          </CardContent>
        </Card>
      ) : filteredRecords.length === 0 ? (
        <Card className="glass-card">
          <CardContent className="p-8 text-center space-y-2">
            <p className="font-semibold text-sm">
              {pick("No Live Mandi Records Available", "कोई लाइव मंडी रिकॉर्ड उपलब्ध नहीं है")}
            </p>
            <p className="text-xs text-muted-foreground max-w-lg mx-auto">
              {message ||
                pick(
                  "No records matched your selected state/commodity filter, or upstream mandi reporting for today is delayed.",
                  "चुने गए राज्य/फसल के लिए कोई रिकॉर्ड नहीं मिला या आज का डेटा अभी अपडेट नहीं हुआ है।"
                )}
            </p>
          </CardContent>
        </Card>
      ) : (
        <>
          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between gap-2">
              <div>
                <CardTitle className="text-base">
                  {pick("Mandi Price Comparison (₹/Quintal)", "मंडी भाव तुलना (₹/क्विंटल)")}
                </CardTitle>
                <CardDescription>
                  {pick("Latest reported arrival date:", "ताज़ा अपडेट तिथि:")}{" "}
                  {updatedAt || "Latest"}
                </CardDescription>
              </div>
              <Badge>{filteredRecords.length} records</Badge>
            </CardHeader>
            <CardContent className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                  <XAxis dataKey="market" fontSize={10} />
                  <YAxis fontSize={11} />
                  <Tooltip />
                  <Bar dataKey="min" name="Min ₹" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="modal" name="Modal ₹" fill="#059669" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="max" name="Max ₹" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="glass-card overflow-hidden">
            <CardContent className="p-0 overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-muted/70 border-b">
                  <tr>
                    <th className="p-3.5 font-semibold">Commodity</th>
                    <th className="p-3.5 font-semibold">Mandi / District</th>
                    <th className="p-3.5 font-semibold">Variety / Grade</th>
                    <th className="p-3.5 font-semibold">Min (₹/qtl)</th>
                    <th className="p-3.5 font-semibold">Modal (₹/qtl)</th>
                    <th className="p-3.5 font-semibold">Max (₹/qtl)</th>
                    <th className="p-3.5 font-semibold">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {filteredRecords.map((r, idx) => (
                    <tr
                      key={`${r.market}-${r.commodity}-${idx}`}
                      className="hover:bg-secondary/40"
                    >
                      <td className="p-3.5 font-semibold">{r.commodity}</td>
                      <td className="p-3.5">
                        {r.market}
                        <span className="block text-[11px] text-muted-foreground">
                          {r.district}, {r.state}
                        </span>
                      </td>
                      <td className="p-3.5 text-muted-foreground">
                        {r.variety} • {r.grade}
                      </td>
                      <td className="p-3.5 font-mono">{formatINR(r.min_price)}</td>
                      <td className="p-3.5 font-mono font-bold text-emerald-700 dark:text-emerald-300">
                        {formatINR(r.modal_price)}
                      </td>
                      <td className="p-3.5 font-mono">{formatINR(r.max_price)}</td>
                      <td className="p-3.5 text-muted-foreground">
                        {r.arrival_date}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
