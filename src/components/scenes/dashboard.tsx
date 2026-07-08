"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import type { Lang } from "@/lib/topics-data";
import {
  Hash,
  Link2,
  Ticket,
  Users,
  Coins,
  BarChart3,
  Wallet,
  LifeBuoy,
  LayoutDashboard,
} from "lucide-react";

type P = { topicColor: string; lang: Lang };

const SECTIONS = [
  { name: "Affiliate ID", icon: Hash, descAr: "معرّفك الفريد", descEn: "Your unique ID" },
  { name: "Referral Link", icon: Link2, descAr: "رابطك التسويقي", descEn: "Your marketing link" },
  { name: "Promo Code", icon: Ticket, descAr: "كود اللاعبين", descEn: "Players' code" },
  { name: "Registrations", icon: Users, descAr: "عدد التسجيلات", descEn: "Sign-ups count" },
  { name: "Players", icon: Users, descAr: "اللاعبون النشطون", descEn: "Active players" },
  { name: "Commission", icon: Coins, descAr: "عمولتك الحالية", descEn: "Current commission" },
  { name: "Reports", icon: BarChart3, descAr: "تقارير الأداء", descEn: "Performance reports" },
  { name: "Finance", icon: Wallet, descAr: "أموالك وسحوباتك", descEn: "Money & withdrawals" },
  { name: "Support", icon: LifeBuoy, descAr: "الدعم والتذاكر", descEn: "Support & tickets" },
];

/* ===== Dashboard Tour — each section lights up in sequence ===== */
export function Tour({ topicColor, lang }: P) {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveIdx((i) => (i + 1) % (SECTIONS.length + 1));
    }, 1600);
    return () => clearInterval(id);
  }, []);

  const isAr = lang === "ar";
  const activeSection = SECTIONS[activeIdx];

  return (
    <div className="w-full max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="relative rounded-2xl glass-strong overflow-hidden"
        style={{ boxShadow: `inset 0 0 0 1px ${topicColor}30` }}
      >
        {/* Browser chrome */}
        <div className="flex items-center gap-2 px-3 py-2 border-b border-border/50" style={{ background: "var(--muted)" }}>
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-muted-foreground/40" />
            <div className="w-2.5 h-2.5 rounded-full bg-muted-foreground/40" />
            <div className="w-2.5 h-2.5 rounded-full bg-muted-foreground/40" />
          </div>
          <div className="flex-1 mx-3">
            <div className="rounded-md px-3 py-1 text-[10px] text-muted-foreground font-mono truncate" style={{ background: "var(--background)" }}>
              affiliate.dashboard.com
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <LayoutDashboard className="w-3.5 h-3.5 text-muted-foreground" />
          </div>
        </div>

        {/* Dashboard body */}
        <div className="relative p-4 min-h-[320px]">
          {/* Header bar */}
          <div className="flex items-center justify-between mb-3 pb-2 border-b border-border/30">
            <div className="text-xs font-bold">{isAr ? "لوحة الأفيلييت" : "Affiliate Dashboard"}</div>
            <div className="text-[9px] text-muted-foreground">● Live</div>
          </div>

          {/* Sections grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {SECTIONS.map((sec, i) => {
              const isActive = i === activeIdx;
              const isPast = i < activeIdx;
              const Icon = sec.icon;
              return (
                <motion.div
                  key={sec.name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.05 }}
                  className="relative rounded-lg p-2.5 overflow-hidden"
                  style={{
                    background: isActive
                      ? `${topicColor}15`
                      : isPast
                        ? "var(--muted)"
                        : "var(--muted)",
                    boxShadow: isActive
                      ? `inset 0 0 0 1px ${topicColor}60, 0 0 24px ${topicColor}40`
                      : "inset 0 0 0 1px var(--border)",
                  }}
                >
                  {/* Pulsing ring on active */}
                  {isActive && (
                    <motion.div
                      className="absolute -inset-1 rounded-lg pointer-events-none"
                      style={{ boxShadow: `0 0 0 1px ${topicColor}` }}
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                  )}

                  <div className="relative flex flex-col items-center gap-1.5 text-center">
                    <motion.div
                      className="w-7 h-7 rounded-md grid place-items-center"
                      style={{
                        background: isActive
                          ? `${topicColor}30`
                          : isPast
                            ? "var(--muted-foreground)"
                            : "var(--muted-foreground)",
                      }}
                      animate={isActive ? { scale: [1, 1.1, 1] } : {}}
                      transition={{ duration: 0.6 }}
                    >
                      <Icon className="w-3.5 h-3.5" style={{ color: isActive ? topicColor : "var(--background)" }} />
                    </motion.div>
                    <div
                      className="text-[9px] font-semibold leading-tight"
                      style={{ color: isActive ? topicColor : "var(--muted-foreground)" }}
                    >
                      {sec.name}
                    </div>
                  </div>

                  {/* Done checkmark */}
                  {isPast && !isActive && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute top-1 right-1 w-3 h-3 rounded-full grid place-items-center"
                      style={{ background: "var(--success)" }}
                    >
                      <svg width="8" height="8" viewBox="0 0 24 24" fill="none">
                        <path d="M5 12l5 5L20 7" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Bottom explanation card */}
          <AnimatePresence mode="wait">
            {activeIdx < SECTIONS.length && (
              <motion.div
                key={activeIdx}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4 }}
                className="mt-4 rounded-lg p-3 flex items-center gap-3"
                style={{
                  background: `${topicColor}10`,
                  boxShadow: `inset 0 0 0 1px ${topicColor}30`,
                }}
              >
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="w-8 h-8 rounded-md grid place-items-center shrink-0"
                  style={{ background: `${topicColor}30` }}
                >
                  <activeSection.icon className="w-4 h-4" style={{ color: topicColor }} />
                </motion.div>
                <div>
                  <div className="text-xs font-bold" style={{ color: topicColor }}>
                    {activeSection.name}
                  </div>
                  <div className="text-[10px] text-muted-foreground">
                    {isAr ? activeSection.descAr : activeSection.descEn}
                  </div>
                </div>
                <div className="ms-auto text-[9px] text-muted-foreground">
                  {activeIdx + 1}/{SECTIONS.length}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Tour complete state */}
          <AnimatePresence>
            {activeIdx >= SECTIONS.length && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-4 rounded-lg py-2 text-center text-xs font-bold text-white"
                style={{ background: "var(--success)" }}
              >
                ✓ {isAr ? "اكتملت الجولة" : "Tour complete"}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

export const DashboardScenes = {
  tour: Tour,
};
