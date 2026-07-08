"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import type { Lang } from "@/lib/topics-data";
import { settings } from "@/lib/topics-data";
import {
  BrowserMockup,
  Typewriter,
  LoadingButton,
  GlowPulse,
  ConfettiBurst,
} from "@/components/scene-primitives";
import { Mail, Clock } from "lucide-react";

type P = { topicColor: string; lang: Lang };

/* ===== Scene 1: open-new — open the new email account ===== */
export function OpenNew({ topicColor, lang }: P) {
  return (
    <div className="w-full max-w-md mx-auto">
      <BrowserMockup url="mail.app.com">
        <div className="p-5 min-h-[280px] grid place-items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <motion.div
              animate={{ y: [0, -8, 0], rotate: [0, 5, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className="text-foreground/70 mb-4"
            >
              <Mail className="w-10 h-10" strokeWidth={1.5} />
            </motion.div>
            <div className="text-xs font-bold mb-1">
              {lang === "ar" ? "افتح حساب البريد الجديد" : "Open your new email account"}
            </div>
            <div className="text-[10px] text-muted-foreground mb-4">
              {lang === "ar" ? "هذا البريد الذي تريد التحويل إليه" : "This is the email you want to switch to"}
            </div>
            <GlowPulse color={topicColor}>
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="inline-flex items-center gap-2 rounded-md px-3 py-1.5 font-mono text-xs"
                style={{
                  background: `${topicColor}15`,
                  color: topicColor,
                  boxShadow: `inset 0 0 0 1px ${topicColor}40`,
                }}
              >
                <Mail className="w-3.5 h-3.5" strokeWidth={1.75} />
                new@email.com
              </motion.div>
            </GlowPulse>
          </motion.div>
        </div>
      </BrowserMockup>
    </div>
  );
}

/* ===== Scene 2: compose — open compose to support email ===== */
export function Compose({ topicColor, lang }: P) {
  return (
    <div className="w-full max-w-md mx-auto">
      <BrowserMockup url="mail.app.com">
        <div className="p-4">
          <div className="flex items-center gap-2 mb-3 pb-2 border-b border-border/50">
            <Mail className="w-4 h-4 text-foreground/70" strokeWidth={1.75} />
            <div className="text-xs font-bold">
              {lang === "ar" ? "بريد جديد" : "New Message"}
            </div>
          </div>

          <div className="space-y-2 mb-3">
            <div className="rounded-md px-3 py-1.5" style={{ background: "var(--muted)" }}>
              <div className="text-[9px] uppercase tracking-wider text-muted-foreground">
                {lang === "ar" ? "من" : "From"}
              </div>
              <div className="text-[10px] font-mono">new@email.com</div>
            </div>
            <GlowPulse color={topicColor}>
              <div
                className="rounded-md px-3 py-1.5"
                style={{ background: `${topicColor}10`, boxShadow: `inset 0 0 0 1px ${topicColor}40` }}
              >
                <div className="text-[9px] uppercase tracking-wider" style={{ color: topicColor }}>
                  {lang === "ar" ? "إلى" : "To"}
                </div>
                <Typewriter
                  text={settings.supportEmail}
                  speed={35}
                  delay={0.5}
                  className="text-[10px] font-mono"
                  style={{ color: topicColor }}
                />
              </div>
            </GlowPulse>
            <div className="rounded-md px-3 py-1.5" style={{ background: "var(--muted)" }}>
              <div className="text-[9px] uppercase tracking-wider text-muted-foreground">
                {lang === "ar" ? "الموضوع" : "Subject"}
              </div>
              <Typewriter
                text={lang === "ar" ? "طلب تغيير البريد الإلكتروني" : "Email Change Request"}
                speed={35}
                delay={1.4}
                className="text-[10px] font-mono"
              />
            </div>
          </div>

          <div
            className="rounded-md px-3 py-2 min-h-[60px]"
            style={{ background: "var(--muted)", boxShadow: `inset 0 0 0 1px ${topicColor}20` }}
          >
            <div className="text-[9px] uppercase tracking-wider mb-1" style={{ color: topicColor }}>
              {lang === "ar" ? "الرسالة" : "Body"}
            </div>
            <div className="text-[10px] text-muted-foreground italic">
              {lang === "ar" ? "جارٍ الكتابة..." : "Typing..."}
            </div>
          </div>
        </div>
      </BrowserMockup>
    </div>
  );
}

/* ===== Scene 3: type — auto-type old/new/reason ===== */
export function Type({ topicColor, lang }: P) {
  return (
    <div className="w-full max-w-md mx-auto">
      <BrowserMockup url="mail.app.com">
        <div className="p-4">
          <div className="opacity-60 mb-3 pb-2 border-b border-border/50">
            <div className="text-xs font-bold">
              {lang === "ar" ? "بريد جديد" : "New Message"}
            </div>
            <div className="text-[10px] text-muted-foreground">
              {lang === "ar" ? "إلى" : "To"}: {settings.supportEmail}
            </div>
          </div>

          <div
            className="rounded-md px-3 py-2 min-h-[160px]"
            style={{ background: "var(--muted)", boxShadow: `inset 0 0 0 1px ${topicColor}30` }}
          >
            <div className="text-[9px] uppercase tracking-wider mb-1.5" style={{ color: topicColor }}>
              {lang === "ar" ? "الرسالة" : "Body"}
            </div>
            <div className="space-y-2 text-[10px]">
              <div>
                <span className="font-bold text-muted-foreground">
                  {lang === "ar" ? "البريد القديم: " : "Old Email: "}
                </span>
                <Typewriter text="old@email.com" speed={35} delay={0.4} className="font-mono" />
              </div>
              <div>
                <span className="font-bold" style={{ color: topicColor }}>
                  {lang === "ar" ? "البريد الجديد: " : "New Email: "}
                </span>
                <Typewriter text="new@email.com" speed={35} delay={1.6} className="font-mono" style={{ color: topicColor }} />
              </div>
              <div>
                <span className="font-bold text-muted-foreground">
                  {lang === "ar" ? "السبب: " : "Reason: "}
                </span>
                <Typewriter
                  text={lang === "ar" ? "فقدت الوصول للبريد القديم" : "Lost access to old email"}
                  speed={30}
                  delay={2.8}
                  className="text-foreground/90"
                />
              </div>
            </div>
          </div>
        </div>
      </BrowserMockup>
    </div>
  );
}

/* ===== Scene 4: send — send + loading ===== */
export function Send({ topicColor, lang }: P) {
  const [state, setState] = useState<"idle" | "loading" | "waiting">("idle");
  useEffect(() => {
    const t1 = setTimeout(() => setState("loading"), 600);
    const t2 = setTimeout(() => setState("waiting"), 2200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div className="w-full max-w-md mx-auto">
      <BrowserMockup url="mail.app.com">
        <div className="p-4 min-h-[280px] grid place-items-center">
          <div className="text-center w-full">
            <AnimatePresence mode="wait">
              {state === "idle" && (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex justify-end"
                >
                  <LoadingButton
                    label={lang === "ar" ? "إرسال البريد" : "Send Email"}
                    loadingLabel=""
                    topicColor={topicColor}
                    state="idle"
                  />
                </motion.div>
              )}
              {state === "loading" && (
                <motion.div
                  key="loading"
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
                    {lang === "ar" ? "جارٍ الإرسال..." : "Sending..."}
                  </div>
                </motion.div>
              )}
              {state === "waiting" && (
                <motion.div
                  key="waiting"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center"
                >
                  <motion.div
                    className="w-12 h-12 rounded-full mx-auto mb-3 grid place-items-center"
                    style={{ background: `${topicColor}20` }}
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <Clock className="w-5 h-5" strokeWidth={1.75} style={{ color: topicColor }} />
                  </motion.div>
                  <div className="text-xs font-semibold mb-1">
                    {lang === "ar" ? "تم الإرسال" : "Email sent"}
                  </div>
                  <div className="text-[10px] text-muted-foreground max-w-[220px] mx-auto">
                    {lang === "ar" ? "المدير سيراجع الطلب ويرفع لقطة الشاشة" : "Manager will review and upload a screenshot"}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </BrowserMockup>
    </div>
  );
}

/* ===== Scene 5: updated — manager uploads screenshot + success ===== */
export function Updated({ topicColor, lang }: P) {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    const timers = [600, 1500, 2600].map((t) => setTimeout(() => setPhase((p) => p + 1), t));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="w-full max-w-md mx-auto relative">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl glass-strong p-5"
        style={{ boxShadow: `inset 0 0 0 1px ${topicColor}30` }}
      >
        <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-3">
          {lang === "ar" ? "منصة الأفيلييت" : "Affiliate Platform"}
        </div>

        {/* Manager uploading */}
        <div className="space-y-2 mb-4">
          {[
            { label: "Affiliate ID", value: "AFF-105231", show: phase >= 0 },
            { label: lang === "ar" ? "البريد القديم" : "Old Email", value: "old@email.com", show: phase >= 1 },
            { label: lang === "ar" ? "البريد الجديد" : "New Email", value: "new@email.com", show: phase >= 1, highlight: true },
          ].map((f, i) => (
            <AnimatePresence key={i}>
              {f.show && (
                <motion.div
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="rounded-md px-3 py-1.5 flex items-center justify-between"
                  style={
                    f.highlight
                      ? {
                          background: `${topicColor}15`,
                          boxShadow: `inset 0 0 0 1px ${topicColor}40`,
                        }
                      : {
                          background: "var(--muted)",
                          boxShadow: "inset 0 0 0 1px var(--border)",
                        }
                  }
                >
                  <div className="text-[9px] uppercase tracking-wider text-muted-foreground">
                    {f.label}
                  </div>
                  <div
                    className="text-[10px] font-mono"
                    style={f.highlight ? { color: topicColor } : undefined}
                  >
                    {f.value}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          ))}
        </div>

        {/* Upload progress */}
        {phase >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-md p-3 mb-3"
            style={{ background: "var(--muted)" }}
          >
            <div className="flex items-center gap-2 mb-2">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-3.5 h-3.5 rounded-full border-2 border-border"
                style={{ borderTopColor: topicColor }}
              />
              <span className="text-[10px] text-muted-foreground">
                {lang === "ar" ? "المدير يرفع لقطة الشاشة..." : "Manager uploading screenshot..."}
              </span>
            </div>
            <div className="h-1 bg-border rounded-full overflow-hidden">
              <motion.div
                className="h-full"
                style={{ background: topicColor }}
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1, delay: 0.3 }}
              />
            </div>
          </motion.div>
        )}

        {/* Success state */}
        <AnimatePresence>
          {phase >= 3 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-md py-2.5 text-center text-xs font-bold text-white"
              style={{ background: "var(--success)" }}
            >
              ✓ {lang === "ar" ? "تم تحديث البريد بنجاح" : "Email Updated Successfully"}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {phase >= 3 && <ConfettiBurst color={topicColor} />}
    </div>
  );
}

export const ChangeEmailScenes = {
  "open-new": OpenNew,
  compose: Compose,
  type: Type,
  send: Send,
  updated: Updated,
};
