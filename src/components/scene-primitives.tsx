"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import type { Lang } from "@/lib/topics-data";

/* ============================================================
 * SCENE PRIMITIVES — reusable animated building blocks.
 * Designed for premium SaaS feel. All glass-based, motion-driven.
 * ========================================================== */

/* ---------- Scene Canvas: the frame around every scene ---------- */
export function SceneCanvas({
  children,
  topicColor,
  className = "",
}: {
  children: ReactNode;
  topicColor: string;
  className?: string;
}) {
  return (
    <div
      className={`relative w-full rounded-2xl glass-strong overflow-hidden noise-overlay ${className}`}
      style={{
        boxShadow: `inset 0 0 0 1px rgba(127,127,127,0.08), 0 24px 64px -16px rgba(0,0,0,0.5), 0 0 0 1px ${topicColor}20`,
      }}
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: `linear-gradient(90deg, transparent, ${topicColor}, transparent)`,
        }}
      />
      {/* Subtle grid bg */}
      <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />
      {/* Color tint */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at top, ${topicColor}18, transparent 60%)`,
        }}
      />
      <div className="relative p-4 sm:p-6 lg:p-10 min-h-[360px] sm:min-h-[420px] flex flex-col">
        {children}
      </div>
    </div>
  );
}

/* ---------- Caption — the only text in a scene ---------- */
export function Caption({
  text,
  lang,
  delay = 0.4,
}: {
  text: string;
  lang: Lang;
  delay?: number;
}) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={text}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
        className="mt-auto pt-4 sm:pt-6 text-center"
        dir={lang === "ar" ? "rtl" : "ltr"}
      >
        <p className="text-xs sm:text-sm md:text-base text-muted-foreground font-medium max-w-md mx-auto leading-relaxed px-2">
          {text}
        </p>
      </motion.div>
    </AnimatePresence>
  );
}

/* ---------- Animated cursor — moves to a target point ---------- */
export function AnimatedCursor({
  target,
  delay = 0,
  onComplete,
  showClick = true,
  size = 22,
}: {
  target: { x: number; y: number };
  delay?: number;
  onComplete?: () => void;
  showClick?: boolean;
  size?: number;
}) {
  const [clicked, setClicked] = useState(false);
  return (
    <motion.div
      initial={{ x: 0, y: 0, opacity: 0 }}
      animate={{ x: target.x, y: target.y, opacity: 1 }}
      transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
      onAnimationComplete={() => {
        if (showClick) {
          setTimeout(() => {
            setClicked(true);
            onComplete?.();
          }, 300);
        } else {
          onComplete?.();
        }
      }}
      className="absolute pointer-events-none z-30"
      style={{ top: 0, left: 0 }}
    >
      <svg width={size} height={size} viewBox="0 0 24 24" className="cursor-arrow">
        <path
          d="M5 3l14 8-6 1-3 7-5-16z"
          fill="white"
          stroke="black"
          strokeWidth="1"
          strokeLinejoin="round"
        />
      </svg>
      {clicked && (
        <motion.div
          initial={{ scale: 0, opacity: 0.8 }}
          animate={{ scale: 2, opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute top-1 left-1 w-3 h-3 rounded-full bg-foreground/40"
        />
      )}
    </motion.div>
  );
}

/* ---------- Browser mockup — chrome + content area ---------- */
export function BrowserMockup({
  url,
  children,
  className = "",
  glowing = false,
  topicColor,
}: {
  url: string;
  children: ReactNode;
  className?: string;
  glowing?: boolean;
  topicColor?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`relative rounded-xl overflow-hidden bg-background/95 border border-border ${
        glowing && topicColor
          ? ""
          : ""
      } ${className}`}
      style={
        glowing && topicColor
          ? { boxShadow: `0 0 0 1px ${topicColor}40, 0 8px 32px -4px ${topicColor}40` }
          : undefined
      }
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-2 px-3 py-2 border-b border-border/50 bg-foreground/[0.02]">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-muted-foreground/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-muted-foreground/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-muted-foreground/50" />
        </div>
        <div className="flex-1 mx-3">
          <div className="rounded-md bg-foreground/[0.04] px-3 py-1 text-[10px] text-muted-foreground font-mono truncate">
            {url}
          </div>
        </div>
      </div>
      {/* Content */}
      <div className="relative">{children}</div>
    </motion.div>
  );
}

/* ---------- Mini dashboard mockup — sidebar + content ---------- */
export function DashboardMockup({
  children,
  activeItem,
  topicColor,
  glowItem,
}: {
  children: ReactNode;
  activeItem?: string;
  topicColor: string;
  glowItem?: string;
}) {
  const items = ["Dashboard", "Reports", "Finance", "Players", "Support", "Settings"];
  return (
    <div className="flex h-full min-h-[260px]">
      {/* Sidebar */}
      <div className="w-32 sm:w-40 border-r border-border/50 bg-foreground/[0.01] p-2 space-y-1">
        {items.map((it) => {
          const isActive = it === activeItem;
          const isGlowing = it === glowItem;
          return (
            <motion.div
              key={it}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              className={`relative flex items-center gap-2 rounded-md px-2 py-1.5 text-[10px] sm:text-xs font-medium ${
                isActive
                  ? "bg-foreground/10 text-primary-foreground"
                  : "text-muted-foreground"
              }`}
              style={
                isGlowing
                  ? {
                      background: `${topicColor}20`,
                      color: topicColor,
                      boxShadow: `0 0 16px ${topicColor}60, inset 0 0 0 1px ${topicColor}40`,
                    }
                  : undefined
              }
            >
              <div
                className={`w-1.5 h-1.5 rounded-full ${
                  isActive ? "bg-primary-foreground" : "bg-muted-foreground/50"
                }`}
                style={isGlowing ? { background: topicColor } : undefined}
              />
              {it}
              {isGlowing && (
                <motion.div
                  className="absolute -inset-0.5 rounded-md pointer-events-none"
                  style={{ boxShadow: `0 0 0 1px ${topicColor}` }}
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                />
              )}
            </motion.div>
          );
        })}
      </div>
      {/* Content area */}
      <div className="flex-1 p-3 sm:p-4 overflow-hidden">{children}</div>
    </div>
  );
}

/* ---------- Mailbox mockup — for email notification scenes ---------- */
export function MailboxMockup({
  sender,
  subject,
  body,
  topicColor,
  children,
}: {
  sender: string;
  subject: string;
  body: string;
  topicColor: string;
  children?: ReactNode;
}) {
  return (
    <div className="space-y-2">
      {/* Inbox preview */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-lg glass px-3 py-2 flex items-center gap-2"
      >
        <div
          className="w-7 h-7 rounded-full grid place-items-center text-[10px] font-bold text-primary-foreground"
          style={{ background: topicColor }}
        >
          A
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold truncate">{sender}</span>
            <span className="text-[10px] text-muted-foreground">· now</span>
          </div>
          <div className="text-[10px] text-muted-foreground truncate">{subject}</div>
        </div>
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
          className="w-2 h-2 rounded-full"
          style={{ background: topicColor }}
        />
      </motion.div>

      {/* Open email */}
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="rounded-lg glass-strong p-4"
      >
        <div className="text-xs font-bold mb-1">{subject}</div>
        <div className="text-[10px] text-muted-foreground mb-3">{sender}</div>
        <div className="text-xs text-muted-foreground leading-relaxed">{body}</div>
        {children}
      </motion.div>
    </div>
  );
}

/* ---------- Typewriter text — realistic typing animation ---------- */
export function Typewriter({
  text,
  speed = 35,
  delay = 0.5,
  onDone,
  className = "",
  showCursor = true,
  style,
}: {
  text: string;
  speed?: number;
  delay?: number;
  onDone?: () => void;
  className?: string;
  showCursor?: boolean;
  style?: React.CSSProperties;
}) {
  const [shown, setShown] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    // Defer the reset to avoid synchronous setState in effect
    const resetId = requestAnimationFrame(() => {
      setShown("");
      setDone(false);
    });
    const startId = setTimeout(() => {
      const id = setInterval(() => {
        i++;
        setShown(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(id);
          setDone(true);
          onDone?.();
        }
      }, speed);
    }, delay * 1000);
    return () => {
      cancelAnimationFrame(resetId);
      clearTimeout(startId);
    };
  }, [text, speed, delay]);

  return (
    <span className={className} style={style}>
      {shown}
      {showCursor && !done && (
        <motion.span
          className="inline-block w-0.5 h-3.5 ms-0.5 align-middle bg-current"
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.8, repeat: Infinity }}
        />
      )}
    </span>
  );
}

/* ---------- Loading button — transforms to spinner ---------- */
export function LoadingButton({
  label,
  topicColor,
  loadingLabel,
  state,
  delay = 0,
}: {
  label: string;
  topicColor: string;
  loadingLabel: string;
  state: "idle" | "loading" | "done";
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold"
      style={{
        background: state === "done" ? "#10B981" : topicColor,
        color: "white",
        boxShadow: `0 4px 16px -4px ${topicColor}80`,
      }}
    >
      {state === "idle" && <>{label}</>}
      {state === "loading" && (
        <>
          <motion.span
            className="w-3 h-3 rounded-full border-2 border-white/30 border-t-white"
            animate={{ rotate: 360 }}
            transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
          />
          {loadingLabel}
        </>
      )}
      {state === "done" && <>✓</>}
    </motion.div>
  );
}

/* ---------- Confetti burst ---------- */
export function ConfettiBurst({ color }: { color: string }) {
  const colors = [color, "#FFFFFF", "#FCD34D", "#06B6D4", "#EC4899"];
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {Array.from({ length: 30 }).map((_, i) => {
        const angle = (i / 30) * Math.PI * 2;
        const dist = 80 + Math.random() * 100;
        return (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-sm"
            style={{
              background: colors[i % colors.length],
              left: "50%",
              top: "50%",
            }}
            initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
            animate={{
              x: Math.cos(angle) * dist,
              y: Math.sin(angle) * dist,
              opacity: [1, 1, 0],
              scale: [0, 1, 0.4],
              rotate: Math.random() * 360,
            }}
            transition={{
              duration: 1.8 + Math.random() * 0.6,
              repeat: Infinity,
              repeatDelay: 1.2,
              delay: Math.random() * 0.4,
              ease: "easeOut",
            }}
          />
        );
      })}
    </div>
  );
}

/* ---------- Floating coins ---------- */
export function FloatingCoins({ count = 8 }: { count?: number }) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-foreground/40"
          style={{ left: `${10 + Math.random() * 80}%`, bottom: "-5%" }}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: -300, opacity: [0, 0.6, 0.6, 0] }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 4,
            ease: "easeOut",
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
            <path d="M12 7v10M9.5 9.5h4a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

/* ---------- Animated counter ---------- */
export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  duration = 1.2,
  delay = 0.3,
  className = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  delay?: number;
  className?: string;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let raf = 0;
    const start = performance.now() + delay * 1000;
    const tick = (now: number) => {
      if (now < start) {
        raf = requestAnimationFrame(tick);
        return;
      }
      const elapsed = (now - start) / 1000;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(value * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration, delay]);

  return (
    <span className={className}>
      {prefix}
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

/* ---------- Glow pulse — used to draw attention to a UI element ---------- */
export function GlowPulse({
  color,
  children,
  delay = 0,
}: {
  color: string;
  children: ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      className="relative"
      animate={{ boxShadow: [`0 0 0px ${color}00`, `0 0 32px ${color}80`, `0 0 0px ${color}00`] }}
      transition={{ duration: 2, repeat: Infinity, delay }}
    >
      {children}
    </motion.div>
  );
}
