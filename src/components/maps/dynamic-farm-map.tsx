"use client";

import dynamic from "next/dynamic";
import type { MapMarkerPoint } from "./farm-map";

const DynamicFarmMapInner = dynamic(() => import("./farm-map"), {
  ssr: false,
  loading: () => (
    <div className="h-72 w-full rounded-2xl border bg-muted/50 flex items-center justify-center text-xs text-muted-foreground">
      Loading interactive farm map...
    </div>
  ),
});

export function DynamicFarmMap({
  center,
  zoom = 10,
  markers = [],
  heightClass = "h-72",
}: {
  center: [number, number];
  zoom?: number;
  markers?: MapMarkerPoint[];
  heightClass?: string;
}) {
  return (
    <DynamicFarmMapInner
      center={center}
      zoom={zoom}
      markers={markers}
      heightClass={heightClass}
    />
  );
}
