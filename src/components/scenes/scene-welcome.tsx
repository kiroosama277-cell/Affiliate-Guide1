"use client";
import { motion } from "framer-motion";
import type { Lang } from "@/lib/scenes-data";

interface Props {
  lang: Lang;
  isMobile: boolean;
}

/** Spaceship door opening — two halves slide apart to reveal the cosmos. */
export function WelcomeScene({ lang, isMobile }: Props) {
  return (
    <div className="relative h-[320px] sm:h-[380px] grid place-items-center overflow-hidden rounded-3xl glass">
      {/* Stars behind door */}
      <div className="absolute inset-0 bg-grid-space opacity-30" />

      {/* Left door */}
      <motion.div
        className="absolute top-0 bottom-0 w-1/2 glass-strong border-e border-white/20"
        initial={{ x: 0 }}
        animate={{ x: "-105%" }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      >
        <div className="h-full w-full grid place-items-center p-6">
          <div className="w-12 h-12 rounded-full border-2 border-amber-400/40 grid place-items-center">
            <div className="w-6 h-6 rounded-full bg-amber-400/30" />
          </div>
        </div>
      </motion.div>

      {/* Right door */}
      <motion.div
        className="absolute top-0 bottom-0 w-1/2 glass-strong border-s border-white/20"
        initial={{ x: 0 }}
        animate={{ x: "105%" }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      >
        <div className="h-full w-full grid place-items-center p-6">
          <div className="w-12 h-12 rounded-full border-2 border-cyan-400/40 grid place-items-center">
            <div className="w-6 h-6 rounded-full bg-cyan-400/30" />
          </div>
        </div>
      </motion.div>

      {/* Central reveal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="relative z-10 text-center px-6"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="w-20 h-20 mx-auto mb-4 rounded-full border-2 border-dashed border-amber-400/50 grid place-items-center"
        >
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 via-pink-500 to-violet-500 grid place-items-center text-2xl">
            🚀
          </div>
        </motion.div>
        <div className="text-xs font-bold text-amber-300 tracking-widest uppercase">
          {lang === "ar" ? "المركبة جاهزة للإقلاع" : "Ship ready for launch"}
        </div>
      </motion.div>

      {/* Glow lines */}
      <motion.div
        className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.4 }}
      />
    </div>
  );
}
