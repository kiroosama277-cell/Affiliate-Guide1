"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import type { Lang } from "@/lib/topics-data";
import {
  BrowserMockup,
  DashboardMockup,
  GlowPulse,
  AnimatedCounter,
} from "@/components/scene-primitives";

type P = { topicColor: string; lang: Lang };

/* ===== Scene 1: dashboard → Player Report glows ===== */
export function OpenReport({ topicColor, lang }: P) {
  const [glow, setGlow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setGlow(true), 500);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="w-full max-w-2xl mx-auto">
      <BrowserMockup url="affiliate.dashboard.com" topicColor={glow ? topicColor : undefined} glowing={glow}>
        <DashboardMockup activeItem="Dashboard" glowItem={glow ? "Reports" : undefined} topicColor={topicColor}>
          <div className="space-y-3">
            <div className="text-[10px] uppercase tracking-wider text-zinc-500">
              {lang === "ar" ? "اختر نوع التقرير" : "Pick report type"}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: lang === "ar" ? "تقرير اللاعبين" : "Player Report", icon: "👥", active: true },
                { label: lang === "ar" ? "تقرير العمولة" : "Commission Report", icon: "💰", active: false },
                { label: lang === "ar" ? "تقرير FTD" : "FTD Report", icon: "📈", active: false },
                { label: lang === "ar" ? "تقرير المالية" : "Finance Report", icon: "📊", active: false },
              ].map((r, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="relative rounded-lg glass p-3 flex items-center gap-2"
                  style={r.active && glow ? {
                    background: `${topicColor}15`,
                    boxShadow: `0 0 24px ${topicColor}50, inset 0 0 0 1px ${topicColor}60`,
                  } : undefined}
                >
                  <span className="text-base">{r.icon}</span>
                  <span className="text-[10px] font-medium" style={r.active && glow ? { color: topicColor } : undefined}>
                    {r.label}
                  </span>
                  {r.active && glow && (
                    <motion.div
                      className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full"
                      style={{ background: topicColor }}
                      animate={{ opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </DashboardMockup>
      </BrowserMockup>
    </div>
  );
}

/* ===== Scene 2: calendar opens → date picked → Generate clicked ===== */
export function DateRange({ topicColor, lang }: P) {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    const timers = [400, 1200, 2200].map((t, i) => setTimeout(() => setPhase(i + 1), t));
    return () => timers.forEach(clearTimeout);
  }, []);

  const days = Array.from({ length: 30 }).map((_, i) => i + 1);

  return (
    <div className="w-full max-w-md mx-auto">
      <BrowserMockup url="affiliate.dashboard.com/reports">
        <div className="p-4 sm:p-5">
          <div className="text-xs font-bold mb-3">
            {lang === "ar" ? "تقرير اللاعبين" : "Player Report"}
          </div>

          {/* Date range picker */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-lg glass p-3 mb-3"
          >
            <div className="text-[10px] uppercase tracking-wider text-zinc-500 mb-2">
              {lang === "ar" ? "النطاق الزمني" : "Date range"}
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 rounded-md bg-white/[0.04] px-2 py-1.5 text-[10px] font-mono">
                2026-06-01
              </div>
              <span className="text-zinc-500 text-xs">→</span>
              <div
                className="flex-1 rounded-md px-2 py-1.5 text-[10px] font-mono"
                style={phase >= 1 ? {
                  background: `${topicColor}20`,
                  color: topicColor,
                  boxShadow: `inset 0 0 0 1px ${topicColor}40`,
                } : { background: "rgba(255,255,255,0.04)" }}
              >
                {phase >= 1 ? "2026-06-15" : "—"}
              </div>
            </div>
          </motion.div>

          {/* Mini calendar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="rounded-lg glass p-3 mb-3"
          >
            <div className="grid grid-cols-7 gap-1 text-center">
              {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                <div key={i} className="text-[8px] text-zinc-500 font-bold">{d}</div>
              ))}
              {days.slice(0, 30).map((d) => {
                const inRange = phase >= 1 && d >= 1 && d <= 15;
                return (
                  <motion.div
                    key={d}
                    className={`aspect-square rounded grid place-items-center text-[9px] ${
                      inRange ? "font-bold" : "text-zinc-500"
                    }`}
                    style={inRange ? {
                      background: `${topicColor}25`,
                      color: topicColor,
                    } : undefined}
                    animate={d === 15 && phase >= 1 ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ duration: 0.4 }}
                  >
                    {d}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Generate button */}
          <AnimatePresence>
            {phase >= 2 && (
              <motion.button
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full rounded-lg py-2 text-xs font-bold text-white flex items-center justify-center gap-2"
                style={{
                  background: `linear-gradient(120deg, ${topicColor}, ${topicColor}80)`,
                  boxShadow: `0 8px 24px -4px ${topicColor}80`,
                }}
              >
                <span>⚡</span>
                {lang === "ar" ? "Generate Report" : "Generate Report"}
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </BrowserMockup>
    </div>
  );
}

/* ===== Scene 3: charts animate, numbers count up ===== */
export function Charts({ topicColor, lang }: P) {
  const rows = [
    { date: "12 Jun", players: 8, ftd: 3, comm: "$84" },
    { date: "13 Jun", players: 12, ftd: 5, comm: "$140" },
    { date: "14 Jun", players: 6, ftd: 2, comm: "$56" },
    { date: "15 Jun", players: 15, ftd: 7, comm: "$196" },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto">
      <BrowserMockup url="affiliate.dashboard.com/reports">
        <DashboardMockup activeItem="Reports" topicColor={topicColor}>
          <div className="space-y-3">
            {/* KPI row */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "Players", value: 41, color: topicColor },
                { label: "FTD", value: 17, color: "#10B981" },
                { label: lang === "ar" ? "عمولة" : "Commission", value: 476, prefix: "$", color: "#F59E0B" },
              ].map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="rounded-lg glass p-2"
                >
                  <div className="text-[9px] text-zinc-500 uppercase tracking-wider">{s.label}</div>
                  <div className="text-sm font-bold" style={{ color: s.color }}>
                    {s.prefix}<AnimatedCounter value={s.value} delay={0.4 + i * 0.15} />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bar chart */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="rounded-lg glass p-3"
            >
              <div className="text-[10px] text-zinc-500 mb-2 uppercase tracking-wider">
                {lang === "ar" ? "اتجاه اللاعبين" : "Players trend"}
              </div>
              <div className="flex items-end justify-between gap-2 h-20">
                {rows.map((r, i) => (
                  <motion.div
                    key={i}
                    className="flex-1 rounded-t-md relative group"
                    style={{ background: `linear-gradient(180deg, ${topicColor}, ${topicColor}30)` }}
                    initial={{ height: 0 }}
                    animate={{ height: `${(r.players / 15) * 100}%` }}
                    transition={{ delay: 0.8 + i * 0.12, duration: 0.5 }}
                  >
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1.4 + i * 0.1 }}
                      className="absolute -top-4 left-1/2 -translate-x-1/2 text-[8px] font-bold"
                      style={{ color: topicColor }}
                    >
                      {r.players}
                    </motion.div>
                  </motion.div>
                ))}
              </div>
              <div className="flex justify-between mt-1 text-[8px] text-zinc-500">
                {rows.map((r, i) => <span key={i}>{r.date}</span>)}
              </div>
            </motion.div>

            {/* Table */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="rounded-lg glass overflow-hidden"
            >
              <div className="grid grid-cols-4 bg-white/[0.02] text-[9px] font-bold uppercase tracking-wider px-2 py-1.5 text-zinc-500">
                <div>{lang === "ar" ? "التاريخ" : "Date"}</div>
                <div>Players</div>
                <div>FTD</div>
                <div>Comm</div>
              </div>
              {rows.map((r, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2 + i * 0.1 }}
                  className="grid grid-cols-4 px-2 py-1.5 text-[10px] border-t border-white/5"
                >
                  <div className="font-mono">{r.date}</div>
                  <div>{r.players}</div>
                  <div style={{ color: topicColor }} className="font-bold">{r.ftd}</div>
                  <div className="text-emerald-400 font-bold">{r.comm}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </DashboardMockup>
      </BrowserMockup>
    </div>
  );
}

export const ReportsScenes = {
  "open-report": OpenReport,
  "date-range": DateRange,
  charts: Charts,
};
