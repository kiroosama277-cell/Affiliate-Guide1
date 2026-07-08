"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import type { TileItem, Lang } from "@/lib/scenes-data";
import { L } from "@/lib/scenes-data";
import {
  LayoutDashboard,
  Hash,
  Link2,
  Ticket,
  BarChart3,
  Wallet,
  LifeBuoy,
} from "lucide-react";

interface Props {
  tiles: TileItem[];
  lang: Lang;
  isMobile: boolean;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Dashboard: LayoutDashboard,
  "Affiliate ID": Hash,
  "Referral Link": Link2,
  "Promo Code": Ticket,
  Reports: BarChart3,
  Finance: Wallet,
  Support: LifeBuoy,
};

/** Giant floating dashboard — every tile lights up on hover. */
export function DashboardScene({ tiles, lang }: Props) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="relative rounded-3xl glass-strong p-5 sm:p-7 overflow-hidden">
      <div className="absolute inset-0 bg-grid-space opacity-20" />
      <motion.div
        className="absolute -inset-4"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.74 0.18 55 / 0.10), transparent 70%)",
        }}
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      {/* Dashboard header bar */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative flex items-center justify-between mb-5"
      >
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
        </div>
        <div className="text-[10px] font-bold text-white/40 tracking-widest uppercase">
          {lang === "ar" ? "لوحة الأفيلييت" : "Affiliate Panel"}
        </div>
        <div className="text-[10px] font-bold text-cyan-300">● Live</div>
      </motion.div>

      {/* Tiles grid */}
      <div className="relative grid grid-cols-2 sm:grid-cols-3 gap-3">
        {tiles.map((tile, i) => {
          const Icon = iconMap[tile.name] ?? LayoutDashboard;
          const isHovered = hovered === i;
          return (
            <motion.div
              key={tile.name}
              initial={{ opacity: 0, y: 12, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.15 + i * 0.1 }}
              onHoverStart={() => setHovered(i)}
              onHoverEnd={() => setHovered(null)}
              whileHover={{ y: -4, scale: 1.03 }}
              className="relative rounded-xl glass p-4 cursor-pointer overflow-hidden"
              style={{
                borderColor: isHovered ? tile.color : undefined,
                boxShadow: isHovered ? `0 0 32px ${tile.color}80` : undefined,
              }}
            >
              {/* Background pulse on hover */}
              <motion.div
                className="absolute inset-0 opacity-0"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${tile.color}30, transparent 70%)`,
                }}
                animate={{ opacity: isHovered ? 1 : 0 }}
              />

              <div className="relative flex flex-col items-start gap-2">
                <motion.div
                  className="w-9 h-9 rounded-lg grid place-items-center"
                  style={{
                    background: `linear-gradient(135deg, ${tile.color}, ${tile.color}40)`,
                  }}
                  animate={isHovered ? { rotate: [0, -8, 8, 0], scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.4 }}
                >
                  <Icon className="w-4 h-4 text-white" />
                </motion.div>
                <div className="text-xs font-bold">{tile.name}</div>
                <div className="text-[10px] text-white/50 leading-snug">
                  {L(tile.desc, lang)}
                </div>
              </div>

              {/* Light strip */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-0.5"
                style={{ background: tile.color }}
                animate={{ scaleX: isHovered ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Footer balance bar */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 + tiles.length * 0.1 }}
        className="relative mt-5 rounded-xl glass-tint-amber p-4 flex items-center justify-between"
      >
        <div>
          <div className="text-[10px] text-white/50 font-bold uppercase tracking-widest">
            {lang === "ar" ? "الرصيد المتاح" : "Available balance"}
          </div>
          <motion.div
            className="text-2xl font-black text-amber-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            $1,248.50
          </motion.div>
        </div>
        <motion.div
          animate={{ y: [0, -6, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="text-3xl"
        >
          💸
        </motion.div>
      </motion.div>
    </div>
  );
}
