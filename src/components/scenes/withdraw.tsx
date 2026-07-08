"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import type { Lang } from "@/lib/topics-data";
import { settings } from "@/lib/topics-data";
import {
  BrowserMockup,
  Typewriter,
  LoadingButton,
  MailboxMockup,
  ConfettiBurst,
  GlowPulse,
  AnimatedCounter,
} from "@/components/scene-primitives";
import { Wallet, User, Mail, Clock, Inbox, Banknote } from "lucide-react";

type P = { topicColor: string; lang: Lang };

/* ===== Scene 1: requirements — wallet counter $0→30 + 6 players turn active ===== */
export function Requirements({ topicColor, lang }: P) {
  const TOTAL_PLAYERS = 6;
  const [active, setActive] = useState(0);

  useEffect(() => {
    // Activate one player every ~600ms, up to 6
    const timers = Array.from({ length: TOTAL_PLAYERS }).map((_, i) =>
      setTimeout(() => setActive(i + 1), 600 + i * 600)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="space-y-4">
        {/* Wallet balance card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl glass-strong p-5"
          style={{ boxShadow: `inset 0 0 0 1px ${topicColor}30` }}
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">
                {lang === "ar" ? "رصيدك" : "Your balance"}
              </div>
              <div className="text-3xl font-bold" style={{ color: topicColor }}>
                $<AnimatedCounter value={30} delay={0.4} duration={2} />
              </div>
            </div>
            <motion.div
              animate={{ y: [0, -6, 0], rotate: [0, 5, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className="text-foreground/70"
            >
              <Wallet className="w-8 h-8" strokeWidth={1.5} />
            </motion.div>
          </div>
          <div className="mt-3 pt-3 border-t border-border/50 flex items-center justify-between text-[10px]">
            <span className="text-muted-foreground uppercase tracking-wider">
              {lang === "ar" ? "الحد الأدنى للسحب" : "Minimum withdrawal"}
            </span>
            <span className="font-bold" style={{ color: topicColor }}>
              $30 ✓
            </span>
          </div>
        </motion.div>

        {/* Active players requirement */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-2xl glass-strong p-5"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
              {lang === "ar" ? "اللاعبون النشطون" : "Active players"}
            </div>
            <div className="text-xs font-bold" style={{ color: topicColor }}>
              {active}/{TOTAL_PLAYERS}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {Array.from({ length: TOTAL_PLAYERS }).map((_, i) => {
              const isActive = i < active;
              return (
                <motion.div
                  key={i}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.6 + i * 0.6, type: "spring" }}
                  className="flex flex-col items-center gap-1"
                >
                  <motion.div
                    animate={isActive ? { y: [0, -4, 0] } : {}}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.2, ease: "easeInOut" }}
                    className="w-11 h-11 rounded-full grid place-items-center relative"
                    style={{
                      background: isActive
                        ? "var(--muted)"
                        : "var(--muted)",
                      boxShadow: isActive
                        ? `0 0 24px ${topicColor}80, inset 0 0 0 1px ${topicColor}60`
                        : "inset 0 0 0 1px var(--border)",
                    }}
                  >
                    <User
                      className="w-4 h-4"
                      strokeWidth={1.75}
                      style={{ color: isActive ? topicColor : "var(--muted-foreground)" }}
                    />
                    {isActive && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-1 -right-1 w-4 h-4 rounded-full grid place-items-center text-[8px]"
                        style={{ background: "var(--success)" }}
                      >
                        ✓
                      </motion.div>
                    )}
                  </motion.div>
                  <span className="text-[9px] text-muted-foreground">
                    {lang === "ar" ? "لاعب" : "Player"} #{i + 1}
                  </span>
                </motion.div>
              );
            })}
          </div>
          <div className="mt-3 pt-3 border-t border-border/50 text-center text-[10px] text-muted-foreground">
            {lang === "ar" ? "الحد الأدنى: 6 لاعبين نشطين" : "Minimum: 6 active players"}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ===== Scene 2: create-account — phone + registration form fills ===== */
export function CreateAccount({ topicColor, lang }: P) {
  const [filled, setFilled] = useState(0);
  useEffect(() => {
    const timers = [600, 1200, 1800, 2400, 3000].map((t, i) =>
      setTimeout(() => setFilled(i + 1), t)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  const fields = [
    { label: lang === "ar" ? "الاسم" : "Name", value: "Ahmed Mohamed" },
    { label: lang === "ar" ? "الهاتف" : "Phone", value: "+20 100 123 4567" },
    { label: "Email", value: "player@email.com" },
    { label: lang === "ar" ? "كلمة المرور" : "Password", value: "••••••••" },
  ];
  const [showSuccess, setShowSuccess] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShowSuccess(true), 3400);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="w-full max-w-xs mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative w-full aspect-[9/16] max-h-[360px] rounded-[2rem] border-4 bg-background overflow-hidden"
        style={{
          borderColor: "var(--border)",
          boxShadow: `0 24px 48px -12px rgba(0,0,0,0.4), inset 0 0 0 1px ${topicColor}30`,
        }}
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-4 rounded-b-xl z-10" style={{ background: "var(--border)" }} />

        <div className="pt-8 p-3 h-full flex flex-col">
          <div className="text-center mb-3">
            <div className="text-[10px] font-bold" style={{ color: topicColor }}>
              {lang === "ar" ? "تسجيل لاعب جديد" : "New Player Registration"}
            </div>
            <div className="text-[8px] text-muted-foreground">1xBet</div>
          </div>

          <div className="space-y-2 flex-1">
            {fields.map((f, i) => {
              const isFilled = filled > i;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="rounded-md px-2.5 py-1.5"
                  style={{
                    background: isFilled ? `${topicColor}10` : "var(--muted)",
                    boxShadow: isFilled ? `inset 0 0 0 1px ${topicColor}40` : "inset 0 0 0 1px var(--border)",
                  }}
                >
                  <div className="text-[7px] uppercase tracking-wider text-muted-foreground">{f.label}</div>
                  <div className="text-[9px] font-mono" style={isFilled ? { color: topicColor } : undefined}>
                    {isFilled ? f.value : "…"}
                  </div>
                </motion.div>
              );
            })}
          </div>

          <AnimatePresence>
            {showSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-md py-2 text-center text-[10px] font-bold"
                style={{ background: "var(--success)", color: "white" }}
              >
                ✓ {lang === "ar" ? "تم إنشاء الحساب" : "Account Created"}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-md py-2 text-center text-[10px] font-bold text-primary-foreground"
                style={{ background: topicColor }}
              >
                {lang === "ar" ? "تسجيل" : "Register"}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

/* ===== Scene 3: compose-email — email client types itself ===== */
export function ComposeEmail({ topicColor, lang }: P) {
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
            <GlowPulse color={topicColor}>
              <div className="rounded-md px-3 py-1.5" style={{ background: "var(--muted)" }}>
                <div className="text-[9px] uppercase tracking-wider text-muted-foreground">
                  {lang === "ar" ? "من" : "From"}
                </div>
                <Typewriter text="affiliate@email.com" speed={35} delay={0.4} className="text-[10px] font-mono" />
              </div>
            </GlowPulse>
            <GlowPulse color={topicColor} delay={0.8}>
              <div className="rounded-md px-3 py-1.5" style={{ background: `${topicColor}10`, boxShadow: `inset 0 0 0 1px ${topicColor}30` }}>
                <div className="text-[9px] uppercase tracking-wider" style={{ color: topicColor }}>
                  {lang === "ar" ? "إلى" : "To"}
                </div>
                <Typewriter text={settings.supportEmail} speed={35} delay={1.2} className="text-[10px] font-mono" style={{ color: topicColor }} />
              </div>
            </GlowPulse>
            <GlowPulse color={topicColor} delay={1.6}>
              <div className="rounded-md px-3 py-1.5" style={{ background: "var(--muted)" }}>
                <div className="text-[9px] uppercase tracking-wider text-muted-foreground">
                  {lang === "ar" ? "الموضوع" : "Subject"}
                </div>
                <Typewriter text={lang === "ar" ? "طلب سحب عمولة" : "Withdrawal Request"} speed={35} delay={2} className="text-[10px] font-mono" />
              </div>
            </GlowPulse>
          </div>

          <GlowPulse color={topicColor} delay={2.4}>
            <div
              className="rounded-md px-3 py-2 min-h-[100px]"
              style={{ background: "var(--muted)", boxShadow: `inset 0 0 0 1px ${topicColor}30` }}
            >
              <div className="text-[9px] uppercase tracking-wider mb-1" style={{ color: topicColor }}>
                {lang === "ar" ? "الرسالة" : "Body"}
              </div>
              <Typewriter
                text={
                  lang === "ar"
                    ? "Affiliate ID: AFF-105231\nPlayer ID: PLR-4821\n\nأرغب في سحب عمولتي بالكامل.\nشكراً."
                    : "Affiliate ID: AFF-105231\nPlayer ID: PLR-4821\n\nI want to withdraw my full commission.\nThank you."
                }
                speed={30}
                delay={2.8}
                className="text-[10px] text-foreground/90 leading-relaxed whitespace-pre-line"
              />
            </div>
          </GlowPulse>
        </div>
      </BrowserMockup>
    </div>
  );
}

/* ===== Scene 4: send — cursor clicks send → loading → waiting ===== */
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
        <div className="p-4 min-h-[280px] flex flex-col">
          <div className="opacity-50 mb-3">
            <div className="text-xs font-bold mb-1">
              {lang === "ar" ? "بريد جديد" : "New Message"}
            </div>
            <div className="text-[10px] text-muted-foreground">
              {lang === "ar" ? "إلى" : "To"}: {settings.supportEmail}
            </div>
          </div>

          <div className="flex-1 grid place-items-center">
            <AnimatePresence mode="wait">
              {state === "idle" && (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex justify-end w-full"
                >
                  <LoadingButton
                    label={lang === "ar" ? "إرسال" : "Send"}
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
                  className="text-center"
                >
                  <motion.div
                    className="w-12 h-12 rounded-full border-2 border-border border-t-foreground mx-auto mb-3"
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
                    {lang === "ar" ? "تم الإرسال" : "Sent"}
                  </div>
                  <div className="text-[10px] text-muted-foreground">
                    {lang === "ar" ? "في انتظار الموافقة..." : "Waiting For Approval..."}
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

/* ===== Scene 5: approval — email arrives + balance grows + confetti ===== */
export function Approval({ topicColor, lang }: P) {
  const [opened, setOpened] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setOpened(true), 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="w-full max-w-md mx-auto relative">
      <BrowserMockup url="mail.app.com">
        <div className="p-4 min-h-[300px]">
          <div className="text-xs font-bold mb-3 flex items-center gap-2">
            <Inbox className="w-4 h-4 text-foreground/70" strokeWidth={1.75} />
            <span>{lang === "ar" ? "صندوق الوارد" : "Inbox"}</span>
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="text-[9px] font-bold rounded-full px-1.5 py-0.5"
              style={{ background: topicColor, color: "white" }}
            >
              1
            </motion.span>
          </div>

          <MailboxMockup
            sender="Affiliate Support"
            subject={lang === "ar" ? "تمت الموافقة على طلب السحب" : "Withdrawal Approved"}
            body={
              opened
                ? lang === "ar"
                  ? "تمت الموافقة. مبلغ $1,248 قيد التحويل إلى محفظتك. سيصل خلال 24-72 ساعة."
                  : "Approved. $1,248 is being transferred. Arrives within 24-72h."
                : lang === "ar"
                  ? "اضغط لفتح الرسالة..."
                  : "Tap to open..."
            }
            topicColor={topicColor}
          >
            {opened && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-3 pt-3 border-t border-border/50 flex items-center justify-between"
              >
                <div>
                  <div className="text-[9px] uppercase tracking-wider text-muted-foreground">
                    {lang === "ar" ? "الرصيد الجديد" : "New balance"}
                  </div>
                  <motion.div
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    className="text-lg font-bold"
                    style={{ color: topicColor }}
                  >
                    $<AnimatedCounter value={1515} delay={0.6} />
                  </motion.div>
                </div>
                <motion.div
                  animate={{ y: [0, -4, 0], rotate: [0, 5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="text-foreground/70"
                >
                  <Banknote className="w-6 h-6" strokeWidth={1.5} />
                </motion.div>
              </motion.div>
            )}
          </MailboxMockup>
        </div>
      </BrowserMockup>

      {opened && <ConfettiBurst color={topicColor} />}
    </div>
  );
}

export const WithdrawScenes = {
  requirements: Requirements,
  "create-account": CreateAccount,
  "compose-email": ComposeEmail,
  send: Send,
  approval: Approval,
};
