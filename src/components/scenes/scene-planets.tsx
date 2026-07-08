"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import type { PlanetItem, Lang } from "@/lib/scenes-data";
import { Facebook, Send, Search, Megaphone } from "lucide-react";

interface Props {
  planets: PlanetItem[];
  lang: Lang;
  isMobile: boolean;
}

// Map icon string → component. TikTok/Instagram use emoji since lucide lacks them.
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  facebook: Facebook,
  telegram: Send,
  search: Search,
  megaphone: Megaphone,
};

const emojiFor = (name: string) => {
  if (name === "TikTok") return "🎵";
  if (name === "Instagram") return "📸";
  return "🪐";
};

/** Spaceship flies through planets; clicking a planet lands on it. */
export function PlanetsScene({ planets, lang }: Props) {
  const [active, setActive] = useState(0);

  return (
    <div className="relative rounded-3xl glass p-5 sm:p-7 overflow-hidden">
      <div className="absolute inset-0 bg-grid-space opacity-20" />
      {/* Travelling star streaks */}
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-px bg-white/40"
          style={{
            top: `${10 + Math.random() * 80}%`,
            left: 0,
            width: `${20 + Math.random() * 40}px`,
          }}
          animate={{ x: ["-10%", "120%"], opacity: [0, 1, 0] }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 4,
          }}
        />
      ))}

      <div className="relative grid sm:grid-cols-[1fr_auto] gap-5 items-center">
        {/* Planet orbit visualization */}
        <div className="relative h-[260px] sm:h-[320px] grid place-items-center">
          {/* Orbit rings */}
          {[1, 0.75, 0.5].map((scale, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full border border-white/10"
              style={{ width: 280 * scale, height: 280 * scale }}
              animate={{ rotate: 360 }}
              transition={{ duration: 30 + i * 10, repeat: Infinity, ease: "linear" }}
            />
          ))}

          {/* Center sun */}
          <motion.div
            className="absolute w-12 h-12 rounded-full"
            style={{
              background: "radial-gradient(circle, #FCD34D, #F59E0B, #DC2626)",
              boxShadow: "0 0 60px #F59E0B",
            }}
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />

          {/* Planets positioned around the orbit */}
          {planets.map((p, i) => {
            const angle = (i / planets.length) * Math.PI * 2;
            const radius = 110;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            const isActive = active === i;
            const Icon = iconMap[p.icon];

            return (
              <motion.button
                key={p.name}
                className="absolute"
                style={{ x, y }}
                onClick={() => setActive(i)}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 + i * 0.1, type: "spring" }}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  animate={{
                    y: [0, -6, 0],
                    scale: isActive ? 1.2 : 1,
                  }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.3 }}
                  className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full grid place-items-center"
                  style={{
                    background: `radial-gradient(circle at 30% 30%, ${p.color}, ${p.color}40)`,
                    boxShadow: isActive
                      ? `0 0 32px ${p.color}, 0 0 64px ${p.color}80`
                      : `0 0 16px ${p.color}80`,
                  }}
                >
                  {/* Planet ring */}
                  <div
                    className="absolute -inset-2 rounded-full border opacity-30"
                    style={{ borderColor: p.color, transform: "rotateX(70deg)" }}
                  />
                  {Icon ? (
                    <Icon className="w-5 h-5 text-white relative z-10" />
                  ) : (
                    <span className="text-xl relative z-10">{emojiFor(p.name)}</span>
                  )}
                </motion.div>
              </motion.button>
            );
          })}
        </div>

        {/* Active planet info card */}
        <motion.div
          key={active}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-strong rounded-2xl p-5 min-w-[220px]"
          style={{ boxShadow: `0 0 32px ${planets[active].color}40` }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div
              className="w-12 h-12 rounded-full grid place-items-center"
              style={{
                background: `radial-gradient(circle at 30% 30%, ${planets[active].color}, ${planets[active].color}40)`,
              }}
            >
              {(() => {
                const Icon = iconMap[planets[active].icon];
                return Icon ? <Icon className="w-5 h-5 text-white" /> : <span>{emojiFor(planets[active].name)}</span>;
              })()}
            </div>
            <div>
              <div className="text-[10px] text-white/50 font-bold uppercase tracking-widest">
                {lang === "ar" ? "كوكب ترافيك" : "Traffic planet"}
              </div>
              <div className="text-lg font-bold" style={{ color: planets[active].color }}>
                {planets[active].name}
              </div>
            </div>
          </div>
          <div className="text-xs text-white/70 leading-relaxed mb-3">
            {lang === "ar"
              ? "هذا الكوكب يمثل قناة تسويق. كلما زادت جودة المحتوى، زاد عدد اللاعبين القادمين منه."
              : "This planet represents a marketing channel. Higher content quality → more players from it."}
          </div>
          <div className="flex gap-1.5 flex-wrap">
            {planets.map((p, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === active ? "w-6" : "w-1.5 bg-white/20"
                }`}
                style={i === active ? { background: p.color } : undefined}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
