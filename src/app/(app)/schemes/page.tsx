"use client";

import { useMemo, useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  Landmark,
  Search,
} from "lucide-react";
import { useApp } from "@/components/providers/app-providers";
import { GovScheme, VERIFIED_GOV_SCHEMES } from "@/lib/data/schemes";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/select";

export default function SchemesPage() {
  const { language, pick } = useApp();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [level, setLevel] = useState("All");
  const [selected, setSelected] = useState<GovScheme | null>(null);

  const categories = [
    "All",
    "Income Support",
    "Crop Insurance",
    "Credit & Finance",
    "Soil & Irrigation",
    "Market & Infrastructure",
    "Organic Farming",
  ];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return VERIFIED_GOV_SCHEMES.filter((s) => {
      if (category !== "All" && s.category !== category) return false;
      if (level !== "All" && s.level !== level) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.nameHi.toLowerCase().includes(q) ||
        s.shortCode.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
      );
    });
  }, [category, level, search]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight flex items-center gap-2.5">
          <Landmark className="h-7 w-7 text-emerald-600" />
          {pick("Government Agricultural Schemes", "सरकारी कृषि योजनाएं")}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          {pick(
            "Verified central and state portals with eligibility criteria, required documents, and step-by-step application guides.",
            "पात्रता, आवश्यक दस्तावेज़, आवेदन प्रक्रिया और आधिकारिक सरकारी लिंक सहित सत्यापित योजनाएं।"
          )}
        </p>
      </div>

      <Card className="glass-card">
        <CardContent className="p-4 grid sm:grid-cols-3 gap-3">
          <div className="relative">
            <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              className="pl-9"
              placeholder={pick(
                "Search PM-KISAN, PMFBY, KCC...",
                "योजना खोजें..."
              )}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <NativeSelect
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </NativeSelect>
          <NativeSelect value={level} onChange={(e) => setLevel(e.target.value)}>
            <option value="All">{pick("All Levels", "सभी स्तर")}</option>
            <option value="Central">{pick("Central Govt", "केंद्र सरकार")}</option>
            <option value="State">{pick("State Govt", "राज्य सरकार")}</option>
          </NativeSelect>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-5">
        {filtered.map((s) => (
          <Card key={s.id} className="glass-card flex flex-col justify-between">
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge>{s.shortCode}</Badge>
                <div className="flex items-center gap-1.5">
                  <Badge variant="outline">{s.category}</Badge>
                  <Badge variant="secondary">{s.stateScope}</Badge>
                </div>
              </div>
              <CardTitle className="pt-2 text-lg">
                {language === "hi" ? s.nameHi : s.name}
              </CardTitle>
              <CardDescription>
                {language === "hi" ? s.benefitSummaryHi : s.benefitSummary}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-xs text-muted-foreground leading-relaxed">
                {language === "hi" ? s.descriptionHi : s.description}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border/60">
                <span className="text-[11px] text-muted-foreground">
                  {pick("Verified:", "सत्यापित:")} {s.lastVerifiedDate}
                </span>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelected(s)}
                  >
                    {pick("Eligibility & Docs", "पात्रता व दस्तावेज़")}
                  </Button>
                  <a
                    href={s.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button size="sm" className="gap-1.5">
                      {pick("Official Portal", "आधिकारिक पोर्टल")}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Button>
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={Boolean(selected)} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-2xl">
          {selected ? (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 mb-1">
                  <Badge>{selected.shortCode}</Badge>
                  <Badge variant="outline">
                    Verified: {selected.lastVerifiedDate}
                  </Badge>
                </div>
                <DialogTitle>
                  {language === "hi" ? selected.nameHi : selected.name}
                </DialogTitle>
                <DialogDescription>
                  {language === "hi"
                    ? selected.benefitSummaryHi
                    : selected.benefitSummary}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 text-xs pt-2">
                <div className="space-y-1.5">
                  <p className="font-bold text-sm flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    {pick("Eligibility Criteria", "पात्रता मानदंड")}
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                    {(language === "hi"
                      ? selected.eligibilityHi
                      : selected.eligibility
                    ).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-1.5">
                  <p className="font-bold text-sm flex items-center gap-1.5">
                    <FileCheck2 className="h-4 w-4 text-emerald-600" />
                    {pick("Required Documents", "आवश्यक दस्तावेज़")}
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                    {(language === "hi"
                      ? selected.documentsHi
                      : selected.documents
                    ).map((doc) => (
                      <li key={doc}>{doc}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-1.5">
                  <p className="font-bold text-sm">
                    {pick("Application Steps", "आवेदन प्रक्रिया")}
                  </p>
                  <ol className="list-decimal pl-5 space-y-1 text-muted-foreground">
                    {(language === "hi"
                      ? selected.applicationStepsHi
                      : selected.applicationSteps
                    ).map((st) => (
                      <li key={st}>{st}</li>
                    ))}
                  </ol>
                </div>

                <div className="pt-2 flex justify-end">
                  <a
                    href={selected.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button className="gap-2">
                      {pick("Apply on", "आधिकारिक साइट:")}{" "}
                      {selected.officialPortalLabel}
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </a>
                </div>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
