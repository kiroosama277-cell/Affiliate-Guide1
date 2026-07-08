"use client";
import { motion } from "framer-motion";
import type { CrewItem, Lang } from "@/lib/scenes-data";
import { L } from "@/lib/scenes-data";

interface Props {
  crew: CrewItem[];
  lang: Lang;
  isMobile: boolean;
}

/** AI crew members — each with its own color, personality, and floating animation. */
export function SupportScene({ crew, lang }: Props) {
  return (
    <div className="relative rounded-3xl glass p-5 sm:p-7 overflow-hidden">
      <div className="absolute inset-0 bg-grid-space opacity-20" />

      {/* Subtle floating particles */}
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-white/30"
          style={{
            top: `${10 + Math.random() * 80}%`,
            left: `${10 + Math.random() * 80}%`,
          }}
          animate={{ y: [0, -20, 0], opacity: [0.2, 0.6, 0.2] }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}

      <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-3">
        {crew.map((member, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.2 + i * 0.15, type: "spring" }}
            whileHover={{ y: -6, scale: 1.05 }}
            className="relative rounded-2xl glass-strong p-4 text-center overflow-hidden"
            style={{ borderColor: `${member.color}60` }}
          >
            {/* Color glow background */}
            <motion.div
              className="absolute inset-0 opacity-25"
              style={{
                background: `radial-gradient(circle at 50% 30%, ${member.color}, transparent 70%)`,
              }}
              animate={{ opacity: [0.15, 0.4, 0.15] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
            />

            {/* Avatar (floating emoji in a colored disc) */}
            <motion.div
              className="relative w-16 h-16 mx-auto mb-3 rounded-full grid place-items-center text-2xl"
              style={{
                background: `linear-gradient(135deg, ${member.color}, ${member.color}40)`,
                boxShadow: `0 0 24px ${member.color}80`,
              }}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.2 }}
            >
              {member.emoji}
              {/* Orbiting dot */}
              <motion.div
                className="absolute inset-0"
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              >
                <div
                  className="absolute w-2 h-2 rounded-full"
                  style={{
                    background: member.color,
                    top: -4,
                    left: "50%",
                    transform: "translateX(-50%)",
                  }}
                />
              </motion.div>
            </motion.div>

            <div className="relative text-xs font-bold mb-1" style={{ color: member.color }}>
              {L(member.name, lang)}
            </div>
            <div className="relative text-[10px] text-white/50 leading-tight">
              {lang === "ar" ? "عضو الطاقم" : "Crew member"}
            </div>

            {/* Status dot */}
            <motion.div
              className="absolute top-2 right-2 w-2 h-2 rounded-full"
              style={{ background: member.color }}
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
            />
          </motion.div>
        ))}
      </div>

      {/* Status bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 + crew.length * 0.1 }}
        className="relative mt-5 rounded-2xl glass-tint-cyan p-3 flex items-center justify-center gap-2"
      >
        <motion.span
          className="w-2 h-2 rounded-full bg-emerald-400"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <span className="text-xs font-bold text-cyan-200">
          {lang === "ar" ? "كل أعضاء الطاقم متاحون الآن" : "All crew members online"}
        </span>
      </motion.div>
    </div>
  );
}
