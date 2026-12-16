"use client";

import { motion } from "framer-motion";
import {
  CloudSun,
  Droplets,
  Leaf,
  ScanLine,
  Sprout,
  TrendingUp,
} from "lucide-react";

export function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-xl select-none">
      {/* Ambient emerald/amber halo */}
      <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-emerald-500/20 via-green-400/10 to-amber-400/20 blur-2xl" />

      <div className="relative rounded-3xl glass-panel p-5 sm:p-6 overflow-hidden">
        {/* Top live telemetry bar */}
        <div className="flex items-center justify-between border-b border-border/70 pb-3.5 mb-5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
              <Sprout className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-tight">
                KrishiMitra Field Twin
              </p>
              <p className="text-[11px] text-muted-foreground">
                Kharif • Rabi • Zaid Intelligence
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            AI + Live Weather
          </span>
        </div>

        {/* Animated SVG Agricultural Landscape & Smart Grid */}
        <div className="relative rounded-2xl bg-gradient-to-b from-emerald-50/90 via-green-50/70 to-amber-50/50 dark:from-emerald-950/70 dark:via-emerald-950/40 dark:to-emerald-900/30 border border-emerald-500/15 p-4 overflow-hidden">
          <svg
            viewBox="0 0 520 270"
            className="w-full h-auto"
            role="img"
            aria-label="Animated smart farming field illustration"
          >
            <defs>
              <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.06" />
              </linearGradient>
              <linearGradient id="hillBack" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#059669" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#047857" stopOpacity="0.45" />
              </linearGradient>
              <linearGradient id="fieldFront" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#065f46" stopOpacity="0.88" />
              </linearGradient>
            </defs>

            <rect width="520" height="270" rx="16" fill="url(#skyGrad)" />

            {/* Sun & orbital weather ring */}
            <motion.g
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <circle cx="430" cy="54" r="24" fill="#fbbf24" fillOpacity="0.85" />
              <circle
                cx="430"
                cy="54"
                r="34"
                stroke="#fbbf24"
                strokeOpacity="0.35"
                strokeWidth="2"
                strokeDasharray="5 5"
                fill="none"
              />
            </motion.g>

            {/* Distant hills */}
            <path
              d="M0 155 Q130 95 270 140 T520 128 L520 270 L0 270 Z"
              fill="url(#hillBack)"
            />

            {/* Cultivated terraced field */}
            <path
              d="M0 185 Q180 140 360 175 T520 165 L520 270 L0 270 Z"
              fill="url(#fieldFront)"
            />

            {/* Precision furrow lines */}
            <path
              d="M25 225 Q180 185 500 205"
              stroke="#a7f3d0"
              strokeOpacity="0.4"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M15 246 Q190 212 505 232"
              stroke="#a7f3d0"
              strokeOpacity="0.35"
              strokeWidth="2"
              fill="none"
            />

            {/* Animated crop sprouts along field */}
            {[85, 165, 245, 325, 405].map((x, idx) => (
              <motion.g
                key={x}
                initial={{ scale: 0.9, opacity: 0.85 }}
                animate={{ y: [0, -3, 0], scale: [0.95, 1.05, 0.95] }}
                transition={{
                  duration: 3 + idx * 0.35,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <line
                  x1={x}
                  y1={208 - (idx % 2) * 8}
                  x2={x}
                  y2={182 - (idx % 2) * 8}
                  stroke="#ecfdf5"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d={`M${x} ${192 - (idx % 2) * 8} Q${x - 14} ${
                    180 - (idx % 2) * 8
                  } ${x - 16} ${194 - (idx % 2) * 8} Q${x - 6} ${
                    198 - (idx % 2) * 8
                  } ${x} ${192 - (idx % 2) * 8}`}
                  fill="#6ee7b7"
                />
                <path
                  d={`M${x} ${188 - (idx % 2) * 8} Q${x + 14} ${
                    176 - (idx % 2) * 8
                  } ${x + 16} ${190 - (idx % 2) * 8} Q${x + 6} ${
                    194 - (idx % 2) * 8
                  } ${x} ${188 - (idx % 2) * 8}`}
                  fill="#a7f3d0"
                />
              </motion.g>
            ))}

            {/* AI Scan laser beam */}
            <motion.line
              x1="150"
              x2="265"
              y1="145"
              y2="145"
              stroke="#34d399"
              strokeWidth="2"
              strokeDasharray="4 3"
              animate={{ y1: [130, 210, 130], y2: [130, 210, 130] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
          </svg>

          {/* Floating telemetry chips inside visual frame */}
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-3 left-3 rounded-xl bg-white/90 dark:bg-emerald-950/90 border border-emerald-500/20 px-3 py-2 shadow-sm backdrop-blur-md"
          >
            <div className="flex items-center gap-2">
              <CloudSun className="h-4 w-4 text-amber-500" />
              <div className="text-[11px]">
                <p className="font-semibold">Open-Meteo</p>
                <p className="text-muted-foreground">7-Day Agri Alerts</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.4,
            }}
            className="absolute bottom-3 right-3 rounded-xl bg-white/90 dark:bg-emerald-950/90 border border-emerald-500/20 px-3 py-2 shadow-sm backdrop-blur-md"
          >
            <div className="flex items-center gap-2">
              <ScanLine className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <div className="text-[11px]">
                <p className="font-semibold">Gemini Vision</p>
                <p className="text-muted-foreground">Leaf Diagnosis</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom feature metrics preview */}
        <div className="grid grid-cols-3 gap-2.5 mt-4">
          <div className="rounded-xl bg-secondary/70 p-2.5 border border-border/60">
            <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
              <Leaf className="h-3.5 w-3.5" />
              <span>AI Chat</span>
            </div>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              EN / हिन्दी / Hinglish
            </p>
          </div>
          <div className="rounded-xl bg-secondary/70 p-2.5 border border-border/60">
            <div className="flex items-center gap-1.5 text-sky-700 dark:text-sky-300 text-xs font-semibold">
              <Droplets className="h-3.5 w-3.5" />
              <span>ET₀ Irrigation</span>
            </div>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              Rain-aware water plan
            </p>
          </div>
          <div className="rounded-xl bg-secondary/70 p-2.5 border border-border/60">
            <div className="flex items-center gap-1.5 text-amber-700 dark:text-amber-300 text-xs font-semibold">
              <TrendingUp className="h-3.5 w-3.5" />
              <span>AGMARKNET</span>
            </div>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              Live mandi comparator
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
