"use client";

import { useMemo, useState } from "react";
import { CalendarDays, CheckCircle2, Sprout } from "lucide-react";
import { useApp } from "@/components/providers/app-providers";
import { useFarmData } from "@/components/providers/farm-data-provider";
import { CROP_CALENDAR_DATA } from "@/lib/data/agriculture-knowledge";
import { getCurrentIndianSeason } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function CropCalendarPage() {
  const { language, pick } = useApp();
  const { crops } = useFarmData();
  const [seasonFilter, setSeasonFilter] = useState<string>("All");
  const currentSeason = getCurrentIndianSeason();

  const filteredCalendar = useMemo(
    () =>
      CROP_CALENDAR_DATA.filter(
        (c) => seasonFilter === "All" || c.season === seasonFilter
      ),
    [seasonFilter]
  );

  const activeHarvests = useMemo(
    () =>
      crops
        .filter((c) => c.status === "active")
        .map((c) => {
          const target = c.expected_harvest_date
            ? new Date(c.expected_harvest_date).getTime()
            : NaN;
          const daysLeft = Number.isFinite(target)
            ? Math.ceil((target - Date.now()) / (1000 * 60 * 60 * 24))
            : null;
          return { ...c, daysLeft };
        }),
    [crops]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight flex items-center gap-2.5">
            <CalendarDays className="h-7 w-7 text-emerald-600" />
            {pick("Crop Calendar & Harvest Planner", "फसल कैलेंडर व कटाई योजना")}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {pick(
              `Current Indian agricultural season: ${currentSeason}. Plan sowing windows, stage milestones, and harvest readiness.`,
              `वर्तमान भारतीय कृषि मौसम: ${currentSeason}। बुवाई समय, चरणबद्ध कार्य और कटाई तैयारी देखें।`
            )}
          </p>
        </div>
        <Badge>{currentSeason} Season</Badge>
      </div>

      {/* Personal Harvest Readiness */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="text-base">
            {pick("Your Active Crop Harvest Countdown", "आपकी सक्रिय फसलों की कटाई स्थिति")}
          </CardTitle>
          <CardDescription>
            {pick(
              "Synced from your My Farm crop records",
              "मेरा खेत के फसल रिकॉर्ड से स्वचालित रूप से जुड़ा हुआ"
            )}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {activeHarvests.length === 0 ? (
            <p className="text-xs text-muted-foreground">
              {pick(
                "Add active crops in My Farm to track your harvest countdown.",
                "कटाई काउंटडाउन देखने के लिए मेरा खेत में सक्रिय फसल जोड़ें।"
              )}
            </p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeHarvests.map((c) => (
                <div key={c.id} className="rounded-xl border p-4 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm">{c.crop_name}</span>
                    <Badge>{c.season}</Badge>
                  </div>
                  <p className="text-muted-foreground">
                    {pick("Sown:", "बुवाई:")} {c.sowing_date || "—"} •{" "}
                    {pick("Target Harvest:", "लक्ष्य कटाई:")}{" "}
                    {c.expected_harvest_date || "—"}
                  </p>
                  {c.daysLeft !== null ? (
                    <p className="font-semibold text-emerald-700 dark:text-emerald-300">
                      {c.daysLeft > 0
                        ? pick(
                            `${c.daysLeft} days until expected harvest`,
                            `अनुमानित कटाई में ${c.daysLeft} दिन शेष`
                          )
                        : pick(
                            "Harvest window reached — check grain moisture",
                            "कटाई का समय आ गया है — अनाज की नमी जांचें"
                          )}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Seasonal Reference Calendar */}
      <div className="space-y-4">
        <Tabs value={seasonFilter} onValueChange={setSeasonFilter}>
          <TabsList>
            <TabsTrigger value="All">{pick("All Seasons", "सभी मौसम")}</TabsTrigger>
            <TabsTrigger value="Kharif">Kharif</TabsTrigger>
            <TabsTrigger value="Rabi">Rabi</TabsTrigger>
            <TabsTrigger value="Zaid">Zaid</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="grid md:grid-cols-2 gap-5">
          {filteredCalendar.map((item) => (
            <Card key={item.id} className="glass-card">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Sprout className="h-5 w-5 text-emerald-600" />
                    {language === "hi" ? item.nameHi : item.name}
                  </CardTitle>
                  <Badge>{item.season}</Badge>
                </div>
                <CardDescription>
                  {pick("Sowing:", "बुवाई:")} {item.sowingMonths} •{" "}
                  {pick("Harvest:", "कटाई:")} {item.harvestMonths}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-xs">
                <div className="grid grid-cols-3 gap-2 rounded-xl bg-secondary/50 p-3">
                  <div>
                    <p className="text-muted-foreground">{pick("Duration", "अवधि")}</p>
                    <p className="font-semibold">{item.durationDays}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">{pick("Water", "पानी")}</p>
                    <p className="font-semibold">{item.waterMm} mm</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">{pick("Ideal pH", "उपयुक्त pH")}</p>
                    <p className="font-semibold">{item.idealPh}</p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <p className="font-semibold">
                    {pick("Key Stage Milestones", "प्रमुख चरणबद्ध कार्य")}
                  </p>
                  <ul className="space-y-1 text-muted-foreground">
                    {item.keyTasks.map((task) => (
                      <li key={task} className="flex items-start gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
