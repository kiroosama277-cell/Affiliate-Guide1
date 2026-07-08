"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { Lang } from "@/lib/topics-data";
import { AnimatedCounter } from "@/components/scene-primitives";
import { MapPin, TrendingUp } from "lucide-react";

type P = { topicColor: string; lang: Lang };

const TIERS = [
  { range: "0 – 50 FTD", rangeAr: "0 – 50 FTD", rate: 25, color: "#9CA3AF" },
  { range: "51 – 100 FTD", rangeAr: "51 – 100 FTD", rate: 30, color: "#6B7280" },
  { range: "101 – 350 FTD", rangeAr: "101 – 350 FTD", rate: 35, color: "#4B5563" },
  { range: "351+ FTD", rangeAr: "+351 FTD", rate: 40, color: "#18181B" },
];

/* ===== Scene 1: table — FTD tiers + Egypt market note ===== */
export function Table({ topicColor, lang }: P) {
  const [activeRow, setActiveRow] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setActiveRow((r) => (r + 1) % (TIERS.length + 1));
    }, 1200);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="rounded-2xl glass-strong overflow-hidden">
        {/* Header */}
        <div className="px-4 py-3 border-b border-border/50 flex items-center justify-between">
          <div className="text-xs font-bold">
            {lang === "ar" ? "نسب العمولة" : "Commission Tiers"}
          </div>
          <div className="text-[10px] text-muted-foreground uppercase tracking-wider">
            {lang === "ar" ? "شهري" : "Monthly"}
          </div>
        </div>

        {/* Table */}
        <div>
          {/* Column headers */}
          <div className="grid grid-cols-2 px-4 py-2 text-[10px] uppercase tracking-wider text-muted-foreground font-bold">
            <div>{lang === "ar" ? "الـ FTD" : "FTD Range"}</div>
            <div className="text-end">{lang === "ar" ? "النسبة" : "Rate"}</div>
          </div>

          {TIERS.map((tier, i) => {
            const isActive = activeRow === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="grid grid-cols-2 px-4 py-3 border-t border-border/30 items-center relative overflow-hidden"
                style={
                  isActive
                    ? {
                        background: `${topicColor}10`,
                      }
                    : undefined
                }
              >
                {isActive && (
                  <motion.div
                    className="absolute inset-0 pointer-events-none"
                    style={{ background: `linear-gradient(90deg, ${topicColor}15, transparent)` }}
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1.2, repeat: Infinity }}
                  />
                )}
                <div className="relative flex items-center gap-2">
                  <motion.div
                    className="w-2 h-2 rounded-full"
                    style={{ background: isActive ? topicColor : tier.color }}
                    animate={isActive ? { scale: [1, 1.4, 1] } : {}}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                  <span className={`text-xs ${isActive ? "font-bold" : ""}`} style={isActive ? { color: topicColor } : undefined}>
                    {lang === "ar" ? tier.rangeAr : tier.range}
                  </span>
                </div>
                <div className="relative text-end">
                  <motion.span
                    key={isActive ? "active" : "idle"}
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    className={`text-sm font-bold ${isActive ? "" : "text-muted-foreground"}`}
                    style={isActive ? { color: topicColor } : undefined}
                  >
                    {tier.rate}%
                  </motion.span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="px-4 py-3 border-t border-border/50"
          style={{ background: "var(--muted)" }}
        >
          <div className="flex items-center gap-2 text-[10px]">
            <MapPin className="w-3.5 h-3.5 text-foreground/60" strokeWidth={1.75} />
            <div>
              <div className="text-muted-foreground">
                {lang === "ar" ? "FTD = لاعبون جدد شهرياً" : "FTD = New Players Per Month"}
              </div>
              <div className="font-bold" style={{ color: topicColor }}>
                {lang === "ar" ? "سوق مصر" : "Egypt Market"}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ===== Scene 2: graph — commission grows with each tier ===== */
export function Graph({ topicColor, lang }: P) {
  const [tier, setTier] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setTier((t) => (t + 1) % (TIERS.length + 1));
    }, 1500);
    return () => clearInterval(id);
  }, []);

  const currentRate = TIERS[Math.min(tier, TIERS.length - 1)].rate;
  const ftdValues = [25, 75, 200, 400];
  const currentFtd = tier === 0 ? 0 : ftdValues[Math.min(tier - 1, 3)];
  const commission = Math.round(currentFtd * 50 * (currentRate / 100));

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="rounded-2xl glass-strong p-5">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">
              {lang === "ar" ? "نمو العمولة" : "Commission growth"}
            </div>
            <div className="text-2xl font-bold" style={{ color: topicColor }}>
              $<AnimatedCounter key={commission} value={commission} delay={0.3} />
            </div>
          </div>
          <div className="text-end">
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">
              {lang === "ar" ? "نسبتك" : "Your rate"}
            </div>
            <motion.div
              key={currentRate}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="text-2xl font-bold"
              style={{ color: topicColor }}
            >
              {currentRate}%
            </motion.div>
          </div>
        </div>

        {/* Tier badges */}
        <div className="flex gap-1.5 mb-4">
          {TIERS.map((t, i) => {
            const isActive = i < tier;
            return (
              <motion.div
                key={i}
                className="flex-1 rounded-md py-1.5 text-center text-[9px] font-bold"
                style={{
                  background: isActive ? `${topicColor}20` : "var(--muted)",
                  color: isActive ? topicColor : "var(--muted-foreground)",
                  boxShadow: isActive ? `inset 0 0 0 1px ${topicColor}40` : "inset 0 0 0 1px var(--border)",
                }}
                animate={isActive ? { scale: [1, 1.05, 1] } : {}}
                transition={{ duration: 0.3 }}
              >
                {t.rate}%
              </motion.div>
            );
          })}
        </div>

        {/* Animated bar chart */}
        <div className="relative h-32 flex items-end gap-3 mb-2">
          {ftdValues.map((v, i) => {
            const isActive = i < tier;
            const height = (v / 400) * 100;
            return (
              <motion.div
                key={i}
                className="flex-1 rounded-t-md relative"
                style={{
                  background: isActive
                    ? `linear-gradient(180deg, ${topicColor}, ${topicColor}30)`
                    : "var(--muted)",
                  boxShadow: isActive ? `0 0 16px ${topicColor}40` : "none",
                }}
                animate={{ height: isActive ? `${height}%` : "8%" }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] font-bold"
                    style={{ color: topicColor }}
                  >
                    {v} FTD
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        <div className="flex justify-between text-[8px] text-muted-foreground">
          <span>{lang === "ar" ? "بداية" : "Start"}</span>
          <span>50</span>
          <span>100</span>
          <span>350</span>
          <span>400+</span>
        </div>

        {/* Floating trend indicator */}
        <motion.div
          className="absolute top-4 right-4 text-foreground/50"
          animate={{ y: [0, -6, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <TrendingUp className="w-5 h-5" strokeWidth={1.5} />
        </motion.div>
      </div>
    </div>
  );
}

export const CommissionScenes = {
  table: Table,
  graph: Graph,
};
