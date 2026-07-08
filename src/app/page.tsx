"use client";
import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { AmbientBackground } from "@/components/ambient-background";
import { Homepage } from "@/components/homepage";
import { TopicViewer } from "@/components/topic-viewer";
import type { Topic, Lang } from "@/lib/topics-data";

export default function Home() {
  const [lang, setLang] = useState<Lang>("ar");
  const [activeTopic, setActiveTopic] = useState<Topic | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    document.documentElement.setAttribute("lang", lang);
  }, [lang]);

  const toggleLang = () => setLang((l) => (l === "ar" ? "en" : "ar"));

  return (
    <>
      <AmbientBackground />

      <AnimatePresence mode="wait">
        {activeTopic ? (
          <TopicViewer
            key="topic"
            topic={activeTopic}
            lang={lang}
            onToggleLang={toggleLang}
            onExit={() => setActiveTopic(null)}
          />
        ) : (
          <Homepage
            key="home"
            lang={lang}
            onToggleLang={toggleLang}
            onPickTopic={(t) => setActiveTopic(t)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
