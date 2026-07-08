"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { Lang } from "@/lib/topics-data";
import {
  BrowserMockup,
  DashboardMockup,
  Typewriter,
  AnimatedCounter,
  FloatingCoins,
  GlowPulse,
} from "@/components/scene-primitives";
import {
  Facebook,
  Send,
  Music2,
  Instagram,
  Youtube,
  User,
  Check,
  TrendingUp,
  Sparkles,
} from "lucide-react";

type P = { topicColor: string; lang: Lang };

const CHANNEL_ICONS: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  Facebook,
  Telegram: Send,
  TikTok: Music2,
  Instagram,
  YouTube: Youtube,
};

/* ===== Scene 1: person thinking, channel icons appear ===== */
export function Thinking({ topicColor, lang }: P) {
  const channels = ["Facebook", "Telegram", "TikTok", "Instagram", "YouTube"];

  return (
    <div className="w-full max-w-md mx-auto relative">
      {/* Desk */}
      <div className="relative h-[300px] grid place-items-center">
        {/* Person silhouette */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          {/* Head */}
          <motion.div
            animate={{ y: [0, -2, 0], rotate: [0, 2, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="w-14 h-14 rounded-full mx-auto mb-1 relative"
            style={{
              background: "linear-gradient(135deg, #4B5563, #1F2937)",
              boxShadow: "inset -3px -3px 8px rgba(0,0,0,0.4), 0 8px 24px rgba(0,0,0,0.4)",
            }}
          >
            {/* Thinking dots */}
            <motion.div
              className="absolute -top-6 left-1/2 -translate-x-1/2 flex gap-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="w-1 h-1 rounded-full"
                  style={{ background: topicColor }}
                  animate={{ y: [0, -3, 0], opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </motion.div>
          </motion.div>
          {/* Body */}
          <div
            className="w-24 h-16 rounded-t-2xl mx-auto"
            style={{
              background: "linear-gradient(135deg, #374151, #111827)",
              boxShadow: "inset -3px -3px 8px rgba(0,0,0,0.4)",
            }}
          />
          {/* Desk */}
          <div
            className="w-56 h-1.5 mx-auto -mt-1 rounded-full"
            style={{ background: "linear-gradient(90deg, transparent, #1F2937, transparent)" }}
          />
        </motion.div>

        {/* Floating channel icons above */}
        <div className="absolute top-4 inset-x-0 flex justify-center gap-2 flex-wrap px-8">
          {channels.map((c, i) => (
            <motion.div
              key={c}
              initial={{ opacity: 0, y: 12, scale: 0.6 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.8 + i * 0.2, type: "spring" }}
              className="flex flex-col items-center gap-1"
            >
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.3, ease: "easeInOut" }}
                className="w-10 h-10 rounded-xl glass grid place-items-center"
                style={{ boxShadow: `0 4px 16px -4px ${topicColor}40, inset 0 1px 0 rgba(127,127,127,0.1)` }}
              >
                {(() => {
                  const Icon = CHANNEL_ICONS[c] ?? Sparkles;
                  return <Icon className="w-4 h-4 text-foreground/80" strokeWidth={1.75} />;
                })()}
              </motion.div>
              <span className="text-[9px] text-muted-foreground">{c}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ===== Scene 2: phone with social post + promo code + publish ===== */
export function CreatePost({ topicColor, lang }: P) {
  const [published, setPublished] = useState(false);
  const postText = lang === "ar"
    ? "جرّب المنصة الآن! استخدم بروموكود WELCOME10 للحصول على مكافأة خاصة."
    : "Try the platform now! Use promo code WELCOME10 for a special bonus.";

  return (
    <div className="w-full max-w-xs mx-auto">
      {/* Phone frame */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative w-full aspect-[9/16] max-h-[360px] rounded-[2rem] border-4 border-foreground/15 bg-background overflow-hidden"
        style={{ boxShadow: `0 24px 48px -12px rgba(0,0,0,0.6), inset 0 0 0 1px ${topicColor}30` }}
      >
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-4 bg-foreground/10 rounded-b-xl z-10" />

        {/* Screen */}
        <div className="pt-8 p-3 h-full flex flex-col">
          {/* App header */}
          <div className="flex items-center gap-2 mb-3 pb-2 border-b border-border/50">
            <div className="w-6 h-6 rounded-full" style={{ background: topicColor }} />
            <div className="text-[10px] font-semibold">@affiliate_pro</div>
            <div className="ms-auto text-[9px] text-muted-foreground">Just now</div>
          </div>

          {/* Post text */}
          <div className="text-[10px] leading-relaxed text-muted-foreground mb-2">
            <Typewriter text={postText} speed={28} delay={0.4} showCursor={!published} />
          </div>

          {/* Promo code chip */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2, type: "spring" }}
            className="self-start mb-3"
          >
            <GlowPulse color={topicColor}>
              <div
                className="rounded-md px-2 py-1 text-[10px] font-mono font-bold"
                style={{ background: `${topicColor}20`, color: topicColor, boxShadow: `inset 0 0 0 1px ${topicColor}40` }}
              >
                WELCOME10
              </div>
            </GlowPulse>
          </motion.div>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Publish button */}
          <motion.button
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.5 }}
            onClick={() => setPublished(true)}
            className="rounded-lg py-2 text-[11px] font-bold text-primary-foreground"
            style={{
              background: published ? "#10B981" : `linear-gradient(120deg, ${topicColor}, ${topicColor}80)`,
              boxShadow: `0 4px 16px -4px ${topicColor}80`,
            }}
          >
            {published ? (lang === "ar" ? "✓ نُشر" : "✓ Published") : (lang === "ar" ? "نشر" : "Publish")}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}

/* ===== Scene 3: post spreads → click → register → deposit ===== */
export function Spread({ topicColor, lang }: P) {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    const ids = [400, 1100, 1900, 2700];
    const timers = ids.map((t) => setTimeout(() => setPhase((p) => Math.max(p, Math.floor(t / 700) + 1)), t));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="relative h-[320px] grid place-items-center">
        {/* Central post */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="absolute z-10 w-24 h-32 rounded-xl glass-strong grid place-items-center text-center p-2"
          style={{ boxShadow: `0 8px 32px -4px ${topicColor}60` }}
        >
          <div className="text-xl mb-1">📱</div>
          <div className="text-[8px] text-muted-foreground leading-tight">
            {lang === "ar" ? "منشورك" : "Your post"}
          </div>
        </motion.div>

        {/* Ripple rings */}
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border"
            style={{ borderColor: `${topicColor}40`, width: 80, height: 80 }}
            animate={{
              scale: [1, 4],
              opacity: [0.5, 0],
            }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              delay: i * 0.8,
              ease: "easeOut",
            }}
          />
        ))}

        {/* User avatars appearing */}
        {Array.from({ length: 6 }).map((_, i) => {
          const angle = (i / 6) * Math.PI * 2 - Math.PI / 2;
          const r = 110;
          const x = Math.cos(angle) * r;
          const y = Math.sin(angle) * r;
          const visible = phase >= 1;
          return (
            <motion.div
              key={i}
              className="absolute"
              style={{ x, y }}
              initial={{ scale: 0, opacity: 0 }}
              animate={visible ? { scale: 1, opacity: 1 } : {}}
              transition={{ delay: i * 0.15, type: "spring" }}
            >
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.2, ease: "easeInOut" }}
                className="w-9 h-9 rounded-full glass grid place-items-center"
                style={{ boxShadow: `0 4px 12px -2px ${topicColor}40` }}
              >
                <User className="w-3.5 h-3.5 text-foreground/80" strokeWidth={1.75} />
              </motion.div>
              {/* Status badge */}
              {phase >= 2 + Math.floor(i / 2) && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-4 h-4 rounded-full grid place-items-center"
                  style={{ background: phase >= 3 + Math.floor(i / 3) ? "var(--success)" : topicColor }}
                >
                  {phase >= 3 + Math.floor(i / 3) ? (
                    <TrendingUp className="w-2.5 h-2.5 text-white" strokeWidth={2.5} />
                  ) : (
                    <Check className="w-2.5 h-2.5 text-white" strokeWidth={2.5} />
                  )}
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Phase labels */}
      <div className="flex justify-center gap-4 text-[10px] uppercase tracking-widest mt-4">
        {[
          { label: lang === "ar" ? "انتشار" : "Spread", active: phase >= 1 },
          { label: lang === "ar" ? "تسجيل" : "Sign-up", active: phase >= 2 },
          { label: lang === "ar" ? "إيداع" : "Deposit", active: phase >= 4 },
        ].map((p, i) => (
          <motion.div
            key={i}
            animate={{ opacity: p.active ? 1 : 0.3, color: p.active ? topicColor : "#71717A" }}
            className="font-bold"
          >
            {p.label}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ===== Scene 4: dashboard updates → new active player → coins ===== */
export function DashboardUpdate({ topicColor, lang }: P) {
  return (
    <div className="w-full max-w-2xl mx-auto relative">
      <FloatingCoins count={6} />
      <BrowserMockup url="affiliate.dashboard.com" topicColor={topicColor} glowing>
        <DashboardMockup activeItem="Players" topicColor={topicColor}>
          <div className="space-y-3">
            {/* Stat row */}
            <div className="grid grid-cols-2 gap-2">
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-lg glass p-2.5"
                style={{ boxShadow: `inset 0 0 0 1px ${topicColor}30` }}
              >
                <div className="text-[9px] text-muted-foreground uppercase tracking-wider">
                  {lang === "ar" ? "لاعب نشط" : "Active Players"}
                </div>
                <div className="text-lg font-bold" style={{ color: topicColor }}>
                  <AnimatedCounter value={9} delay={0.3} /> ↑
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="rounded-lg glass p-2.5"
              >
                <div className="text-[9px] text-muted-foreground uppercase tracking-wider">
                  {lang === "ar" ? "العمولة" : "Commission"}
                </div>
                <div className="text-lg font-bold text-success">
                  $<AnimatedCounter value={312} delay={0.5} /> ↑
                </div>
              </motion.div>
            </div>

            {/* Activity feed */}
            <div className="rounded-lg glass p-3">
              <div className="text-[10px] text-muted-foreground mb-2 uppercase tracking-wider">
                {lang === "ar" ? "آخر النشاط" : "Live activity"}
              </div>
              <div className="space-y-1.5">
                {[
                  { txt: "Player #4823 · FTD $50", t: 0.4 },
                  { txt: "Player #4823 · Active ✓", t: 0.9 },
                  { txt: lang === "ar" ? "+ $12.50 عمولة" : "+ $12.50 commission", t: 1.4 },
                ].map((act, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: act.t }}
                    className="text-[10px] text-muted-foreground flex items-center gap-2"
                  >
                    <motion.div
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ background: topicColor }}
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                    />
                    {act.txt}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Mini chart */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6 }}
              className="rounded-lg glass p-3"
            >
              <div className="text-[10px] text-muted-foreground mb-2 uppercase tracking-wider">
                {lang === "ar" ? "نمو اللاعبين" : "Player growth"}
              </div>
              <div className="flex items-end gap-1.5 h-12">
                {[3, 5, 4, 7, 6, 8, 9].map((h, i) => (
                  <motion.div
                    key={i}
                    className="flex-1 rounded-t-sm"
                    style={{ background: `linear-gradient(180deg, ${topicColor}, ${topicColor}40)` }}
                    initial={{ height: 0 }}
                    animate={{ height: `${(h / 9) * 100}%` }}
                    transition={{ delay: 1.8 + i * 0.08, duration: 0.4 }}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </DashboardMockup>
      </BrowserMockup>
    </div>
  );
}

export const GetPlayersScenes = {
  thinking: Thinking,
  "create-post": CreatePost,
  spread: Spread,
  "dashboard-update": DashboardUpdate,
};
