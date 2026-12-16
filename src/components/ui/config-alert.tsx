"use client";

import { AlertTriangle, KeyRound, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ConfigAlertProps {
  serviceName: string;
  envKeys: string[];
  configured: boolean;
  description: string;
  docsHint?: string;
}

export function ConfigAlert({
  serviceName,
  envKeys,
  configured,
  description,
  docsHint,
}: ConfigAlertProps) {
  if (configured) {
    return (
      <div className="flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-3 py-2">
        <CheckCircle2 className="h-4 w-4 shrink-0" />
        <span>
          <strong>{serviceName}</strong> is connected and active.
        </span>
      </div>
    );
  }

  return (
    <Card className="border-amber-500/35 bg-amber-50/70 dark:bg-amber-950/30">
      <CardContent className="p-4 sm:p-5 flex flex-col sm:flex-row gap-3 items-start">
        <div className="rounded-xl bg-amber-500/15 p-2.5 text-amber-700 dark:text-amber-300 shrink-0">
          <AlertTriangle className="h-5 w-5" />
        </div>
        <div className="space-y-1.5 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="text-sm font-semibold text-amber-950 dark:text-amber-100">
              {serviceName} — Configuration Required
            </h4>
            <Badge variant="amber">Not Configured</Badge>
          </div>
          <p className="text-xs sm:text-sm text-amber-900/85 dark:text-amber-200/85">
            {description}
          </p>
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <KeyRound className="h-3.5 w-3.5 text-amber-700 dark:text-amber-300" />
            {envKeys.map((k) => (
              <code
                key={k}
                className="rounded-md bg-amber-900/10 dark:bg-amber-200/10 px-2 py-0.5 text-xs font-mono text-amber-950 dark:text-amber-100"
              >
                {k}
              </code>
            ))}
          </div>
          {docsHint ? (
            <p className="text-xs text-amber-800/80 dark:text-amber-300/80 pt-0.5">
              {docsHint}
            </p>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}
