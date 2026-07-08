"use client";
import { motion } from "framer-motion";
import type { Lang } from "@/lib/i18n";

/**
 * Stage illustrations: lightweight motion graphics built with SVG + Framer Motion.
 * Each is keyed by Stage.illustration.
 */

interface Props {
  kind: string;
  lang: Lang;
}

const fadeUp = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
};

export function StageIllustration({ kind, lang }: Props) {
  const isAr = lang === "ar";

  switch (kind) {
    case "welcome":
      return <WelcomeArt isAr={isAr} />;
    case "affFlow":
      return <AffFlowArt isAr={isAr} />;
    case "account":
      return <AccountArt isAr={isAr} />;
    case "dashboard":
      return <DashboardArt isAr={isAr} />;
    case "channels":
      return <ChannelsArt isAr={isAr} />;
    case "commission":
      return <CommissionArt isAr={isAr} />;
    case "reports":
      return <ReportsArt isAr={isAr} />;
    case "withdraw":
      return <WithdrawArt isAr={isAr} />;
    case "conditions":
      return <ConditionsArt isAr={isAr} />;
    case "emailChange":
      return <EmailArt isAr={isAr} />;
    case "demo":
      return <DemoArt isAr={isAr} />;
    case "mistakes":
      return <MistakesArt isAr={isAr} />;
    case "support":
      return <SupportArt isAr={isAr} />;
    case "faq":
      return <FaqArt isAr={isAr} />;
    case "exam":
      return <ExamArt isAr={isAr} />;
    default:
      return null;
  }
}

/* ---------- shared bits ---------- */

function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-border/70 bg-card/70 backdrop-blur-sm p-4 shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-semibold">
      {children}
    </span>
  );
}

/* ---------- 1 Welcome ---------- */

function WelcomeArt({ isAr }: { isAr: boolean }) {
  const t = (ar: string, en: string) => (isAr ? ar : en);
  return (
    <div className="relative w-full h-full grid place-items-center overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-60" />
      <motion.div
        className="relative z-10 text-center"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <motion.div
          className="mx-auto mb-6 grid place-items-center w-24 h-24 rounded-3xl bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-xl"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg viewBox="0 0 24 24" className="w-12 h-12" fill="none">
            <path
              d="M12 2L14 9L21 12L14 15L12 22L10 15L3 12L10 9L12 2Z"
              fill="currentColor"
            />
          </svg>
        </motion.div>
        <h3 className="text-2xl font-bold mb-2">
          {t("أهلاً بك في الأكاديمية", "Welcome to the Academy")}
        </h3>
        <div className="flex justify-center gap-2 mt-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.span
              key={i}
              className="w-2 h-2 rounded-full bg-primary"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{
                duration: 1.4,
                repeat: Infinity,
                delay: i * 0.18,
              }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

/* ---------- 2 Affiliate flow ---------- */

function AffFlowArt({ isAr }: { isAr: boolean }) {
  const steps = isAr
    ? ["الشركة", "Affiliate", "اللاعبون", "العمولة"]
    : ["Company", "Affiliate", "Players", "Commission"];
  return (
    <div className="w-full h-full grid place-items-center p-4">
      <div className="w-full max-w-xl flex flex-col gap-3">
        {steps.map((s, i) => (
          <motion.div
            key={s}
            initial={{ opacity: 0, x: isAr ? 40 : -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.25, duration: 0.5 }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-full bg-primary/15 text-primary grid place-items-center font-bold text-sm shrink-0">
              {i + 1}
            </div>
            <div className="flex-1 rounded-xl border border-border/70 bg-card/80 px-4 py-3 font-semibold text-sm shadow-sm">
              {s}
            </div>
            {i < steps.length - 1 && (
              <motion.svg
                className={`absolute ${isAr ? "right-2" : "left-2"} opacity-0`}
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
              />
            )}
          </motion.div>
        ))}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="text-center mt-2"
        >
          <Pill>↻ {isAr ? "دورة الأرباح" : "Earnings loop"}</Pill>
        </motion.div>
      </div>
    </div>
  );
}

/* ---------- 3 Account ---------- */

function AccountArt({ isAr }: { isAr: boolean }) {
  const fields = isAr
    ? ["البريد", "الهاتف", "البروموكود", "Affiliate ID"]
    : ["Email", "Phone", "Promo code", "Affiliate ID"];
  return (
    <div className="w-full h-full grid place-items-center p-4">
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.5 }}
        className="w-full max-w-sm rounded-2xl border border-border/70 bg-card/90 p-5 shadow-md"
      >
        <div className="flex items-center gap-2 mb-4">
          <div className="w-9 h-9 rounded-full bg-primary/15 grid place-items-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="8" r="4" fill="currentColor" className="text-primary" />
              <path d="M4 20c0-4 4-6 8-6s8 2 8 6" fill="currentColor" className="text-primary" />
            </svg>
          </div>
          <div className="font-bold text-sm">
            {isAr ? "بيانات الحساب" : "Account data"}
          </div>
        </div>
        <div className="space-y-2.5">
          {fields.map((f, i) => (
            <motion.div
              key={f}
              initial={{ opacity: 0, x: isAr ? 10 : -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.12 }}
              className="flex items-center gap-2"
            >
              <div className="w-20 text-xs text-muted-foreground">{f}</div>
              <motion.div
                className="flex-1 h-8 rounded-md bg-muted"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.15 }}
              />
            </motion.div>
          ))}
        </div>
        <motion.button
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-4 w-full rounded-lg bg-primary text-primary-foreground py-2 text-xs font-semibold"
        >
          {isAr ? "تفعيل الحساب" : "Activate account"}
        </motion.button>
      </motion.div>
    </div>
  );
}

/* ---------- 4 Dashboard ---------- */

function DashboardArt({ isAr }: { isAr: boolean }) {
  const tiles = isAr
    ? ["Dashboard", "Reports", "Finance", "Support"]
    : ["Dashboard", "Reports", "Finance", "Support"];
  return (
    <div className="w-full h-full grid place-items-center p-4">
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md rounded-2xl border border-border/70 bg-card/90 p-4 shadow-md"
      >
        <div className="flex items-center justify-between mb-3">
          <div className="text-xs font-bold">
            {isAr ? "لوحة التحكم" : "Dashboard"}
          </div>
          <Pill>
            {isAr ? "Affiliate ID: 105231" : "Affiliate ID: 105231"}
          </Pill>
        </div>
        <div className="grid grid-cols-2 gap-2 mb-3">
          {tiles.map((t, i) => (
            <motion.div
              key={t}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="rounded-lg border border-border/60 bg-muted/40 px-3 py-3 text-xs font-semibold"
            >
              {t}
            </motion.div>
          ))}
        </div>
        <div className="rounded-lg bg-gradient-to-r from-primary/15 to-accent/15 p-3 flex items-center justify-between">
          <div>
            <div className="text-[10px] text-muted-foreground">
              {isAr ? "رصيد متاح" : "Available balance"}
            </div>
            <div className="text-lg font-bold">$1,248.50</div>
          </div>
          <motion.div
            animate={{ rotate: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-2xl"
          >
            💸
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

/* ---------- 5 Channels ---------- */

function ChannelsArt({ isAr }: { isAr: boolean }) {
  const channels = isAr
    ? [
        { n: "Facebook", c: "#1877F2" },
        { n: "Telegram", c: "#26A5E4" },
        { n: "TikTok", c: "#000000" },
        { n: "Instagram", c: "#E1306C" },
        { n: "YouTube", c: "#FF0000" },
        { n: "Website", c: "#10B981" },
        { n: "SEO", c: "#F59E0B" },
        { n: "Paid Ads", c: "#8B5CF6" },
      ]
    : [
        { n: "Facebook", c: "#1877F2" },
        { n: "Telegram", c: "#26A5E4" },
        { n: "TikTok", c: "#000000" },
        { n: "Instagram", c: "#E1306C" },
        { n: "YouTube", c: "#FF0000" },
        { n: "Website", c: "#10B981" },
        { n: "SEO", c: "#F59E0B" },
        { n: "Paid Ads", c: "#8B5CF6" },
      ];
  return (
    <div className="w-full h-full grid place-items-center p-4">
      <div className="w-full max-w-md">
        <div className="grid grid-cols-4 gap-2">
          {channels.map((ch, i) => (
            <motion.div
              key={ch.n}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ y: -4 }}
              className="aspect-square rounded-xl bg-card border border-border/60 grid place-items-center font-bold text-[10px] shadow-sm"
            >
              <div
                className="w-7 h-7 rounded-lg mb-1"
                style={{ backgroundColor: ch.c }}
              />
              {ch.n}
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-3 text-center"
        >
          <Pill>{isAr ? "اختر قناتك" : "Pick your channel"}</Pill>
        </motion.div>
      </div>
    </div>
  );
}

/* ---------- 6 Commission flow ---------- */

function CommissionArt({ isAr }: { isAr: boolean }) {
  const bars = [40, 65, 50, 80, 95];
  return (
    <div className="w-full h-full grid place-items-center p-4">
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md rounded-2xl border border-border/70 bg-card/90 p-5 shadow-md"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="text-xs font-bold">
            {isAr ? "تدفق العمولة" : "Commission flow"}
          </div>
          <Pill>Hold: 14d</Pill>
        </div>
        <div className="flex items-end justify-between gap-2 h-28 mb-3">
          {bars.map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ delay: i * 0.12, duration: 0.5, ease: "easeOut" }}
              className="flex-1 rounded-t-md bg-gradient-to-t from-primary to-accent"
            />
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2 text-[10px] text-center">
          <div className="rounded-md bg-muted p-2">
            <div className="font-bold">FTD</div>
            <div className="text-primary">12</div>
          </div>
          <div className="rounded-md bg-muted p-2">
            <div className="font-bold">Net Rev</div>
            <div className="text-primary">$840</div>
          </div>
          <div className="rounded-md bg-muted p-2">
            <div className="font-bold">Comm</div>
            <div className="text-primary">$252</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* ---------- 7 Reports ---------- */

function ReportsArt({ isAr }: { isAr: boolean }) {
  const rows = [
    { d: "12 Jun", p: 8, f: 3, c: "$84" },
    { d: "13 Jun", p: 12, f: 5, c: "$140" },
    { d: "14 Jun", p: 6, f: 2, c: "$56" },
    { d: "15 Jun", p: 15, f: 7, c: "$196" },
  ];
  const cols = isAr
    ? ["التاريخ", "لاعبون", "FTD", "العمولة"]
    : ["Date", "Players", "FTD", "Comm."];
  return (
    <div className="w-full h-full grid place-items-center p-4">
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md rounded-2xl border border-border/70 bg-card/90 p-4 shadow-md"
      >
        <div className="flex items-center justify-between mb-3">
          <div className="text-xs font-bold">
            {isAr ? "تقرير الأداء" : "Performance report"}
          </div>
          <div className="text-[10px] text-muted-foreground">
            {isAr ? "12–15 يونيو" : "Jun 12–15"}
          </div>
        </div>
        <div className="rounded-lg border border-border/60 overflow-hidden">
          <div className="grid grid-cols-4 bg-muted/60 text-[10px] font-bold px-2 py-1.5">
            {cols.map((c) => (
              <div key={c}>{c}</div>
            ))}
          </div>
          {rows.map((r, i) => (
            <motion.div
              key={r.d}
              initial={{ opacity: 0, x: isAr ? 10 : -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.12 }}
              className="grid grid-cols-4 px-2 py-1.5 text-[11px] border-t border-border/40"
            >
              <div>{r.d}</div>
              <div>{r.p}</div>
              <div className="text-primary font-semibold">{r.f}</div>
              <div className="text-accent font-semibold">{r.c}</div>
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-3 flex justify-end"
        >
          <span className="rounded-md bg-primary text-primary-foreground px-3 py-1 text-[10px] font-bold">
            {isAr ? "Generate Report" : "Generate Report"}
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ---------- 8 Withdraw ---------- */

function WithdrawArt({ isAr }: { isAr: boolean }) {
  return (
    <div className="w-full h-full grid place-items-center p-4">
      <div className="w-full max-w-md grid grid-cols-2 gap-3">
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5 }}
          className="rounded-2xl border border-border/70 bg-card/90 p-4 shadow-md"
        >
          <div className="w-10 h-10 rounded-xl bg-primary/15 text-primary grid place-items-center mb-3">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="6" width="18" height="12" rx="2" fill="currentColor" />
              <circle cx="12" cy="12" r="2.5" fill="white" />
            </svg>
          </div>
          <div className="font-bold text-xs mb-1">
            {isAr ? "حساب اللاعب" : "Player Account"}
          </div>
          <div className="text-[10px] text-muted-foreground">
            {isAr ? "تحويل داخلي سريع" : "Fast internal transfer"}
          </div>
        </motion.div>
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="rounded-2xl border border-border/70 bg-card/90 p-4 shadow-md"
        >
          <div className="w-10 h-10 rounded-xl bg-accent/15 text-accent grid place-items-center mb-3">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
              <text x="12" y="16" textAnchor="middle" fontSize="9" fill="currentColor" fontWeight="bold">
                $
              </text>
            </svg>
          </div>
          <div className="font-bold text-xs mb-1">
            {isAr ? "محفظة Crypto" : "Crypto Wallet"}
          </div>
          <div className="text-[10px] text-muted-foreground">
            {isAr ? "USDT عالمي" : "Global USDT"}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="col-span-2 rounded-xl bg-gradient-to-r from-primary/15 to-accent/15 p-3 flex items-center justify-between"
        >
          <div className="text-xs">
            <div className="font-bold">
              {isAr ? "فتح تذكرة" : "Open a ticket"}
            </div>
            <div className="text-[10px] text-muted-foreground">
              {isAr ? "معالجة خلال 24–72 ساعة" : "Processed within 24–72h"}
            </div>
          </div>
          <motion.div
            animate={{ x: [0, 4, 0] }}
            transition={{ duration: 1.2, repeat: Infinity }}
            className="text-primary text-xl"
          >
            →
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

/* ---------- 9 Conditions ---------- */

function ConditionsArt({ isAr }: { isAr: boolean }) {
  const items = isAr
    ? [
        { k: "الحد الأدنى", v: "$100" },
        { k: "FTD مطلوب", v: "3" },
        { k: "Hold", v: "14d" },
        { k: "موعد السحب", v: "15/30" },
      ]
    : [
        { k: "Minimum", v: "$100" },
        { k: "Required FTD", v: "3" },
        { k: "Hold", v: "14d" },
        { k: "Payout", v: "15/30" },
      ];
  return (
    <div className="w-full h-full grid place-items-center p-4">
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md rounded-2xl border border-border/70 bg-card/90 p-5 shadow-md"
      >
        <div className="text-xs font-bold mb-4 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-primary" />
          {isAr ? "شروط السحب" : "Withdrawal conditions"}
        </div>
        <div className="grid grid-cols-2 gap-2">
          {items.map((it, i) => (
            <motion.div
              key={it.k}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.12 }}
              className="rounded-xl border border-border/60 bg-muted/40 p-3"
            >
              <div className="text-[10px] text-muted-foreground">{it.k}</div>
              <div className="text-lg font-bold text-primary">{it.v}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

/* ---------- 10 Email change ---------- */

function EmailArt({ isAr }: { isAr: boolean }) {
  return (
    <div className="w-full h-full grid place-items-center p-4">
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.5 }}
        className="w-full max-w-sm"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <motion.div
            initial={{ opacity: 0.4, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="rounded-lg border border-border/60 bg-muted/60 px-3 py-2 text-xs line-through opacity-60"
          >
            old@email.com
          </motion.div>
          <motion.div
            animate={{ x: [0, 4, 0] }}
            transition={{ duration: 1.2, repeat: Infinity }}
            className="text-primary text-xl"
          >
            →
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="rounded-lg border border-primary/40 bg-primary/10 px-3 py-2 text-xs font-semibold text-primary"
          >
            new@email.com
          </motion.div>
        </div>
        <Card>
          <div className="text-[10px] text-muted-foreground mb-1">
            {isAr ? "عبر تذكرة Support" : "Via Support ticket"}
          </div>
          <div className="text-xs">
            {isAr
              ? "أرفق: البريد القديم + الجديد + Affiliate ID + الهاتف + السبب"
              : "Attach: old + new email + Affiliate ID + phone + reason"}
          </div>
        </Card>
      </motion.div>
    </div>
  );
}

/* ---------- 11 Demo ---------- */

function DemoArt({ isAr }: { isAr: boolean }) {
  return (
    <div className="w-full h-full grid place-items-center p-4">
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.5 }}
        className="w-full max-w-sm rounded-2xl border border-dashed border-primary/50 bg-primary/5 p-5 text-center"
      >
        <motion.div
          animate={{ rotate: [0, 8, -8, 0] }}
          transition={{ duration: 2.4, repeat: Infinity }}
          className="mx-auto w-14 h-14 rounded-2xl bg-primary text-primary-foreground grid place-items-center mb-3 text-2xl"
        >
          🧪
        </motion.div>
        <div className="font-bold mb-1">
          {isAr ? "حساب تجريبي" : "Demo account"}
        </div>
        <div className="text-[11px] text-muted-foreground mb-3">
          {isAr
            ? "جرّب الخدمة قبل التسويق لها"
            : "Try the service before marketing"}
        </div>
        <div className="inline-flex items-center gap-1 rounded-full bg-primary text-primary-foreground px-3 py-1 text-[10px] font-bold">
          {isAr ? "رصيد: $1,000 تجريبي" : "Balance: $1,000 demo"}
        </div>
      </motion.div>
    </div>
  );
}

/* ---------- 12 Mistakes ---------- */

function MistakesArt({ isAr }: { isAr: boolean }) {
  const items = isAr
    ? [
        "Duplicate Account",
        "Spam",
        "Fake Traffic",
        "Cookie Stuffing",
        "Copy Brand",
        "Fake Ads",
      ]
    : [
        "Duplicate Account",
        "Spam",
        "Fake Traffic",
        "Cookie Stuffing",
        "Copy Brand",
        "Fake Ads",
      ];
  return (
    <div className="w-full h-full grid place-items-center p-4">
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md rounded-2xl border border-destructive/30 bg-destructive/5 p-4"
      >
        <div className="text-xs font-bold text-destructive mb-3 flex items-center gap-2">
          <span>⚠</span>
          {isAr ? "مخالفات تؤدي للإيقاف" : "Violations lead to a ban"}
        </div>
        <div className="grid grid-cols-2 gap-2">
          {items.map((it, i) => (
            <motion.div
              key={it}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="rounded-lg border border-destructive/20 bg-card/70 px-2.5 py-2 text-[11px] font-semibold flex items-center gap-1.5"
            >
              <span className="text-destructive">×</span>
              {it}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

/* ---------- 13 Support ---------- */

function SupportArt({ isAr }: { isAr: boolean }) {
  const teams = isAr
    ? [
        { n: "Marketing", c: "var(--primary)" },
        { n: "Design", c: "var(--accent)" },
        { n: "Content", c: "var(--chart-3)" },
        { n: "Affiliate", c: "var(--chart-4)" },
        { n: "Telegram", c: "var(--chart-5)" },
      ]
    : [
        { n: "Marketing", c: "var(--primary)" },
        { n: "Design", c: "var(--accent)" },
        { n: "Content", c: "var(--chart-3)" },
        { n: "Affiliate", c: "var(--chart-4)" },
        { n: "Telegram", c: "var(--chart-5)" },
      ];
  return (
    <div className="w-full h-full grid place-items-center p-4">
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="flex flex-col gap-2">
          {teams.map((t, i) => (
            <motion.div
              key={t.n}
              initial={{ opacity: 0, x: isAr ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-3 rounded-xl border border-border/60 bg-card/80 px-3 py-2.5 shadow-sm"
            >
              <div
                className="w-2 h-8 rounded-full"
                style={{ backgroundColor: t.c }}
              />
              <div className="text-xs font-semibold">{t.n}</div>
              <div className="ms-auto text-[10px] text-muted-foreground">
                {isAr ? "متاح" : "available"}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

/* ---------- 14 FAQ ---------- */

function FaqArt({ isAr }: { isAr: boolean }) {
  const qs = isAr
    ? ["كيف أسحب؟", "كيف أغيّر البريد؟", "ما هو Hold؟", "ما هو FTD؟", "متى تصل العمولة؟"]
    : ["How to withdraw?", "Change email?", "What's Hold?", "What's FTD?", "When does commission arrive?"];
  return (
    <div className="w-full h-full grid place-items-center p-4">
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="space-y-2">
          {qs.map((q, i) => (
            <motion.div
              key={q}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="rounded-xl border border-border/60 bg-card/80 px-3 py-2.5 text-xs font-semibold flex items-center gap-2 shadow-sm"
            >
              <span className="w-5 h-5 rounded-full bg-primary/15 text-primary grid place-items-center text-[10px]">
                ?
              </span>
              {q}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

/* ---------- 15 Exam ---------- */

function ExamArt({ isAr }: { isAr: boolean }) {
  return (
    <div className="w-full h-full grid place-items-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="relative w-44 h-44 grid place-items-center"
      >
        <motion.div
          className="absolute inset-0 rounded-full border-4 border-primary/30"
          animate={{ rotate: 360 }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        />
        <div className="absolute inset-3 rounded-full bg-gradient-to-br from-primary to-accent grid place-items-center text-primary-foreground shadow-xl">
          <div className="text-center">
            <div className="text-3xl mb-1">🏆</div>
            <div className="text-[10px] font-bold px-2">
              {isAr ? "اجتز الاختبار" : "Pass the exam"}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
