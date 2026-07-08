"use client";
import { motion } from "framer-motion";
import type { FlowItem, Lang } from "@/lib/scenes-data";
import { L } from "@/lib/scenes-data";
import { Building2, User, Users, Coins, ChevronDown } from "lucide-react";

interface Props {
  items: FlowItem[];
  lang: Lang;
  isMobile: boolean;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  building: Building2,
  user: User,
  users: Users,
  coins: Coins,
};

/** Holographic flow: Company → Affiliate → Players → Commission */
export function AffiliateFlowScene({ items, lang }: Props) {
  return (
    <div className="relative rounded-3xl glass p-6 sm:p-8 overflow-hidden">
      {/* Holographic grid backdrop */}
      <div className="absolute inset-0 bg-grid-space opacity-20" />
      <motion.div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.65 0.18 195 / 0.12), transparent 70%)",
        }}
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      <div className="relative grid gap-3 sm:gap-4">
        {items.map((item, i) => {
          const Icon = iconMap[item.icon] ?? Building2;
          return (
            <div key={i}>
              <motion.div
                initial={{ opacity: 0, x: lang === "ar" ? -40 : 40, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.4, duration: 0.6, ease: "easeOut" }}
                whileHover={{ scale: 1.03, y: -2 }}
                className="relative flex items-center gap-4 rounded-2xl glass-strong px-5 py-4"
              >
                {/* Glow */}
                <motion.div
                  className="absolute inset-0 rounded-2xl opacity-30"
                  style={{ boxShadow: `0 0 30px ${item.color}` }}
                  animate={{ opacity: [0.2, 0.5, 0.2] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                />
                {/* Icon disc */}
                <motion.div
                  className="relative w-14 h-14 rounded-2xl grid place-items-center shrink-0"
                  style={{
                    background: `linear-gradient(135deg, ${item.color}, ${item.color}40)`,
                  }}
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.2 }}
                >
                  <Icon className="w-6 h-6 text-white" />
                </motion.div>
                {/* Label */}
                <div className="flex-1">
                  <div className="text-xs text-white/40 font-bold uppercase tracking-widest mb-0.5">
                    {lang === "ar" ? "المرحلة" : "Step"} {i + 1}
                  </div>
                  <div className="text-lg sm:text-xl font-bold" style={{ color: item.color }}>
                    {L(item.label, lang)}
                  </div>
                </div>
                {/* Floating index */}
                <motion.div
                  className="text-3xl font-black opacity-20"
                  style={{ color: item.color }}
                  animate={{ opacity: [0.1, 0.3, 0.1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                >
                  0{i + 1}
                </motion.div>
              </motion.div>

              {/* Arrow connector */}
              {i < items.length - 1 && (
                <motion.div
                  initial={{ opacity: 0, scaleY: 0 }}
                  animate={{ opacity: 1, scaleY: 1 }}
                  transition={{ delay: 0.6 + i * 0.4, duration: 0.4 }}
                  className="flex justify-center my-1"
                >
                  <motion.div
                    animate={{ y: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="text-amber-400/60"
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.div>
                </motion.div>
              )}
            </div>
          );
        })}
      </div>

      {/* Loop badge */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 + items.length * 0.4 }}
        className="mt-5 flex justify-center"
      >
        <div className="glass-tint-emerald rounded-full px-4 py-1.5 text-xs font-bold text-emerald-300 flex items-center gap-1.5">
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          >
            ↻
          </motion.span>
          {lang === "ar" ? "دورة الأرباح المستمرة" : "Continuous earnings loop"}
        </div>
      </motion.div>
    </div>
  );
}
