"use client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { data, L, ui, type Lang, type Topic } from "@/lib/topics-data";
import { ThemeToggle } from "@/components/theme-toggle";
import { TopicIcon } from "@/components/topic-icon";

interface Props {
  lang: Lang;
  onToggleLang: () => void;
  onPickTopic: (topic: Topic) => void;
}

export function Homepage({ lang, onToggleLang, onPickTopic }: Props) {
  return (
    <div className="relative min-h-screen">
      {/* Top bar */}
      <header className="fixed top-0 inset-x-0 z-30 px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        <div className="mx-auto max-w-7xl flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2.5"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg glass inner-border grid place-items-center">
              <div className="w-3 h-3 rounded-sm bg-foreground/80" />
            </div>
            <span className="text-sm sm:text-base font-semibold tracking-tight">
              {data.meta.brand}
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2"
          >
            <ThemeToggle />
            <button
              onClick={onToggleLang}
              className="glass glass-hover rounded-full w-9 h-9 sm:w-10 sm:h-10 grid place-items-center text-xs font-bold"
              aria-label="language"
            >
              {ui("languageToggle", lang)}
            </button>
          </motion.div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative pt-32 sm:pt-40 lg:pt-48 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 rounded-full glass px-3 sm:px-4 py-1.5 mb-6 sm:mb-8 text-[10px] sm:text-xs text-muted-foreground"
          >
            <span className="relative flex w-1.5 h-1.5">
              <span className="absolute inset-0 rounded-full bg-success animate-ping opacity-60" />
              <span className="relative w-1.5 h-1.5 rounded-full bg-success" />
            </span>
            <span className="font-medium">
              {lang === "ar" ? "تجربة تفاعلية بصرية" : "Visual interactive experience"}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="text-[2.5rem] leading-[1.05] sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-gradient"
          >
            {data.meta.brand}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="mt-4 sm:mt-6 text-base sm:text-xl md:text-2xl text-muted-foreground font-light max-w-xl sm:max-w-2xl mx-auto px-2"
            dir={lang === "ar" ? "rtl" : "ltr"}
          >
            {L(data.meta.tagline, lang)}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mt-3 text-sm text-muted-foreground"
            dir={lang === "ar" ? "rtl" : "ltr"}
          >
            {lang === "ar"
              ? "اختر موضوعاً. شاهده يتنفّس مشهداً مشهداً."
              : "Pick a topic. Watch it unfold scene by scene."}
          </motion.p>
        </div>
      </section>

      {/* Topics grid */}
      <section className="relative px-4 sm:px-6 lg:px-8 pb-24 sm:pb-32">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex items-end justify-between mb-6 sm:mb-8"
          >
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {ui("topicsTitle", lang)}
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                {ui("topicsSubtitle", lang)}
              </p>
            </div>
            <div className="text-xs text-muted-foreground hidden sm:block">
              {data.topics.length} {lang === "ar" ? "مواضيع" : "topics"}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
            {data.topics.map((topic, i) => (
              <TopicCard
                key={topic.id}
                topic={topic}
                lang={lang}
                index={i}
                onClick={() => onPickTopic(topic)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-border/50 px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
        <div className="mx-auto max-w-7xl flex items-center justify-between text-xs text-muted-foreground">
          <span>© 2026 {data.meta.brand}</span>
          <span className="flex items-center gap-3">
            <span>AR · EN</span>
            <span>v2.0</span>
          </span>
        </div>
      </footer>
    </div>
  );
}

/* ----- Topic card with 3D tilt hover ----- */

function TopicCard({
  topic,
  lang,
  index,
  onClick,
}: {
  topic: Topic;
  lang: Lang;
  index: number;
  onClick: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const [hovered, setHovered] = useState(false);

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [6, -6]), { stiffness: 200, damping: 25 });
  const ry = useSpring(useTransform(mx, [0, 1], [-6, 6]), { stiffness: 200, damping: 25 });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };

  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
    setHovered(false);
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={onLeave}
      onClick={onClick}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: 0.6 + index * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{
        rotateX: rx,
        rotateY: ry,
        transformPerspective: 1000,
        ["--topic-color" as string]: topic.color,
        ["--topic-color-soft" as string]: topic.colorSoft,
      }}
      className="group relative text-start rounded-2xl glass glass-hover accent-glow p-5 sm:p-6 overflow-hidden"
    >
      {/* Color glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${topic.color}20, transparent 60%)`,
        }}
      />

      {/* Floating icon orb */}
      <motion.div
        animate={hovered ? { y: -4 } : { y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-12 h-12 rounded-xl grid place-items-center mb-5 glass inner-border"
      >
        <TopicIcon
          name={topic.icon}
          className="w-5 h-5 text-foreground/80"
          strokeWidth={1.75}
        />
      </motion.div>

      <div className="relative">
        <h3 className="text-base font-semibold tracking-tight mb-1">
          {L(topic.title, lang)}
        </h3>
        <p className="text-xs text-muted-foreground leading-relaxed mb-4">
          {L(topic.subtitle, lang)}
        </p>

        {/* Scene count + arrow */}
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium">
            {topic.scenes.length} {lang === "ar" ? "مشاهد" : "scenes"}
          </span>
          <motion.div
            animate={hovered ? { x: lang === "ar" ? -4 : 4 } : { x: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-1 text-xs font-medium text-foreground/70"
          >
            <span>{lang === "ar" ? "ابدأ" : "Start"}</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              className={lang === "ar" ? "rotate-180" : ""}
            >
              <path
                d="M5 12h14M13 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>
        </div>
      </div>

      {/* Bottom accent line */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: topic.color, transformOrigin: "left" }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />
    </motion.button>
  );
}
