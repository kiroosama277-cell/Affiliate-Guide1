"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import type { ReportRow, Lang } from "@/lib/scenes-data";
import { Calendar, Sparkles, BarChart3 } from "lucide-react";

interface Props {
  rows: ReportRow[];
  lang: Lang;
  isMobile: boolean;
}

/** Holographic report table with date range + generate button. */
export function ReportsScene({ rows, lang }: Props) {
  const [generated, setGenerated] = useState(false);
  const [range, setRange] = useState<"7d" | "30d" | "all">("7d");

  const handleGenerate = () => {
    setGenerated(false);
    setTimeout(() => setGenerated(true), 600);
  };

  const cols = lang === "ar"
    ? ["التاريخ", "اللاعبون", "FTD", "العمولة"]
    : ["Date", "Players", "FTD", "Commission"];

  return (
    <div className="relative rounded-3xl glass-strong p-5 sm:p-7 overflow-hidden">
      <div className="absolute inset-0 bg-grid-space opacity-20" />
      <motion.div
        className="absolute -inset-4"
        style={{
          background:
            "radial-gradient(ellipse at top right, oklch(0.65 0.18 195 / 0.15), transparent 70%)",
        }}
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      <div className="relative">
        {/* Date range selector */}
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <div className="flex items-center gap-2 glass rounded-full px-3 py-1.5">
            <Calendar className="w-3.5 h-3.5 text-cyan-300" />
            <span className="text-xs font-bold">
              {lang === "ar" ? "النطاق:" : "Range:"}
            </span>
          </div>
          {[
            { k: "7d", label: lang === "ar" ? "7 أيام" : "7 days" },
            { k: "30d", label: lang === "ar" ? "30 يوم" : "30 days" },
            { k: "all", label: lang === "ar" ? "الكل" : "All" },
          ].map((r) => (
            <button
              key={r.k}
              onClick={() => setRange(r.k as typeof range)}
              className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                range === r.k
                  ? "bg-cyan-500/30 text-cyan-200 border border-cyan-400/60"
                  : "glass hover:bg-white/10"
              }`}
            >
              {r.label}
            </button>
          ))}
          <button
            onClick={handleGenerate}
            className="ms-auto rounded-full px-4 py-1.5 text-xs font-bold text-white flex items-center gap-1.5"
            style={{ background: "linear-gradient(120deg, #06B6D4, #8B5CF6)" }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            {lang === "ar" ? "Generate Report" : "Generate Report"}
          </button>
        </div>

        {/* Holographic table */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl glass overflow-hidden"
        >
          <div className="grid grid-cols-4 bg-white/5 text-[10px] font-bold uppercase tracking-wider px-4 py-2">
            {cols.map((c) => (
              <div key={c} className="text-white/70">{c}</div>
            ))}
          </div>

          {generated ? (
            rows.map((r, i) => (
              <motion.div
                key={r.date}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.12 }}
                className="grid grid-cols-4 px-4 py-3 text-sm border-t border-white/5 items-center"
              >
                <div className="font-semibold">{r.date}</div>
                <div className="text-white/80">{r.players}</div>
                <motion.div
                  className="text-amber-300 font-bold"
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                >
                  {r.ftd}
                </motion.div>
                <div className="text-emerald-300 font-bold">{r.comm}</div>
              </motion.div>
            ))
          ) : (
            <div className="px-4 py-8 text-center text-xs text-white/40">
              {lang === "ar" ? "اضغط Generate Report لعرض البيانات" : "Click Generate Report to see data"}
            </div>
          )}
        </motion.div>

        {/* Mini bar chart preview */}
        {generated && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-4 rounded-2xl glass p-4"
          >
            <div className="flex items-center gap-2 mb-3">
              <BarChart3 className="w-3.5 h-3.5 text-cyan-300" />
              <span className="text-xs font-bold text-cyan-300">
                {lang === "ar" ? "اتجاه اللاعبين" : "Players trend"}
              </span>
            </div>
            <div className="flex items-end justify-between gap-2 h-20">
              {rows.map((r, i) => (
                <motion.div
                  key={i}
                  className="flex-1 rounded-t-md"
                  style={{
                    background: "linear-gradient(180deg, #06B6D4, #8B5CF6)",
                  }}
                  initial={{ height: 0 }}
                  animate={{ height: `${(r.players / 15) * 100}%` }}
                  transition={{ delay: 0.8 + i * 0.1, duration: 0.5 }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
