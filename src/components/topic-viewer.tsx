"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useCallback, useRef } from "react";
import type { Topic, Lang } from "@/lib/topics-data";
import { L, ui } from "@/lib/topics-data";
import { SceneRenderer } from "@/components/scene-renderer";
import { ThemeToggle } from "@/components/theme-toggle";
import { TopicIcon } from "@/components/topic-icon";
import { ArrowLeft, ArrowRight, RotateCcw, X } from "lucide-react";

interface Props {
  topic: Topic;
  lang: Lang;
  onExit: () => void;
  onToggleLang: () => void;
}

export function TopicViewer({ topic, lang, onExit, onToggleLang }: Props) {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const isAr = lang === "ar";

  const total = topic.scenes.length;
  const scene = topic.scenes[sceneIdx];
  const isFirst = sceneIdx === 0;
  const isLast = sceneIdx === total - 1;

  const goNext = useCallback(() => {
    if (isLast) return;
    setDirection(1);
    setSceneIdx((i) => Math.min(total - 1, i + 1));
  }, [isLast, total]);

  const goPrev = useCallback(() => {
    if (isFirst) return;
    setDirection(-1);
    setSceneIdx((i) => Math.max(0, i - 1));
  }, [isFirst]);

  const restart = () => {
    setDirection(-1);
    setSceneIdx(0);
  };

  // Keyboard nav
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") (isAr ? goPrev : goNext)();
      else if (e.key === "ArrowLeft") (isAr ? goNext : goPrev)();
      else if (e.key === "Escape") onExit();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev, onExit, isAr]);

  const pct = Math.round(((sceneIdx + 1) / total) * 100);

  const variants = {
    enter: (dir: number) => ({
      opacity: 0,
      x: dir * 40,
      scale: 0.98,
    }),
    center: { opacity: 1, x: 0, scale: 1 },
    exit: (dir: number) => ({
      opacity: 0,
      x: dir * -40,
      scale: 0.98,
    }),
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="relative flex flex-col"
      style={{ height: "100dvh", overflow: "hidden" }}
    >
      {/* Top bar */}
      <header className="sticky top-0 z-30 px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3 shrink-0" style={{ paddingTop: "max(0.625rem, env(safe-area-inset-top))", background: "var(--background)" }}>
        <div className="mx-auto max-w-7xl flex items-center gap-2 sm:gap-3">
          {/* Back / exit */}
          <button
            onClick={onExit}
            className="glass glass-hover rounded-full w-9 h-9 sm:w-auto sm:px-3 sm:py-1.5 text-xs font-semibold flex items-center justify-center gap-1.5 shrink-0"
            aria-label={ui("backToHome", lang)}
          >
            <X className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{ui("backToHome", lang)}</span>
          </button>

          {/* Topic chip */}
          <div className="glass rounded-full px-2.5 sm:px-3 py-1.5 flex items-center gap-2 min-w-0">
            <span className="w-5 h-5 rounded-md grid place-items-center shrink-0">
              <TopicIcon
                name={topic.icon}
                className="w-3.5 h-3.5 text-foreground/80"
                strokeWidth={2}
              />
            </span>
            <span className="text-xs font-semibold truncate" dir={isAr ? "rtl" : "ltr"}>
              {L(topic.title, lang)}
            </span>
          </div>

          {/* Progress */}
          <div className="hidden sm:flex flex-1 max-w-xs items-center gap-2 glass rounded-full px-3 py-1.5">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              {ui("scene", lang)} {sceneIdx + 1}/{total}
            </span>
            <div className="flex-1 h-1 bg-foreground/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-foreground"
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 ms-auto shrink-0">
            <ThemeToggle />
            <button
              onClick={onToggleLang}
              className="glass glass-hover rounded-full w-9 h-9 sm:w-10 sm:h-10 grid place-items-center text-xs font-bold"
              aria-label="language"
            >
              {ui("languageToggle", lang)}
            </button>

            <button
              onClick={restart}
              className="glass glass-hover rounded-full w-9 h-9 sm:w-10 sm:h-10 grid place-items-center"
              aria-label="restart"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Scene dots */}
      <div className="shrink-0 flex justify-center gap-1.5 py-2 px-4 overflow-x-auto">
        {topic.scenes.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setDirection(i > sceneIdx ? 1 : -1);
              setSceneIdx(i);
            }}
            className="group"
            aria-label={`Scene ${i + 1}`}
          >
            <span
              className="block h-1 rounded-full transition-all duration-500"
              style={{
                width: i === sceneIdx ? 24 : 6,
                transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
                background:
                  i === sceneIdx
                    ? "var(--foreground)"
                    : i < sceneIdx
                      ? "var(--muted-foreground)"
                      : "var(--border)",
              }}
            />
          </button>
        ))}
      </div>

      {/* Stage */}
      <main className="relative flex-1 flex items-center justify-center py-4 sm:py-6 px-3 sm:px-6 lg:px-8 overflow-y-auto">
        <div className="mx-auto max-w-4xl w-full">
          {/* Topic title */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-5 sm:mb-6"
          >
            <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.25em] mb-1.5 text-muted-foreground">
              {L(topic.subtitle, lang)}
            </div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-gradient-soft">
              {L(topic.title, lang)}
            </h1>
          </motion.div>

          {/* Scene content */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={scene.id}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <SceneRenderer
                topicId={topic.id}
                sceneId={scene.id}
                topicColor={topic.color}
                caption={L(scene.caption, lang)}
                lang={lang}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Footer nav */}
      <div className="shrink-0 z-40 px-3 sm:px-6 lg:px-8 pt-3 pb-3 sm:pt-4 sm:pb-4" style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))", background: "var(--background)", borderTop: "1px solid var(--border)" }}>
        <div className="mx-auto max-w-4xl flex items-center justify-between gap-2 sm:gap-3">
          <button
            onClick={goPrev}
            disabled={isFirst}
            className="glass glass-hover rounded-full px-3 sm:px-4 h-10 sm:h-9 text-xs font-semibold flex items-center gap-1.5 disabled:opacity-30 disabled:cursor-not-allowed shrink-0"
          >
            {isAr ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
            <span className="hidden sm:inline">{ui("previousStep", lang)}</span>
          </button>

          <div className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest hidden sm:block">
            {sceneIdx + 1} / {total}
          </div>

          {isLast ? (
            <button
              onClick={onExit}
              className="rounded-full px-4 sm:px-5 h-10 sm:h-9 text-xs font-bold bg-primary text-primary-foreground flex items-center gap-1.5 transition-opacity hover:opacity-90 shrink-0"
            >
              <span>{ui("backToHome", lang)}</span>
              {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={goNext}
              className="rounded-full px-4 sm:px-5 h-10 sm:h-9 text-xs font-bold bg-primary text-primary-foreground flex items-center gap-1.5 shrink-0"
            >
              <span>{ui("nextStep", lang)}</span>
              {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
