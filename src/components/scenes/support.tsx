"use client";
import { motion } from "framer-motion";
import type { Lang } from "@/lib/topics-data";
import { settings } from "@/lib/topics-data";
import { Mail, Send, MessageCircle } from "lucide-react";

type P = { topicColor: string; lang: Lang };

/* ===== Support — two clickable cards ===== */
export function Cards({ topicColor, lang }: P) {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="grid sm:grid-cols-2 gap-4">
        {/* Card 1: Official Support — clickable email */}
        <motion.a
          href={`mailto:${settings.supportEmail}`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          whileHover={{ y: -6 }}
          className="group relative rounded-2xl glass-strong p-6 overflow-hidden block"
          style={{ boxShadow: `inset 0 0 0 1px ${topicColor}30` }}
        >
          {/* Hover tint */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{ background: `radial-gradient(circle at 50% 0%, ${topicColor}20, transparent 60%)` }}
          />

          <div className="relative">
            {/* Icon */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="w-14 h-14 rounded-2xl grid place-items-center mb-4"
              style={{
                background: `linear-gradient(135deg, ${topicColor}, ${topicColor}40)`,
                boxShadow: `0 8px 24px -4px ${topicColor}80`,
              }}
            >
              <Mail className="w-6 h-6 text-white" />
            </motion.div>

            <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">
              {lang === "ar" ? "الدعم الرسمي" : "Official Support"}
            </div>
            <div className="text-sm font-bold mb-3">
              {lang === "ar" ? "راسلنا عبر البريد" : "Email us directly"}
            </div>

            {/* Email chip */}
            <div
              className="rounded-md px-3 py-2 inline-flex items-center gap-2 mb-3"
              style={{ background: `${topicColor}10`, boxShadow: `inset 0 0 0 1px ${topicColor}30` }}
            >
              <span className="text-xs font-mono font-bold" style={{ color: topicColor }}>
                {settings.supportEmail}
              </span>
            </div>

            {/* CTA */}
            <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: topicColor }}>
              <span>{lang === "ar" ? "افتح البريد" : "Open Email"}</span>
              <motion.span
                animate={{ x: lang === "ar" ? [0, -3, 0] : [0, 3, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                {lang === "ar" ? "←" : "→"}
              </motion.span>
            </div>
          </div>
        </motion.a>

        {/* Card 2: Affiliate Manager — Telegram + WhatsApp */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          whileHover={{ y: -6 }}
          className="group relative rounded-2xl glass-strong p-6 overflow-hidden"
          style={{ boxShadow: `inset 0 0 0 1px ${topicColor}30` }}
        >
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{ background: `radial-gradient(circle at 50% 0%, ${topicColor}20, transparent 60%)` }}
          />

          <div className="relative">
            {/* Icon */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
              className="w-14 h-14 rounded-2xl grid place-items-center mb-4"
              style={{
                background: `linear-gradient(135deg, ${topicColor}, ${topicColor}40)`,
                boxShadow: `0 8px 24px -4px ${topicColor}80`,
              }}
            >
              <MessageCircle className="w-6 h-6 text-white" />
            </motion.div>

            <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">
              {lang === "ar" ? "مدير الأفيلييت" : "Affiliate Manager"}
            </div>
            <div className="text-sm font-bold mb-3">
              {lang === "ar" ? "تواصل مباشر" : "Direct contact"}
            </div>

            {/* Telegram button */}
            <motion.a
              href={settings.affiliateManager.telegram}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 rounded-md px-3 py-2 mb-2 w-full"
              style={{
                background: "rgba(38, 165, 228, 0.15)",
                boxShadow: "inset 0 0 0 1px rgba(38, 165, 228, 0.4)",
              }}
            >
              <Send className="w-4 h-4" style={{ color: "#26A5E4" }} />
              <span className="text-xs font-bold flex-1" style={{ color: "#26A5E4" }}>Telegram</span>
              <motion.span
                animate={{ x: [0, 2, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="text-xs"
                style={{ color: "#26A5E4" }}
              >
                →
              </motion.span>
            </motion.a>

            {/* WhatsApp button */}
            <motion.a
              href={settings.affiliateManager.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 rounded-md px-3 py-2 w-full"
              style={{
                background: "rgba(37, 211, 102, 0.15)",
                boxShadow: "inset 0 0 0 1px rgba(37, 211, 102, 0.4)",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ color: "#25D366" }}>
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
              </svg>
              <span className="text-xs font-bold flex-1" style={{ color: "#25D366" }}>WhatsApp</span>
              <motion.span
                animate={{ x: [0, 2, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="text-xs"
                style={{ color: "#25D366" }}
              >
                →
              </motion.span>
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Helper note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-4 text-center text-[10px] text-muted-foreground"
      >
        {lang === "ar"
          ? "يمكنك تعديل هذه الروابط بسهولة من ملف الإعدادات"
          : "These links can be easily edited from the settings file"}
      </motion.div>
    </div>
  );
}

export const SupportScenes = {
  cards: Cards,
};
