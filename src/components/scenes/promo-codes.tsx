"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import type { Lang } from "@/lib/topics-data";
import {
  BrowserMockup,
  Typewriter,
  GlowPulse,
} from "@/components/scene-primitives";

type P = { topicColor: string; lang: Lang };

/* ===== Promo Codes ===== */

export function PromoCreate({ topicColor, lang }: P) {
  const [code, setCode] = useState("");
  const fullCode = "WELCOME10";

  useEffect(() => {
    let i = 0;
    const id = setTimeout(() => {
      const t = setInterval(() => {
        i++;
        setCode(fullCode.slice(0, i));
        if (i >= fullCode.length) clearInterval(t);
      }, 130);
    }, 500);
    return () => clearTimeout(id);
  }, []);

  return (
    <div className="w-full max-w-md mx-auto">
      <BrowserMockup url="affiliate.dashboard.com/promo">
        <div className="p-5">
          <div className="text-xs font-bold mb-1">
            {lang === "ar" ? "إنشاء بروموكود" : "Create promo code"}
          </div>
          <div className="text-[10px] text-zinc-500 mb-4">
            {lang === "ar" ? "اختر اسماً قصيراً وسهل التذكر" : "Pick a short, memorable name"}
          </div>

          {/* Code input preview */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-xl p-5 mb-4 text-center"
            style={{
              background: `${topicColor}10`,
              boxShadow: `inset 0 0 0 1px ${topicColor}40, 0 0 24px ${topicColor}30`,
            }}
          >
            <div className="text-[9px] uppercase tracking-widest mb-2" style={{ color: topicColor }}>
              {lang === "ar" ? "الكود" : "Your code"}
            </div>
            <div className="text-2xl font-mono font-bold tracking-[0.3em]" style={{ color: topicColor }}>
              {code}
              {code.length < fullCode.length && (
                <motion.span
                  className="inline-block w-0.5 h-6 ms-1 align-middle"
                  style={{ background: topicColor }}
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                />
              )}
            </div>
          </motion.div>

          {/* Hints */}
          <div className="space-y-1.5 mb-4">
            {[
              { l: lang === "ar" ? "8 أحرف كحد أقصى" : "Max 8 characters", ok: true },
              { l: lang === "ar" ? "بدون مسافات أو رموز" : "No spaces or symbols", ok: true },
              { l: lang === "ar" ? "مرتبط بعلامتك" : "Tied to your brand", ok: code.length >= 5 },
            ].map((h, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="flex items-center gap-2 text-[10px]"
              >
                <div
                  className="w-3.5 h-3.5 rounded-full grid place-items-center text-[8px] font-bold"
                  style={{
                    background: h.ok ? "#10B981" : "rgba(255,255,255,0.1)",
                    color: h.ok ? "white" : "#71717A",
                  }}
                >
                  ✓
                </div>
                <span className={h.ok ? "text-zinc-300" : "text-zinc-500"}>{h.l}</span>
              </motion.div>
            ))}
          </div>

          <AnimatePresence>
            {code === fullCode && (
              <motion.button
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full rounded-lg py-2 text-xs font-bold text-white"
                style={{
                  background: `linear-gradient(120deg, ${topicColor}, ${topicColor}80)`,
                  boxShadow: `0 8px 24px -4px ${topicColor}80`,
                }}
              >
                {lang === "ar" ? "إنشاء الكود" : "Create code"}
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </BrowserMockup>
    </div>
  );
}

export function PromoShare({ topicColor, lang }: P) {
  const channels = [
    { name: "Facebook", emoji: "📘", color: "#1877F2" },
    { name: "Telegram", emoji: "✈️", color: "#26A5E4" },
    { name: "TikTok", emoji: "🎵", color: "#000000" },
    { name: "Instagram", emoji: "📸", color: "#E1306C" },
    { name: "YouTube", emoji: "▶️", color: "#FF0000" },
    { name: "Website", emoji: "🌐", color: "#10B981" },
  ];

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="relative">
        {/* Central code chip */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-6"
        >
          <GlowPulse color={topicColor}>
            <div
              className="rounded-xl px-5 py-3 text-center"
              style={{ background: `${topicColor}15`, boxShadow: `inset 0 0 0 1px ${topicColor}50, 0 8px 24px -4px ${topicColor}40` }}
            >
              <div className="text-[9px] uppercase tracking-widest mb-1" style={{ color: topicColor }}>
                {lang === "ar" ? "شارك الكود" : "Share your code"}
              </div>
              <div className="text-xl font-mono font-bold tracking-[0.2em]" style={{ color: topicColor }}>
                WELCOME10
              </div>
            </div>
          </GlowPulse>
        </motion.div>

        {/* Channels grid */}
        <div className="grid grid-cols-3 gap-3">
          {channels.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 12, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.1, type: "spring" }}
              whileHover={{ y: -4 }}
              className="rounded-xl glass p-3 flex flex-col items-center gap-1.5"
              style={{ boxShadow: `inset 0 0 0 1px ${c.color}30` }}
            >
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                className="w-9 h-9 rounded-full grid place-items-center text-base"
                style={{ background: `${c.color}30` }}
              >
                {c.emoji}
              </motion.div>
              <span className="text-[9px] text-zinc-400 font-medium">{c.name}</span>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                className="w-full h-px"
                style={{ background: c.color, transformOrigin: "center" }}
              />
            </motion.div>
          ))}
        </div>

        {/* Reach counter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-5 rounded-lg glass p-3 flex items-center justify-between"
        >
          <div className="text-[10px] text-zinc-500 uppercase tracking-wider">
            {lang === "ar" ? "الوصول المتوقع" : "Estimated reach"}
          </div>
          <div className="text-sm font-bold" style={{ color: topicColor }}>
            ~2,400 {lang === "ar" ? "مشاهد" : "views"}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export function PromoRegister({ topicColor, lang }: P) {
  const message = lang === "ar"
    ? "انضم الآن واستخدم WELCOME10 لمكافأة خاصة 🎁"
    : "Join now and use WELCOME10 for a special bonus 🎁";

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Sign-up form mockup */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl glass-strong p-5"
        style={{ boxShadow: `0 24px 48px -16px rgba(0,0,0,0.5), inset 0 0 0 1px ${topicColor}30` }}
      >
        <div className="text-xs font-bold mb-4">
          {lang === "ar" ? "تسجيل لاعب جديد" : "New player sign-up"}
        </div>

        <div className="space-y-2.5 mb-4">
          {[
            { label: lang === "ar" ? "البريد" : "Email", value: "player@email.com" },
            { label: lang === "ar" ? "كلمة المرور" : "Password", value: "••••••••" },
          ].map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.15 }}
              className="rounded-lg glass px-3 py-2"
            >
              <div className="text-[9px] uppercase tracking-wider text-zinc-500">{f.label}</div>
              <div className="text-xs font-mono">{f.value}</div>
            </motion.div>
          ))}

          {/* Promo code field — highlighted */}
          <GlowPulse color={topicColor} delay={0.6}>
            <motion.div
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="rounded-lg px-3 py-2"
              style={{
                background: `${topicColor}15`,
                boxShadow: `inset 0 0 0 1px ${topicColor}50`,
              }}
            >
              <div className="text-[9px] uppercase tracking-wider" style={{ color: topicColor }}>
                {lang === "ar" ? "بروموكود" : "Promo code"}
              </div>
              <div className="text-xs font-mono font-bold" style={{ color: topicColor }}>
                WELCOME10
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="ms-2 text-[9px] font-sans"
                  style={{ color: "#10B981" }}
                >
                  ✓ {lang === "ar" ? "صالح" : "valid"}
                </motion.span>
              </div>
            </motion.div>
          </GlowPulse>
        </div>

        {/* Bonus banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 }}
          className="rounded-lg p-2.5 mb-4 flex items-center gap-2"
          style={{ background: `${topicColor}10` }}
        >
          <span className="text-base">🎁</span>
          <div className="text-[10px]">
            <Typewriter text={message} speed={28} delay={1.2} />
          </div>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.4 }}
          className="w-full rounded-lg py-2 text-xs font-bold text-white"
          style={{ background: `linear-gradient(120deg, ${topicColor}, ${topicColor}80)` }}
        >
          {lang === "ar" ? "تسجيل" : "Sign up"}
        </motion.button>
      </motion.div>
    </div>
  );
}

export const PromoScenes = {
  create: PromoCreate,
  share: PromoShare,
  register: PromoRegister,
};
