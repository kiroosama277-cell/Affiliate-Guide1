"use client";
import { motion } from "framer-motion";

interface RobotProps {
  size?: number;
  speaking?: boolean;
  expression?: "happy" | "wave" | "point";
  className?: string;
}

/**
 * Nova — the friendly AI robot guide.
 * Pure SVG with Framer Motion animations (no Lottie asset required).
 * Eyes blink, antenna pulses, body floats, mouth talks when speaking.
 */
export function Robot({
  size = 200,
  speaking = false,
  expression = "happy",
  className = "",
}: RobotProps) {
  return (
    <motion.div
      className={`relative ${className}`}
      style={{ width: size, height: size }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        className="w-full h-full relative"
      >
        <svg
          viewBox="0 0 200 200"
          width={size}
          height={size}
          className="overflow-visible"
        >
          <defs>
            <linearGradient id="robotBody" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E0E7FF" />
              <stop offset="50%" stopColor="#A5B4FC" />
              <stop offset="100%" stopColor="#818CF8" />
            </linearGradient>
            <linearGradient id="robotFace" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E1B4B" />
              <stop offset="100%" stopColor="#312E81" />
            </linearGradient>
            <radialGradient id="eyeGlow" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0%" stopColor="#FCD34D" />
              <stop offset="60%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="accentLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Antenna */}
          <motion.g
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "100px 30px" }}
          >
            <line
              x1="100"
              y1="55"
              x2="100"
              y2="30"
              stroke="url(#accentLine)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <motion.circle
              cx="100"
              cy="25"
              r="6"
              fill="#FCD34D"
              filter="url(#glow)"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </motion.g>

          {/* Head */}
          <rect
            x="55"
            y="55"
            width="90"
            height="80"
            rx="22"
            fill="url(#robotBody)"
            stroke="#C7D2FE"
            strokeWidth="1.5"
          />

          {/* Face screen */}
          <rect
            x="65"
            y="68"
            width="70"
            height="54"
            rx="14"
            fill="url(#robotFace)"
          />

          {/* Eyes */}
          <motion.g
            animate={{ scaleY: [1, 1, 0.1, 1] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              times: [0, 0.85, 0.92, 1],
              ease: "easeInOut",
            }}
            style={{ transformOrigin: "100px 95px" }}
          >
            <circle cx="85" cy="95" r="9" fill="url(#eyeGlow)" />
            <circle cx="115" cy="95" r="9" fill="url(#eyeGlow)" />
            <circle cx="85" cy="95" r="4" fill="#FEF3C7" />
            <circle cx="115" cy="95" r="4" fill="#FEF3C7" />
          </motion.g>

          {/* Mouth (talks when speaking) */}
          {speaking ? (
            <motion.rect
              x="92"
              y="108"
              width="16"
              height="4"
              rx="2"
              fill="#06B6D4"
              animate={{ height: [4, 8, 4], y: [108, 106, 108] }}
              transition={{ duration: 0.3, repeat: Infinity }}
            />
          ) : (
            <path
              d="M 90 110 Q 100 116 110 110"
              stroke="#06B6D4"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
          )}

          {/* Side ear pods */}
          <circle cx="55" cy="95" r="6" fill="url(#robotBody)" stroke="#C7D2FE" strokeWidth="1" />
          <circle cx="145" cy="95" r="6" fill="url(#robotBody)" stroke="#C7D2FE" strokeWidth="1" />
          <circle cx="55" cy="95" r="2.5" fill="#06B6D4" />
          <circle cx="145" cy="95" r="2.5" fill="#06B6D4" />

          {/* Body */}
          <rect
            x="60"
            y="135"
            width="80"
            height="55"
            rx="18"
            fill="url(#robotBody)"
            stroke="#C7D2FE"
            strokeWidth="1.5"
          />

          {/* Body chest display */}
          <rect
            x="80"
            y="148"
            width="40"
            height="28"
            rx="6"
            fill="url(#robotFace)"
          />
          <motion.rect
            x="86"
            y="155"
            width="28"
            height="3"
            rx="1.5"
            fill="#10B981"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          />
          <motion.rect
            x="86"
            y="162"
            width="20"
            height="3"
            rx="1.5"
            fill="#06B6D4"
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ duration: 1.4, repeat: Infinity, delay: 0.3 }}
          />
          <motion.rect
            x="86"
            y="169"
            width="24"
            height="3"
            rx="1.5"
            fill="#F59E0B"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.4, repeat: Infinity, delay: 0.6 }}
          />

          {/* Arms */}
          {expression === "wave" ? (
            <motion.g
              animate={{ rotate: [0, 25, -10, 25, 0] }}
              transition={{ duration: 1.2, repeat: Infinity }}
              style={{ transformOrigin: "150px 145px" }}
            >
              <rect
                x="148"
                y="142"
                width="14"
                height="38"
                rx="7"
                fill="url(#robotBody)"
                stroke="#C7D2FE"
                strokeWidth="1"
              />
              <circle cx="155" cy="180" r="7" fill="url(#robotBody)" stroke="#C7D2FE" strokeWidth="1" />
            </motion.g>
          ) : (
            <>
              <rect
                x="40"
                y="142"
                width="14"
                height="38"
                rx="7"
                fill="url(#robotBody)"
                stroke="#C7D2FE"
                strokeWidth="1"
              />
              <circle cx="47" cy="180" r="7" fill="url(#robotBody)" stroke="#C7D2FE" strokeWidth="1" />
            </>
          )}
          <rect
            x="148"
            y="142"
            width="14"
            height="38"
            rx="7"
            fill="url(#robotBody)"
            stroke="#C7D2FE"
            strokeWidth="1"
          />
          <circle cx="155" cy="180" r="7" fill="url(#robotBody)" stroke="#C7D2FE" strokeWidth="1" />
        </svg>

        {/* Floor glow */}
        <motion.div
          className="absolute left-1/2 -translate-x-1/2 rounded-full"
          style={{
            bottom: -8,
            width: size * 0.7,
            height: 12,
            background:
              "radial-gradient(ellipse at center, oklch(0.74 0.18 55 / 0.5), transparent 70%)",
            filter: "blur(4px)",
          }}
          animate={{ opacity: [0.6, 0.9, 0.6] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </motion.div>
  );
}
