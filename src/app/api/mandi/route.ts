import { NextRequest, NextResponse } from "next/server";
import { isMandiApiConfigured } from "@/lib/supabase/config";

// Official AGMARKNET Daily Commodity Market Prices resource on data.gov.in
const AGMARKNET_RESOURCE_ID = "9ef84268-d588-465a-a308-a864a43d0070";

export interface MandiPriceRecord {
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

export async function GET(request: NextRequest) {
  if (!isMandiApiConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        source: "India AGMARKNET (data.gov.in)",
        message:
          "Live Mandi API key (DATA_GOV_API_KEY) is not configured. Add a free Open Government Data India API key to display real-time AGMARKNET mandi rates.",
        records: [],
      },
      { status: 200 }
    );
  }

  try {
    const { searchParams } = new URL(request.url);
    const state = searchParams.get("state")?.trim();
    const commodity = searchParams.get("commodity")?.trim();
    const market = searchParams.get("market")?.trim();
    const limit = Math.min(
      Math.max(Number(searchParams.get("limit") || "50"), 1),
      200
    );

    const apiKey = process.env.DATA_GOV_API_KEY!.trim();
    const url = new URL(
      `https://api.data.gov.in/resource/${AGMARKNET_RESOURCE_ID}`
    );
    url.searchParams.set("api-key", apiKey);
    url.searchParams.set("format", "json");
    url.searchParams.set("limit", String(limit));

    if (state && state !== "All") {
      url.searchParams.set("filters[state]", state);
    }
    if (commodity && commodity !== "All") {
      url.searchParams.set("filters[commodity]", commodity);
    }
    if (market) {
      url.searchParams.set("filters[market]", market);
    }

    const upstream = await fetch(url.toString(), {
      next: { revalidate: 1800 },
    });

    if (!upstream.ok) {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          source: "India AGMARKNET (data.gov.in)",
          message: `AGMARKNET upstream returned HTTP ${upstream.status}. Live mandi data may be temporarily delayed or rate-limited.`,
          records: [],
        },
        { status: 502 }
      );
    }

    const payload = (await upstream.json()) as {
      updated_date?: string;
      total?: number;
      records?: Array<Record<string, string | number>>;
    };

    const records: MandiPriceRecord[] = (payload.records || []).map((r) => ({
      state: String(r.state || ""),
      district: String(r.district || ""),
      market: String(r.market || ""),
      commodity: String(r.commodity || ""),
      variety: String(r.variety || "Standard"),
      grade: String(r.grade || "FAQ"),
      arrival_date: String(r.arrival_date || ""),
      min_price: Number(r.min_price || 0),
      max_price: Number(r.max_price || 0),
      modal_price: Number(r.modal_price || 0),
    }));

    return NextResponse.json({
      ok: true,
      configured: true,
      source: "India AGMARKNET (data.gov.in)",
      updatedAt:
        payload.updated_date ||
        records[0]?.arrival_date ||
        new Date().toISOString().slice(0, 10),
      total: Number(payload.total ?? records.length),
      records,
    });
  } catch (err) {
    console.error("Mandi API error:", err);
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        source: "India AGMARKNET (data.gov.in)",
        message:
          "Failed to reach AGMARKNET API. Please try again shortly.",
        records: [],
      },
      { status: 500 }
    );
  }
}
