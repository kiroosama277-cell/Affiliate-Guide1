"use client";
import { motion } from "framer-motion";
import type { FieldItem, Lang } from "@/lib/scenes-data";
import { L } from "@/lib/scenes-data";
import { Mail, Phone, Tag, Hash, Check } from "lucide-react";
import { useState } from "react";

interface Props {
  fields: FieldItem[];
  lang: Lang;
  isMobile: boolean;
}

const iconFor = (i: number) => [Mail, Phone, Tag, Hash][i] ?? Mail;

/** Floating holographic registration form — fields light up one by one. */
export function CreateAccountScene({ fields, lang }: Props) {
  const [filled, setFilled] = useState<Record<number, string>>({});
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <div className="relative rounded-3xl glass p-6 sm:p-8 overflow-hidden">
      <div className="absolute inset-0 bg-grid-space opacity-20" />
      <motion.div
        className="absolute -inset-4"
        style={{
          background:
            "radial-gradient(ellipse at top, oklch(0.6 0.20 300 / 0.15), transparent 70%)",
        }}
        animate={{ opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      <div className="relative max-w-md mx-auto">
        {/* Form header */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 mb-5"
        >
          <motion.div
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-pink-500 grid place-items-center"
            animate={{ boxShadow: ["0 0 0px #8B5CF6", "0 0 24px #8B5CF6", "0 0 0px #8B5CF6"] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="text-white font-bold text-sm">A</span>
          </motion.div>
          <div>
            <div className="text-sm font-bold">{lang === "ar" ? "نموذج التسجيل" : "Registration form"}</div>
            <div className="text-[10px] text-white/50">{fields.length} {lang === "ar" ? "حقول" : "fields"}</div>
          </div>
        </motion.div>

        <div className="space-y-3">
          {fields.map((f, i) => {
            const Icon = iconFor(i);
            const isActive = i === activeIdx;
            const isFilled = !!filled[i];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: lang === "ar" ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.15 }}
                onClick={() => setActiveIdx(i)}
                className={`relative rounded-xl px-4 py-3 cursor-pointer transition-all ${
                  isActive
                    ? "glass-strong border-violet-400/60"
                    : "glass border-white/10"
                }`}
                style={isActive ? { boxShadow: "0 0 24px oklch(0.60 0.20 300 / 0.4)" } : undefined}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-lg grid place-items-center shrink-0 transition ${
                      isFilled
                        ? "bg-emerald-500/20 text-emerald-300"
                        : isActive
                          ? "bg-violet-500/20 text-violet-300"
                          : "bg-white/5 text-white/40"
                    }`}
                  >
                    {isFilled ? <Check className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold">{L(f.name, lang)}</div>
                    <div className="text-[10px] text-white/50 truncate">{L(f.hint, lang)}</div>
                  </div>
                  <motion.div
                    className={`h-1 rounded-full ${isFilled ? "bg-emerald-400" : "bg-white/20"}`}
                    animate={{ width: isFilled ? 32 : 8 }}
                  />
                </div>
                {/* Fake input underline */}
                <motion.div
                  className="absolute bottom-0 left-4 right-4 h-px origin-left"
                  style={{ background: "linear-gradient(90deg, #8B5CF6, transparent)" }}
                  animate={{ scaleX: isActive ? 1 : 0 }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Action bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 + fields.length * 0.15 }}
          className="mt-5 flex items-center gap-2"
        >
          <button
            onClick={() => {
              const next: Record<number, string> = {};
              fields.forEach((_, i) => (next[i] = "demo"));
              setFilled(next);
              setActiveIdx(fields.length);
            }}
            className="flex-1 rounded-xl px-4 py-2.5 text-xs font-bold text-white"
            style={{ background: "linear-gradient(120deg, #8B5CF6, #EC4899)" }}
          >
            {lang === "ar" ? "تفعيل الحساب" : "Activate account"}
          </button>
          <button
            onClick={() => {
              setFilled({});
              setActiveIdx(0);
            }}
            className="rounded-xl px-4 py-2.5 text-xs font-bold glass hover:bg-white/10"
          >
            {lang === "ar" ? "إعادة" : "Reset"}
          </button>
        </motion.div>
      </div>
    </div>
  );
}
