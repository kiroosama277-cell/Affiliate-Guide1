"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { MetricItem, Lang } from "@/lib/scenes-data";
import { L } from "@/lib/scenes-data";

interface Props {
  metrics: MetricItem[];
  lang: Lang;
  isMobile: boolean;
}

/** Money particles float, players turn Active, commission meter rises. */
export function CommissionScene({ metrics, lang }: Props) {
  const [animatedValues, setAnimatedValues] = useState<number[]>(metrics.map(() => 0));

  useEffect(() => {
    const t = setTimeout(() => {
      setAnimatedValues(metrics.map((m) => m.value));
    }, 300);
    return () => clearTimeout(t);
  }, [metrics]);

  return (
    <div className="relative rounded-3xl glass p-6 sm:p-8 overflow-hidden">
      <div className="absolute inset-0 bg-grid-space opacity-20" />

      {/* Floating money particles */}
      {Array.from({ length: 14 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-lg pointer-events-none"
          style={{ left: `${5 + Math.random() * 90}%`, bottom: "-5%" }}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: -400, opacity: [0, 1, 1, 0] }}
          transition={{
            duration: 5 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 5,
          }}
        >
          {["$", "💰", "💎", "$"][i % 4]}
        </motion.div>
      ))}

      <div className="relative grid grid-cols-2 gap-3 mb-5">
        {metrics.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 + i * 0.15 }}
            className="relative rounded-2xl glass-strong p-4 overflow-hidden"
            style={{ borderColor: `${m.color}60` }}
          >
            <motion.div
              className="absolute inset-0 opacity-20"
              style={{
                background: `radial-gradient(circle at 50% 100%, ${m.color}, transparent 70%)`,
              }}
              animate={{ opacity: [0.1, 0.3, 0.1] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
            />
            <div className="relative">
              <div className="text-[10px] text-white/50 font-bold uppercase tracking-widest mb-1">
                {L(m.label, lang)}
              </div>
              <motion.div
                className="text-2xl sm:text-3xl font-black"
                style={{ color: m.color }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {m.prefix ?? ""}
                <AnimatedNumber value={animatedValues[i]} />
              </motion.div>
              {/* Mini progress bar */}
              <div className="mt-2 h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: m.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(100, (m.value / Math.max(...metrics.map((x) => x.value))) * 100)}%` }}
                  transition={{ duration: 1.2, delay: 0.3 + i * 0.15, ease: "easeOut" }}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Commission meter */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="relative rounded-2xl glass-tint-emerald p-5"
      >
        <div className="flex items-center justify-between mb-2">
          <div className="text-xs font-bold text-emerald-300">
            {lang === "ar" ? "عداد العمولة" : "Commission meter"}
          </div>
          <motion.div
            className="text-2xl font-black text-emerald-300"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            ↑
          </motion.div>
        </div>
        <div className="h-3 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: "linear-gradient(90deg, #10B981, #06B6D4, #8B5CF6)" }}
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 2, delay: 1, ease: "easeOut" }}
          />
        </div>
        <div className="flex justify-between mt-1.5 text-[10px] text-white/40 font-bold">
          <span>Hold 14d</span>
          <span>Net Revenue</span>
          <span>Active ✓</span>
        </div>
      </motion.div>
    </div>
  );
}

function AnimatedNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (value === 0) {
      setDisplay(0);
      return;
    }
    let frame = 0;
    const totalFrames = 30;
    const id = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (frame >= totalFrames) clearInterval(id);
    }, 30);
    return () => clearInterval(id);
  }, [value]);
  return <>{display.toLocaleString()}</>;
}
