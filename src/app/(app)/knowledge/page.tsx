"use client";

import { useMemo, useState } from "react";
import { BookOpen, ExternalLink, Newspaper, Search } from "lucide-react";
import { useApp } from "@/components/providers/app-providers";
import { KNOWLEDGE_LIBRARY } from "@/lib/data/agriculture-knowledge";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const OFFICIAL_AGRI_UPDATES = [
  {
    title: "Ministry of Agriculture & Farmers Welfare — Press & Releases",
    titleHi: "कृषि एवं किसान कल्याण मंत्रालय — आधिकारिक सूचनाएं",
    source: "agricoop.nic.in / pib.gov.in",
    url: "https://pib.gov.in/",
  },
  {
    title: "ICAR — Indian Council of Agricultural Research Advisories",
    titleHi: "ICAR — भारतीय कृषि अनुसंधान परिषद सलाह",
    source: "icar.org.in",
    url: "https://icar.org.in/",
  },
  {
    title: "IMD Agromet Advisories (India Meteorological Department)",
    titleHi: "भारत मौसम विज्ञान विभाग — कृषि मौसम सलाह",
    source: "mausam.imd.gov.in",
    url: "https://mausam.imd.gov.in/",
  },
  {
    title: "mKisan Farmer SMS & Kisan Call Centre (1800-180-1551)",
    titleHi: "एम-किसान एवं किसान कॉल सेंटर (1800-180-1551)",
    source: "mkisan.gov.in",
    url: "https://mkisan.gov.in/",
  },
];

export default function KnowledgePage() {
  const { language, pick } = useApp();
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return KNOWLEDGE_LIBRARY;
    return KNOWLEDGE_LIBRARY.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.titleHi.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q)
    );
  }, [search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight flex items-center gap-2.5">
            <BookOpen className="h-7 w-7 text-emerald-600" />
            {pick("Farming Knowledge Library & Official Updates", "कृषि ज्ञान पुस्तकालय एवं समाचार स्रोत")}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {pick(
              "Practical field guides on soil sampling, IPM, irrigation efficiency, grain storage, and verified official agricultural bulletins.",
              "मिट्टी नमूना, एकीकृत कीट प्रबंधन, सिंचाई, अनाज भंडारण और आधिकारिक कृषि समाचार पोर्टल।"
            )}
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder={pick("Search guides...", "गाइड खोजें...")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {filtered.map((art) => (
          <Card key={art.id} className="glass-card">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <Badge>{language === "hi" ? art.categoryHi : art.category}</Badge>
                <span className="text-xs text-muted-foreground">
                  {art.readMinutes} min read
                </span>
              </div>
              <CardTitle className="pt-2 text-lg">
                {language === "hi" ? art.titleHi : art.title}
              </CardTitle>
              <CardDescription>
                {language === "hi" ? art.summaryHi : art.summary}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc pl-4 space-y-1.5 text-xs text-muted-foreground leading-relaxed">
                {(language === "hi" ? art.bulletsHi : art.bullets).map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Official Agricultural News & Advisory Portals */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Newspaper className="h-5 w-5 text-emerald-600" />
            {pick("Verified Official Agricultural News & Bulletins", "आधिकारिक कृषि समाचार एवं बुलेटिन")}
          </CardTitle>
          <CardDescription>
            {pick(
              "Direct links to government agricultural bulletins and helpline resources.",
              "सरकारी कृषि बुलेटिन और हेल्पलाइन पोर्टलों के सीधे लिंक।"
            )}
          </CardDescription>
        </CardHeader>
        <CardContent className="grid sm:grid-cols-2 gap-3">
          {OFFICIAL_AGRI_UPDATES.map((item) => (
            <a
              key={item.url}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border p-3.5 flex items-center justify-between gap-3 hover:bg-secondary/50 transition-colors"
            >
              <div className="min-w-0">
                <p className="text-xs font-bold truncate">
                  {language === "hi" ? item.titleHi : item.title}
                </p>
                <p className="text-[11px] text-muted-foreground">{item.source}</p>
              </div>
              <ExternalLink className="h-4 w-4 text-emerald-600 shrink-0" />
            </a>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
