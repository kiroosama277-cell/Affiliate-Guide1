"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import type { Lang } from "@/lib/topics-data";
import { settings } from "@/lib/topics-data";
import { BrowserMockup, GlowPulse, LoadingButton } from "@/components/scene-primitives";
import { ArrowRight, ArrowLeft, User, Phone, Mail, Ticket, Lock, type LucideIcon } from "lucide-react";

type P = { topicColor: string; lang: Lang };

/* ===== Scene 1: registration form auto-fills ===== */
export function Form({ topicColor, lang }: P) {
  const [filled, setFilled] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const timers = [600, 1200, 1800, 2400, 3000].map((t, i) =>
      setTimeout(() => setFilled(i + 1), t)
    );
    const tSuccess = setTimeout(() => setShowSuccess(true), 3500);
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(tSuccess);
    };
  }, []);

  const fields: { label: string; value: string; icon: LucideIcon }[] = [
    { label: lang === "ar" ? "الاسم" : "Name", value: "Ahmed Mohamed", icon: User },
    { label: lang === "ar" ? "رقم الهاتف" : "Phone Number", value: "+20 100 123 4567", icon: Phone },
    { label: "Email", value: "affiliate@email.com", icon: Mail },
    { label: lang === "ar" ? "بروموكود" : "Promo Code", value: "WELCOME10", icon: Ticket },
    { label: lang === "ar" ? "كلمة المرور" : "Password", value: "••••••••", icon: Lock },
  ];

  return (
    <div className="w-full max-w-md mx-auto">
      <BrowserMockup url="1xbetpartners.com/register">
        <div className="p-5">
          <div className="text-center mb-4">
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-base font-bold mb-0.5"
            >
              {lang === "ar" ? "تسجيل حساب أفيلييت" : "Affiliate Registration"}
            </motion.div>
            <div className="text-[10px] text-muted-foreground">
              {lang === "ar" ? "املأ البيانات لإنشاء حسابك" : "Fill in your details to create your account"}
            </div>
          </div>

          <div className="space-y-2.5 mb-4">
            {fields.map((f, i) => {
              const isFilled = filled > i;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="rounded-md px-3 py-2 flex items-center gap-2.5"
                  style={{
                    background: isFilled ? `${topicColor}10` : "var(--muted)",
                    boxShadow: isFilled
                      ? `inset 0 0 0 1px ${topicColor}40`
                      : "inset 0 0 0 1px var(--border)",
                  }}
                >
                  <f.icon className="w-3.5 h-3.5 text-foreground/70" strokeWidth={1.75} />
                  <div className="flex-1 min-w-0">
                    <div className="text-[9px] uppercase tracking-wider text-muted-foreground">
                      {f.label}
                    </div>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: isFilled ? 1 : 0.3 }}
                      className="text-xs font-mono"
                      style={isFilled ? { color: topicColor } : undefined}
                    >
                      {isFilled ? f.value : "…"}
                    </motion.div>
                  </div>
                  {isFilled && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-4 h-4 rounded-full grid place-items-center text-[8px] text-white"
                      style={{ background: "var(--success)" }}
                    >
                      ✓
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {showSuccess ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-md py-2.5 text-center text-xs font-bold text-white"
                style={{ background: "var(--success)" }}
              >
                ✓ {lang === "ar" ? "تم إنشاء الحساب بنجاح" : "Account Created Successfully"}
              </motion.div>
            ) : (
              <motion.div
                key="register"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex justify-center"
              >
                <GlowPulse color={topicColor}>
                  <LoadingButton
                    label={lang === "ar" ? "تسجيل" : "Register"}
                    loadingLabel=""
                    topicColor={topicColor}
                    state="idle"
                  />
                </GlowPulse>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </BrowserMockup>
    </div>
  );
}

/* ===== Scene 2: success — Register Now button links to real registration ===== */
export function Success({ topicColor, lang }: P) {
  const isAr = lang === "ar";
  return (
    <div className="w-full max-w-md mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative rounded-2xl glass-strong p-8 overflow-hidden"
        style={{ boxShadow: `inset 0 0 0 1px ${topicColor}30, 0 24px 64px -16px ${topicColor}40` }}
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{ background: `radial-gradient(ellipse at top, ${topicColor}30, transparent 60%)` }}
        />

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.2 }}
          className="relative w-16 h-16 rounded-full mx-auto mb-4 grid place-items-center"
          style={{ background: "var(--success)", boxShadow: "0 8px 24px -4px rgba(16,185,129,0.5)" }}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path d="M5 12l5 5L20 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="relative"
        >
          <h3 className="text-lg font-bold mb-1">
            {isAr ? "جاهز للانطلاق؟" : "Ready to start?"}
          </h3>
          <p className="text-xs text-muted-foreground mb-6 max-w-[280px] mx-auto leading-relaxed">
            {isAr
              ? "اضغط الزر أدناه للتسجيل في برنامج الشركاء الرسمي."
              : "Click the button below to register at the official affiliate program."}
          </p>

          <motion.a
            href={settings.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="relative inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white overflow-hidden"
            style={{
              background: `linear-gradient(120deg, ${topicColor}, ${topicColor}80)`,
              boxShadow: `0 12px 32px -8px ${topicColor}80`,
            }}
          >
            <motion.span
              className="absolute inset-0"
              animate={{
                background: [
                  `linear-gradient(120deg, ${topicColor}, ${topicColor}80)`,
                  `linear-gradient(120deg, ${topicColor}80, ${topicColor})`,
                  `linear-gradient(120deg, ${topicColor}, ${topicColor}80)`,
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <span className="relative z-10 flex items-center gap-2">
              {isAr ? "سجّل الآن" : "Register Now"}
              {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </span>
          </motion.a>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-4 text-[10px] text-muted-foreground font-mono"
          >
            {settings.registrationUrl}
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export const RegisterScenes = {
  form: Form,
  success: Success,
};
