"use client";
import { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SpaceBackground } from "@/components/space/space-background";
import { Robot } from "@/components/space/robot";
import { SpeechBubble } from "@/components/space/speech-bubble";
import { SceneContent } from "@/components/scenes/scene-content";
import { data, ui, L, type Lang } from "@/lib/scenes-data";
import {
  ChevronLeft,
  ChevronRight,
  Rocket,
  Languages,
  RotateCcw,
} from "lucide-react";

const TOTAL = data.scenes.length;

export function SceneManager() {
  const [lang, setLang] = useState<Lang>("ar");
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 forward, -1 back
  const [isMobile, setIsMobile] = useState(false);
  const [started, setStarted] = useState(false);
  const nameAskedRef = useRef(false);

  useEffect(() => {
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    document.documentElement.setAttribute("lang", lang);
  }, [lang]);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const scene = data.scenes[index];
  const isLast = index === TOTAL - 1;
  const isFirst = index === 0;

  const goNext = useCallback(() => {
    if (isLast) return;
    setDirection(1);
    setIndex((i) => Math.min(TOTAL - 1, i + 1));
  }, [isLast]);

  const goPrev = useCallback(() => {
    if (isFirst) return;
    setDirection(-1);
    setIndex((i) => Math.max(0, i - 1));
  }, [isFirst]);

  const restart = () => {
    setDirection(-1);
    setIndex(0);
  };

  // Keyboard nav
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") (lang === "ar" ? goPrev : goNext)();
      else if (e.key === "ArrowLeft") (lang === "ar" ? goNext : goPrev)();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev, lang]);

  // Progress percent
  const pct = Math.round(((index + 1) / TOTAL) * 100);

  // Slide variants based on direction + RTL
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir * (lang === "ar" ? -60 : 60),
      opacity: 0,
      scale: 0.97,
    }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (dir: number) => ({
      x: dir * (lang === "ar" ? 60 : -60),
      opacity: 0,
      scale: 0.97,
    }),
  };

  const toggleLang = () => setLang((l) => (l === "ar" ? "en" : "ar"));

  // Boot screen
  if (!started) {
    return (
      <BootScreen
        onStart={() => {
          setStarted(true);
        }}
        lang={lang}
        onToggleLang={toggleLang}
        isMobile={isMobile}
      />
    );
  }

  const ctaKey = scene.cta;
  const ctaLabel = ctaKey ? ui(ctaKey, lang) : isLast ? ui("restart", lang) : ui("next", lang);

  const handleCta = () => {
    if (ctaKey === "exploreDashboard") {
      // Restart for demo (no real dashboard behind)
      restart();
      return;
    }
    if (isLast) {
      restart();
      return;
    }
    goNext();
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <SpaceBackground reduced={isMobile} />

      {/* Top bar */}
      <header className="fixed top-0 inset-x-0 z-30 px-4 py-3">
        <div className="mx-auto max-w-6xl flex items-center gap-3">
          {/* Brand */}
          <div className="flex items-center gap-2 glass rounded-full px-3 py-1.5">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-amber-400 via-pink-500 to-violet-500 grid place-items-center">
              <Rocket className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-xs font-bold hidden sm:block">
              {L(data.meta.brand, lang)}
            </span>
          </div>

          {/* Progress (center) */}
          <div className="flex-1 max-w-md mx-auto glass rounded-full px-4 py-1.5 flex items-center gap-3">
            <span className="text-[10px] font-bold text-amber-300 whitespace-nowrap">
              {ui("scene", lang)} {index + 1}/{TOTAL}
            </span>
            <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-amber-400 via-pink-500 to-violet-500"
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              />
            </div>
            <span className="text-[10px] font-bold text-cyan-300">{pct}%</span>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleLang}
              className="glass rounded-full w-9 h-9 grid place-items-center text-xs font-bold hover:bg-white/10 transition"
              aria-label="language"
            >
              {ui("languageToggle", lang)}
            </button>
            <button
              onClick={restart}
              className="glass rounded-full w-9 h-9 grid place-items-center hover:bg-white/10 transition"
              aria-label="restart"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Stage indicator dots */}
      <div className="fixed top-16 inset-x-0 z-20 flex justify-center gap-1.5">
        {data.scenes.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setDirection(i > index ? 1 : -1);
              setIndex(i);
            }}
            className="group relative"
            aria-label={`Go to scene ${i + 1}`}
          >
            <span
              className={`block h-1.5 rounded-full transition-all ${
                i === index
                  ? "w-8 bg-amber-400"
                  : i < index
                    ? "w-1.5 bg-amber-400/60"
                    : "w-1.5 bg-white/20"
              }`}
            />
          </button>
        ))}
      </div>

      {/* Main stage */}
      <main className="relative z-10 min-h-screen flex flex-col pt-24 pb-32 px-4">
        <div className="mx-auto max-w-6xl w-full flex-1 grid lg:grid-cols-[1fr_auto] gap-8 items-center">
          {/* Scene content (left) */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={scene.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="order-2 lg:order-1"
            >
              <SceneContent scene={scene} lang={lang} isMobile={isMobile} />
            </motion.div>
          </AnimatePresence>

          {/* Robot + speech (right) */}
          <div className="order-1 lg:order-2 flex flex-col items-center gap-4 lg:w-[340px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${scene.id}-robot`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
              >
                <Robot
                  size={isMobile ? 140 : 180}
                  speaking
                  expression={isFirst ? "wave" : "happy"}
                />
              </motion.div>
            </AnimatePresence>
            <SpeechBubble
              text={L(scene.robotLine, lang)}
              dir={lang === "ar" ? "rtl" : "ltr"}
              className="w-full max-w-sm"
            />
            <div className="text-[10px] text-cyan-300/70 font-bold tracking-widest uppercase">
              {L(data.meta.robotName, lang)}
            </div>
          </div>
        </div>

        {/* Nav footer */}
        <div className="mt-8 flex items-center justify-between gap-3 max-w-6xl mx-auto w-full">
          <button
            onClick={goPrev}
            disabled={isFirst}
            className="glass rounded-full px-4 py-2.5 text-xs font-bold flex items-center gap-1.5 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/10 transition"
          >
            {lang === "ar" ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            {ui("previous", lang)}
          </button>

          <div className="text-[10px] text-white/40 font-bold tracking-wider uppercase hidden sm:block">
            {L(scene.title, lang)}
          </div>

          <button
            onClick={handleCta}
            className="group relative rounded-full px-6 py-2.5 text-xs font-bold overflow-hidden glow-amber"
            style={{
              background: "linear-gradient(120deg, #F59E0B, #EC4899, #8B5CF6)",
            }}
          >
            <span className="relative z-10 text-white flex items-center gap-1.5">
              {ctaLabel}
              {lang === "ar" ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </span>
            <span className="absolute inset-0 bg-white/0 group-hover:bg-white/20 transition" />
          </button>
        </div>
      </main>
    </div>
  );
}

/* ----- Boot screen ----- */

function BootScreen({
  onStart,
  lang,
  onToggleLang,
  isMobile,
}: {
  onStart: () => void;
  lang: Lang;
  onToggleLang: () => void;
  isMobile: boolean;
}) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden grid place-items-center">
      <SpaceBackground reduced={isMobile} />
      <button
        onClick={onToggleLang}
        className="absolute top-5 right-5 z-30 glass rounded-full w-10 h-10 grid place-items-center text-xs font-bold"
      >
        {ui("languageToggle", lang)}
      </button>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center px-6"
      >
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="flex justify-center mb-6"
        >
          <Robot size={isMobile ? 160 : 220} speaking={false} expression="wave" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-2 text-[10px] tracking-[0.3em] uppercase text-cyan-300/70 font-bold"
        >
          {L(data.meta.tagline, lang)}
        </motion.div>

        <h1 className="text-4xl sm:text-6xl font-black mb-4 text-gradient-rainbow text-shadow-glow leading-tight">
          {L(data.meta.brand, lang)}
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-sm sm:text-base text-white/70 max-w-md mx-auto mb-8 leading-relaxed"
        >
          {lang === "ar"
            ? "انطلق في رحلة فضائية تفاعلية لتتعلّم كل ما تحتاجه لتصبح أفيلييت محترف. بدون ملفات مملّة، فقط مغامرة."
            : "Blast off on an interactive space journey that teaches you everything to become a pro affiliate. No boring docs — just adventure."}
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          onClick={onStart}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="group relative rounded-full px-8 py-4 text-sm font-bold overflow-hidden glow-amber"
          style={{
            background: "linear-gradient(120deg, #F59E0B, #EC4899, #8B5CF6)",
          }}
        >
          <span className="relative z-10 text-white flex items-center gap-2">
            <Rocket className="w-4 h-4" />
            {ui("startJourney", lang)}
          </span>
          <span className="absolute inset-0 bg-white/0 group-hover:bg-white/20 transition" />
        </motion.button>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-8 flex items-center justify-center gap-6 text-[10px] text-white/40 font-bold uppercase tracking-widest"
        >
          <span>10 {lang === "ar" ? "محطات" : "Stations"}</span>
          <span className="w-1 h-1 rounded-full bg-white/30" />
          <span>AR · EN</span>
          <span className="w-1 h-1 rounded-full bg-white/30" />
          <span>{lang === "ar" ? "تجربة تفاعلية" : "Interactive"}</span>
        </motion.div>
      </motion.div>
    </div>
  );
}
