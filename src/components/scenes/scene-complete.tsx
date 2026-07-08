"use client";
import { motion } from "framer-motion";
import type { Lang } from "@/lib/scenes-data";

interface Props {
  lang: Lang;
  isMobile: boolean;
}

/** Mission Complete — confetti burst + destination planet. */
export function MissionCompleteScene({ lang }: Props) {
  return (
    <div className="relative rounded-3xl glass-strong p-6 sm:p-10 overflow-hidden min-h-[320px] grid place-items-center">
      <div className="absolute inset-0 bg-grid-space opacity-20" />

      {/* Confetti burst */}
      {Array.from({ length: 40 }).map((_, i) => {
        const angle = (i / 40) * Math.PI * 2;
        const distance = 100 + Math.random() * 80;
        const colors = ["#F59E0B", "#EC4899", "#8B5CF6", "#06B6D4", "#10B981"];
        return (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-sm"
            style={{
              background: colors[i % colors.length],
              left: "50%",
              top: "50%",
            }}
            initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
            animate={{
              x: Math.cos(angle) * distance,
              y: Math.sin(angle) * distance,
              opacity: [1, 1, 0],
              scale: [0, 1, 0.5],
              rotate: Math.random() * 360,
            }}
            transition={{
              duration: 2 + Math.random(),
              repeat: Infinity,
              repeatDelay: 1.5,
              delay: Math.random() * 0.5,
            }}
          />
        );
      })}

      {/* Destination planet */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, delay: 0.3, type: "spring" }}
        className="relative z-10 text-center"
      >
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="relative w-32 h-32 mx-auto mb-6"
        >
          {/* Planet body */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                "radial-gradient(circle at 30% 30%, #FCD34D, #F59E0B 40%, #DC2626 90%)",
              boxShadow: "0 0 60px #F59E0B, inset -10px -10px 30px rgba(0,0,0,0.4)",
            }}
          />
          {/* Planet ring */}
          <motion.div
            className="absolute -inset-3 rounded-full border-4 border-amber-400/40"
            style={{ transform: "rotateX(70deg)" }}
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          {/* Success badge */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1, type: "spring" }}
            className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-emerald-500 grid place-items-center text-white font-bold shadow-xl"
          >
            ✓
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <div className="text-[10px] font-bold tracking-[0.3em] uppercase text-emerald-300 mb-2">
            {lang === "ar" ? "المهمة اكتملت" : "Mission Complete"}
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-gradient-amber mb-2">
            {lang === "ar" ? "وصلت إلى وجهتك" : "Destination Reached"}
          </h3>
          <p className="text-xs text-white/60 max-w-xs mx-auto leading-relaxed">
            {lang === "ar"
              ? "أنت الآن أفيلييت مدرّب وجاهز للعمل بشكل مستقل."
              : "You're now a trained affiliate, ready to work independently."}
          </p>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="mt-6 flex items-center justify-center gap-6"
        >
          {[
            { v: "10", l: lang === "ar" ? "محطات" : "Stations" },
            { v: "100%", l: lang === "ar" ? "إكمال" : "Complete" },
            { v: "∞", l: lang === "ar" ? "إمكانات" : "Potential" },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-xl font-black text-gradient-cyan">{s.v}</div>
              <div className="text-[10px] text-white/50 uppercase tracking-widest">{s.l}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Pulsing success ring */}
      <motion.div
        className="absolute inset-0 rounded-3xl border-2 border-emerald-400/30"
        animate={{ opacity: [0.2, 0.6, 0.2], scale: [1, 1.02, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </div>
  );
}
