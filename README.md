# KrishiMitra AI — Smart Precision Agriculture Platform

**KrishiMitra AI** is a full-stack, bilingual (English & हिन्दी) AI-powered smart agriculture platform built with **Next.js App Router, TypeScript, Tailwind CSS, Shadcn UI, Framer Motion, Recharts, React Leaflet, Supabase (Auth + PostgreSQL RLS), Google Gemini API, Open-Meteo, and India AGMARKNET**.

---

## Core Modules & Pages

| Route | Module | Description |
| :--- | :--- | :--- |
| `/` | Landing Page | Animated field hero, feature bento, interactive AI tabs, benefits, sample testimonials, FAQ |
| `/login`, `/register`, `/forgot-password`, `/reset-password` | Authentication | Supabase Auth + explicit Demo Preview Mode when Supabase keys are not yet configured |
| `/dashboard` | Farmer Dashboard | Live Open-Meteo weather, real farm KPIs, crop health summary, mandi snapshot, quick AI links |
| `/assistant` | AI Chat & Voice Assistant | Gemini-powered chat in English, हिन्दी & Hinglish, conversation history, voice input & TTS |
| `/disease-detection` | Crop Disease Detection | Leaf upload & mobile camera capture, Gemini Vision screening with honest uncertainty notices |
| `/crop-recommendation` | Smart Crop Advisor | District, soil pH/NPK, irrigation & season matching with profitability assumptions |
| `/fertilizer-advisor` | Smart Fertilizer Advisor | Soil nutrient analysis & Soil Health Card / PDF upload with safety precautions |
| `/weather` | Live Weather & Alerts | 7-day Open-Meteo forecast, ET₀, rain probability charts, spraying windows & Leaflet map |
| `/mandi-prices` | Live Mandi Price Tracker | Official India AGMARKNET (`data.gov.in`) market prices, min/modal/max & comparison chart |
| `/schemes` | Government Schemes | Verified PM-KISAN, PMFBY, KCC, Soil Health Card, PMKSY, e-NAM, PKVY, AIF & SMAM |
| `/irrigation` | Smart Irrigation Advisor | Crop-stage Kc + Open-Meteo ET₀ + rain-adjusted 7-day irrigation schedule |
| `/my-farm` | My Farm & Plots | Multi-plot CRUD, interactive React Leaflet farm map, active crops, activities & saved plans |
| `/crop-calendar` | Crop Calendar & Harvest | Kharif/Rabi/Zaid reference calendar + personal active crop harvest countdown |
| `/expenses` | Expense & Revenue Tracker | Farm input costs vs harvest income ledger, category chart & CSV export |
| `/knowledge` | Knowledge Library | Practical guides (Soil Sampling, IPM, Micro-Irrigation, Storage) & official agri portals |
| `/profile` | Profile, Settings & Reports | Farmer profile editor, EN/HI & Light/Dark toggles, integration health & JSON/PDF export |

---

## Setup Instructions

### 1. Prerequisites
- **Node.js 20+ or 22+ LTS** and `npm`

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Copy `.env.example` to `.env.local` and fill in your credentials:
```bash
cp .env.example .env.local
```

Required / optional environment variables:
- `NEXT_PUBLIC_APP_URL` — e.g. `http://localhost:3000`
- `NEXT_PUBLIC_SUPABASE_URL` — Your Supabase Project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Your Supabase Anon / Publishable key
- `GEMINI_API_KEY` — Server-side Google Gemini API key (from [Google AI Studio](https://aistudio.google.com/apikey))
- `GEMINI_MODEL` — Defaults to `gemini-2.5-flash`
- `DATA_GOV_API_KEY` — Free API key from [data.gov.in](https://data.gov.in/) for AGMARKNET resource `9ef84268-d588-465a-a308-a864a43d0070`

> **Note:** Open-Meteo live weather works immediately with zero API key. If Supabase, Gemini, or AGMARKNET keys are omitted, the platform displays clear configuration status banners and never fabricates live mandi prices, weather, or AI results.

### 4. Configure Supabase Database & Row Level Security
1. Open your Supabase project -> **SQL Editor**.
2. Paste and execute the full contents of [`supabase/schema.sql`](./supabase/schema.sql).
3. This creates `farmer_profiles`, `farms`, `crops`, `disease_scans`, `ai_conversations`, `ai_messages`, `saved_recommendations`, `farming_activities`, `farming_expenses`, and `notifications`, along with strict `auth.uid()` RLS policies and the `handle_new_user` signup trigger.

### 5. Run Development & Production Builds
```bash
npm run dev
```
Type-check & build:
```bash
npm run typecheck
npm run build
npm run start
```

---

## Agricultural Safety Disclaimer
KrishiMitra AI provides decision-support guidance only. Always verify chemical dosages, pesticide selection, and insurance/scheme deadlines with your local **Krishi Vigyan Kendra (KVK)** or certified agronomist.
