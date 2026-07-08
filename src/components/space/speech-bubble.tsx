"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props {
  text: string;
  dir?: "rtl" | "ltr";
  /** Typewriter speed (ms per char). 0 disables typewriter. */
  speed?: number;
  className?: string;
}

/**
 * Glassmorphic speech bubble with a typewriter effect.
 */
export function SpeechBubble({ text, dir = "rtl", speed = 22, className = "" }: Props) {
  const [shown, setShown] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    setShown("");
    setDone(false);
    if (speed === 0) {
      setShown(text);
      setDone(true);
      return;
    }
    let i = 0;
    const id = setInterval(() => {
      i++;
      setShown(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(id);
        setDone(true);
      }
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={`relative glass-strong rounded-2xl px-5 py-4 max-w-md shadow-2xl ${className}`}
      dir={dir}
    >
      {/* Tail */}
      <div
        className="absolute -top-2 w-4 h-4 rotate-45 glass-strong"
        style={{
          [dir === "rtl" ? "right" : "left"]: 28,
          borderBottom: "none",
          [dir === "rtl" ? "borderLeft" : "borderRight"]: "none",
        }}
      />
      <p className="text-sm sm:text-base leading-relaxed text-foreground/95 font-medium">
        {shown}
        {!done && (
          <motion.span
            className="inline-block w-0.5 h-4 ms-0.5 align-middle bg-primary"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          />
        )}
      </p>
    </motion.div>
  );
}
