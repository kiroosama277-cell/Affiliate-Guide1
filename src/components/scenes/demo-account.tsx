"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import type { Lang } from "@/lib/topics-data";
import { AnimatedCounter, GlowPulse, ConfettiBurst } from "@/components/scene-primitives";
import { Megaphone, Gamepad2, FlaskConical, Users } from "lucide-react";

type P = { topicColor: string; lang: Lang };

/* ===== Scene 1: audience — Telegram channel + followers count up ===== */
export function Audience({ topicColor, lang }: P) {
  return (
    <div className="w-full max-w-md mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl glass-strong overflow-hidden"
        style={{ boxShadow: `inset 0 0 0 1px ${topicColor}30` }}
      >
        {/* Channel header */}
        <div
          className="px-4 py-3 flex items-center gap-3"
          style={{ background: `linear-gradient(135deg, ${topicColor}20, transparent)` }}
        >
          <div
            className="w-10 h-10 rounded-full grid place-items-center"
            style={{ background: `${topicColor}40` }}
          >
            <Megaphone className="w-4 h-4" strokeWidth={1.75} style={{ color: topicColor }} />
          </div>
          <div className="flex-1">
            <div className="text-xs font-bold">Affiliate Tips</div>
            <div className="text-[10px] text-muted-foreground">@affiliate_tips</div>
          </div>
          <div className="text-[9px] uppercase tracking-wider text-muted-foreground">
            Telegram
          </div>
        </div>

        {/* Followers counter */}
        <div className="p-5 text-center">
          <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">
            {lang === "ar" ? "المتابعون" : "Followers"}
          </div>
          <motion.div
            className="text-4xl font-bold mb-2"
            style={{ color: topicColor }}
          >
            <AnimatedCounter value={2847} delay={0.4} duration={2.5} />
          </motion.div>
          <div className="flex items-center justify-center gap-1.5 text-[10px]">
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              style={{ color: "var(--success)" }}
            >
              ↑
            </motion.span>
            <span className="text-muted-foreground">
              <AnimatedCounter value={142} delay={1.5} duration={1.5} /> {lang === "ar" ? "هذا الأسبوع" : "this week"}
            </span>
          </div>
        </div>

        {/* Active players indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="px-4 py-3 border-t border-border/50"
          style={{ background: "var(--muted)" }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <motion.span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: "var(--success)" }}
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
              <span className="text-[10px] text-muted-foreground">
                {lang === "ar" ? "لاعبون نشطون" : "Active players"}
              </span>
            </div>
            <span className="text-xs font-bold" style={{ color: topicColor }}>
              <AnimatedCounter value={28} delay={1.8} />
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ===== Scene 2: requirements — large audience OR active players ===== */
export function Requirements({ topicColor, lang }: P) {
  return (
    <div className="w-full max-w-md mx-auto">
      <div className="grid grid-cols-2 gap-3">
        {/* Large Audience */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          whileHover={{ y: -4 }}
          className="rounded-2xl glass-strong p-5 text-center"
          style={{ boxShadow: `inset 0 0 0 1px ${topicColor}30` }}
        >
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-12 h-12 mx-auto mb-3 rounded-full grid place-items-center"
            style={{ background: `${topicColor}30` }}
          >
            <Users className="w-5 h-5" strokeWidth={1.75} style={{ color: topicColor }} />
          </motion.div>
          <div className="text-xs font-bold mb-1">
            {lang === "ar" ? "جمهور كبير" : "Large Audience"}
          </div>
          <div className="text-[10px] text-muted-foreground">
            {lang === "ar" ? "قناة أو صفحة نشطة" : "Active channel or page"}
          </div>
        </motion.div>

        {/* Active Players */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          whileHover={{ y: -4 }}
          className="rounded-2xl glass-strong p-5 text-center"
          style={{ boxShadow: `inset 0 0 0 1px ${topicColor}30` }}
        >
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5, ease: "easeInOut" }}
            className="w-12 h-12 mx-auto mb-3 rounded-full grid place-items-center"
            style={{ background: `${topicColor}30` }}
          >
            <Gamepad2 className="w-5 h-5" strokeWidth={1.75} style={{ color: topicColor }} />
          </motion.div>
          <div className="text-xs font-bold mb-1">
            {lang === "ar" ? "لاعبون نشطون" : "Active Players"}
          </div>
          <div className="text-[10px] text-muted-foreground">
            {lang === "ar" ? "عدد كافٍ من اللاعبين" : "Enough active players"}
          </div>
        </motion.div>
      </div>

      {/* OR divider */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="my-4 flex items-center gap-3"
      >
        <div className="flex-1 h-px" style={{ background: "var(--border)" }} />
        <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
          {lang === "ar" ? "أو" : "OR"}
        </span>
        <div className="flex-1 h-px" style={{ background: "var(--border)" }} />
      </motion.div>

      {/* Note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-center text-[10px] text-muted-foreground"
      >
        {lang === "ar"
          ? "أحد الشرطين كافٍ للتقدّم بطلب حساب تجريبي"
          : "Either condition is enough to request a demo account"}
      </motion.div>
    </div>
  );
}

/* ===== Scene 3: approval ===== */
export function Approval({ topicColor, lang }: P) {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    const timers = [500, 1400, 2400].map((t) => setTimeout(() => setPhase((p) => p + 1), t));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="w-full max-w-md mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl glass-strong p-8 text-center"
        style={{ boxShadow: `inset 0 0 0 1px ${topicColor}30` }}
      >
        <AnimatePresence mode="wait">
          {phase === 0 && (
            <motion.div
              key="submit"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <GlowPulse color={topicColor}>
                <div className="inline-block rounded-md px-4 py-2 text-xs font-bold text-white" style={{ background: topicColor }}>
                  {lang === "ar" ? "طلب حساب تجريبي" : "Request demo"}
                </div>
              </GlowPulse>
            </motion.div>
          )}
          {phase === 1 && (
            <motion.div
              key="review"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="w-12 h-12 rounded-full border-2 border-border mx-auto mb-3"
                style={{ borderTopColor: topicColor }}
                animate={{ rotate: 360 }}
                transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
              />
              <div className="text-xs text-muted-foreground">
                {lang === "ar" ? "جارٍ المراجعة..." : "Under review..."}
              </div>
            </motion.div>
          )}
          {phase >= 2 && (
            <motion.div
              key="approved"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring" }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.1 }}
                className="w-14 h-14 rounded-full mx-auto mb-3 grid place-items-center"
                style={{ background: "var(--success)", boxShadow: "0 8px 24px -4px rgba(16,185,129,0.5)" }}
              >
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12l5 5L20 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </motion.div>
              <div className="text-sm font-bold mb-1">
                {lang === "ar" ? "تمت الموافقة" : "Approved"}
              </div>
              <div className="text-[10px] text-muted-foreground">
                {lang === "ar" ? "جارٍ إنشاء حسابك التجريبي..." : "Creating your demo account..."}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

/* ===== Scene 4: created — demo account created + balance ===== */
export function Created({ topicColor, lang }: P) {
  return (
    <div className="w-full max-w-md mx-auto relative">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative rounded-2xl glass-strong p-6 overflow-hidden"
        style={{ boxShadow: `0 24px 64px -16px ${topicColor}40, inset 0 0 0 1px ${topicColor}30` }}
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{ background: `radial-gradient(ellipse at top, ${topicColor}30, transparent 60%)` }}
        />

        <div className="relative">
          <div className="flex items-center justify-between mb-5">
            <div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[9px] font-bold mb-2"
                style={{ background: `${topicColor}25`, color: topicColor }}
              >
                <motion.span animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} className="inline-flex">
                  <FlaskConical className="w-3 h-3" strokeWidth={2} />
                </motion.span>
                DEMO
              </motion.div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
                {lang === "ar" ? "الرصيد التجريبي" : "Demo balance"}
              </div>
              <div className="text-3xl font-bold" style={{ color: topicColor }}>
                $<AnimatedCounter value={1000} delay={0.4} />
              </div>
            </div>
            <motion.div
              animate={{ y: [0, -6, 0], rotate: [0, 5, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className="text-foreground/70"
            >
              <Gamepad2 className="w-8 h-8" strokeWidth={1.5} />
            </motion.div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              { l: lang === "ar" ? "مستخدم" : "Used", v: 0, p: "$" },
              { l: lang === "ar" ? "متبقٍ" : "Left", v: 1000, p: "$" },
              { l: lang === "ar" ? "جلسات" : "Sessions", v: 0, p: "" },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                className="rounded-md glass p-2 text-center"
              >
                <div className="text-[9px] text-muted-foreground uppercase tracking-wider">{s.l}</div>
                <div className="text-xs font-bold" style={{ color: topicColor }}>
                  {s.p}{s.v}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="mt-4 rounded-md py-2 text-center text-xs font-bold text-white"
            style={{ background: "var(--success)" }}
          >
            ✓ {lang === "ar" ? "تم إنشاء الحساب التجريبي" : "Demo Account Created"}
          </motion.div>
        </div>
      </motion.div>

      <ConfettiBurst color={topicColor} />
    </div>
  );
}

export const DemoScenes = {
  audience: Audience,
  requirements: Requirements,
  approval: Approval,
  created: Created,
};
