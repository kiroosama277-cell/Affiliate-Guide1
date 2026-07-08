"use client";
import { motion } from "framer-motion";
import type { MethodItem, Lang } from "@/lib/scenes-data";
import { L } from "@/lib/scenes-data";
import { CreditCard, Bitcoin, Wallet, Clock, Check } from "lucide-react";

interface Props {
  methods: MethodItem[];
  timeline: { ar: string; en: string }[];
  lang: Lang;
  isMobile: boolean;
}

/** Finance Station: two withdrawal methods + timeline. */
export function WithdrawScene({ methods, timeline, lang }: Props) {
  return (
    <div className="relative rounded-3xl glass-strong p-5 sm:p-7 overflow-hidden">
      <div className="absolute inset-0 bg-grid-space opacity-20" />
      {/* Station glow */}
      <motion.div
        className="absolute -inset-4"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.74 0.18 55 / 0.12), transparent 70%)",
        }}
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      {/* Station name */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative flex items-center justify-center gap-2 mb-5"
      >
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-2xl"
        >
          🛰️
        </motion.div>
        <span className="text-xs font-bold tracking-widest uppercase text-amber-300">
          {lang === "ar" ? "محطة المالية" : "Finance Station"}
        </span>
      </motion.div>

      {/* Methods */}
      <div className="relative grid sm:grid-cols-2 gap-3 mb-5">
        {methods.map((m, i) => {
          const Icon = i === 0 ? CreditCard : Bitcoin;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.2 }}
              whileHover={{ y: -4 }}
              className="relative rounded-2xl glass p-5 overflow-hidden"
              style={{ borderColor: `${m.color}60` }}
            >
              <motion.div
                className="absolute inset-0 opacity-25"
                style={{
                  background: `radial-gradient(circle at 50% 0%, ${m.color}, transparent 70%)`,
                }}
                animate={{ opacity: [0.15, 0.35, 0.15] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
              />
              <div className="relative">
                <motion.div
                  className="w-12 h-12 rounded-xl grid place-items-center mb-3"
                  style={{
                    background: `linear-gradient(135deg, ${m.color}, ${m.color}40)`,
                  }}
                  animate={{ rotate: [0, -5, 5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                >
                  <Icon className="w-5 h-5 text-white" />
                </motion.div>
                <div className="text-sm font-bold mb-1" style={{ color: m.color }}>
                  {L(m.name, lang)}
                </div>
                <div className="text-xs text-white/60 leading-relaxed">
                  {L(m.desc, lang)}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Timeline */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="relative rounded-2xl glass p-4"
      >
        <div className="flex items-center gap-2 mb-3">
          <Clock className="w-3.5 h-3.5 text-cyan-300" />
          <span className="text-xs font-bold text-cyan-300">
            {lang === "ar" ? "خط زمن السحب" : "Withdrawal timeline"}
          </span>
        </div>
        <div className="relative grid grid-cols-4 gap-2">
          {/* Connecting line */}
          <div className="absolute top-4 left-4 right-4 h-px bg-gradient-to-r from-amber-400/40 via-cyan-400/40 to-emerald-400/40" />
          {timeline.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.15 }}
              className="relative flex flex-col items-center text-center"
            >
              <motion.div
                className="relative w-8 h-8 rounded-full glass-strong grid place-items-center mb-2 z-10"
                animate={{
                  boxShadow: [
                    "0 0 0px oklch(0.65 0.18 195 / 0.6)",
                    "0 0 16px oklch(0.65 0.18 195 / 0.6)",
                    "0 0 0px oklch(0.65 0.18 195 / 0.6)",
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
              >
                <Check className="w-3.5 h-3.5 text-cyan-300" />
              </motion.div>
              <div className="text-[10px] text-white/70 leading-tight">
                {L(step, lang)}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Wallet icon corner */}
      <motion.div
        className="absolute top-4 right-4"
        animate={{ y: [0, -4, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <Wallet className="w-5 h-5 text-amber-300/50" />
      </motion.div>
    </div>
  );
}
