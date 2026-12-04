"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Flame, Sparkles, Wand2, Wind } from "lucide-react";
import { useCelebration } from "./CelebrationProvider";

const CANDLES = [
  { x: 162, topY: 82, delay: "0s" },
  { x: 196, topY: 72, delay: "0.25s" },
  { x: 230, topY: 64, delay: "0.12s" },
  { x: 264, topY: 72, delay: "0.35s" },
  { x: 298, topY: 82, delay: "0.18s" },
];

const SPRINKLES = [
  { top: "14%", left: "12%", color: "#E7B75B", rotate: 28 },
  { top: "24%", right: "14%", color: "#FFF1D6", rotate: -35 },
  { top: "45%", left: "8%", color: "#C58A4A", rotate: 42 },
  { top: "55%", right: "10%", color: "#E7B75B", rotate: -18 },
  { top: "74%", left: "15%", color: "#FFF1D6", rotate: 14 },
  { top: "72%", right: "16%", color: "#C58A4A", rotate: -44 },
];

export function BirthdayCakeSection() {
  const prefersReducedMotion = useReducedMotion();
  const { triggerConfetti } = useCelebration();

  const [candlesLit, setCandlesLit] = useState(true);
  const [wishMade, setWishMade] = useState(false);

  const handleMakeWish = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!candlesLit) return;
    setCandlesLit(false);
    setWishMade(true);

    const rect = e.currentTarget.getBoundingClientRect();
    triggerConfetti({
      originX: (rect.left + rect.width / 2) / window.innerWidth,
      originY: (rect.top + rect.height / 2) / window.innerHeight,
      count: 95,
      spread: 1.3,
    });
  };

  const handleRelight = () => {
    setCandlesLit(true);
    setWishMade(false);
  };

  return (
    <section
      id="cake"
      className="relative overflow-hidden bg-[radial-gradient(circle_at_top,_#FFF8EB_0%,_#FFF1D6_45%,_#F2D7AE_100%)] px-4 py-20 text-[#2B160F] sm:px-8 sm:py-28"
    >
      <div className="relative z-20 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#6F3E27]/30 bg-[#FFF8EC] px-4 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-[#6F3E27] shadow-sm">
            <Flame className="h-3.5 w-3.5 text-[#C58A4A]" />
            Three-Tier Atelier Patisserie
          </span>
          <h2 className="font-display text-chocolate-gradient mt-4 text-3xl font-bold sm:text-5xl">
            The Grand Birthday Cake
          </h2>
          <p className="mt-4 text-base font-medium italic text-[#40251B]/90 sm:text-lg">
            &ldquo;May your day be as sweet as chocolate and as special as you are!&rdquo;
          </p>
        </motion.div>

        <div className="chocolate-glass relative mt-12 grid items-center gap-10 overflow-hidden rounded-[36px] p-6 text-[#FFF1D6] sm:p-10 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Floating Golden Sprinkles & Sparkles */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {SPRINKLES.map((sp, i) => (
              <motion.span
                key={i}
                style={{
                  top: sp.top,
                  left: sp.left,
                  right: sp.right,
                  backgroundColor: sp.color,
                  rotate: sp.rotate,
                }}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: [0, -10, 0], opacity: [0.45, 0.95, 0.45] }
                }
                transition={{
                  duration: 4.2 + i * 0.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute h-1.5 w-4 rounded-full shadow-[0_0_8px_rgba(231,183,91,0.5)]"
              />
            ))}
          </div>

          {/* 3D-Style Three-Layer Chocolate Birthday Cake SVG */}
          <div className="relative flex flex-col items-center justify-center">
            <svg
              viewBox="0 0 460 410"
              className="h-auto w-full max-w-[440px] drop-shadow-[0_24px_38px_rgba(8,3,1,0.78)]"
              role="img"
              aria-label="Three-layer 3D chocolate birthday cake with dripping ganache, chocolate curls, strawberries, and five golden candles"
            >
              <defs>
                <radialGradient id="cakeAmbientGlow" cx="0.5" cy="0.22" r="0.48">
                  <stop offset="0%" stopColor="#E7B75B" stopOpacity={candlesLit ? "0.55" : "0.1"} />
                  <stop offset="100%" stopColor="#2B160F" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="tier3Grad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#3B1D12" />
                  <stop offset="35%" stopColor="#724028" />
                  <stop offset="68%" stopColor="#562C1A" />
                  <stop offset="100%" stopColor="#28120A" />
                </linearGradient>
                <linearGradient id="tier2Grad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#452316" />
                  <stop offset="38%" stopColor="#7C472D" />
                  <stop offset="72%" stopColor="#5D311D" />
                  <stop offset="100%" stopColor="#2C150C" />
                </linearGradient>
                <linearGradient id="tier1Grad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#4B2618" />
                  <stop offset="40%" stopColor="#864D31" />
                  <stop offset="72%" stopColor="#65351F" />
                  <stop offset="100%" stopColor="#2E160D" />
                </linearGradient>
                <linearGradient id="ganache3D" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#512615" />
                  <stop offset="55%" stopColor="#271109" />
                  <stop offset="100%" stopColor="#160804" />
                </linearGradient>
                <linearGradient id="goldStand3D" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#9C692F" />
                  <stop offset="35%" stopColor="#FFF1D6" />
                  <stop offset="60%" stopColor="#E7B75B" />
                  <stop offset="100%" stopColor="#855622" />
                </linearGradient>
              </defs>

              <circle cx="230" cy="110" r="170" fill="url(#cakeAmbientGlow)" />

              {/* Ornate Pedestal */}
              <ellipse cx="230" cy="378" rx="145" ry="18" fill="#120603" opacity="0.7" />
              <path d="M202 338 L258 338 L272 374 L188 374 Z" fill="url(#goldStand3D)" />
              <ellipse cx="230" cy="374" rx="70" ry="12" fill="#C58A4A" />
              <ellipse cx="230" cy="336" rx="164" ry="26" fill="url(#goldStand3D)" />
              <ellipse cx="230" cy="331" rx="148" ry="20" fill="#2B160F" />

              {/* ====== LAYER 3 (BOTTOM TIER) ====== */}
              <path
                d="M90 258 L90 324 C90 342 370 342 370 324 L370 258 Z"
                fill="url(#tier3Grad)"
              />
              {/* Cream mousse filling seam */}
              <path
                d="M90 292 C140 308 320 308 370 292"
                stroke="#C58A4A"
                strokeOpacity="0.45"
                strokeWidth="4"
                fill="none"
              />
              <ellipse cx="230" cy="258" rx="140" ry="22" fill="#7D462B" />
              {/* Glossy Ganache Drip Layer 3 */}
              <path
                d="M90 258 C90 278 370 278 370 258 L370 276
                   C354 276 348 308 336 308 C324 308 318 278 300 278
                   C282 278 276 318 264 318 C252 318 246 278 228 278
                   C210 278 204 312 192 312 C180 312 174 278 156 278
                   C138 278 132 304 120 304 C108 304 102 278 90 278 Z"
                fill="url(#ganache3D)"
              />
              <path d="M118 272 Q230 290 342 272" stroke="#E7B75B" strokeOpacity="0.45" strokeWidth="2.5" fill="none" />

              {/* ====== LAYER 2 (MIDDLE TIER) ====== */}
              <path
                d="M122 188 L122 250 C122 266 338 266 338 250 L338 188 Z"
                fill="url(#tier2Grad)"
              />
              <ellipse cx="230" cy="188" rx="108" ry="18" fill="#854B2E" />
              <path
                d="M122 188 C122 206 338 206 338 188 L338 206
                   C324 206 318 234 308 234 C298 234 292 206 276 206
                   C260 206 254 240 244 240 C234 240 228 206 212 206
                   C196 206 190 232 180 232 C170 232 164 206 148 206
                   C136 206 130 224 122 216 Z"
                fill="url(#ganache3D)"
              />
              <path d="M146 202 Q230 218 314 202" stroke="#FFF1D6" strokeOpacity="0.4" strokeWidth="2.2" fill="none" />

              {/* ====== LAYER 1 (TOP TIER) ====== */}
              <path
                d="M152 122 L152 182 C152 196 308 196 308 182 L308 122 Z"
                fill="url(#tier1Grad)"
              />
              <ellipse cx="230" cy="122" rx="78" ry="15" fill="#462214" />
              <path
                d="M152 122 C152 138 308 138 308 122 L308 140
                   C296 140 292 166 282 166 C272 166 268 140 254 140
                   C240 140 236 172 226 172 C216 172 212 140 198 140
                   C184 140 180 164 170 164 C162 164 158 148 152 140 Z"
                fill="url(#ganache3D)"
              />
              <path d="M170 135 Q230 148 290 135" stroke="#E7B75B" strokeOpacity="0.5" strokeWidth="2.2" fill="none" />

              {/* Decorative Tempered Chocolate Shards & Strawberries */}
              {/* Top Rim Strawberries */}
              <g transform="translate(174, 114)">
                <path d="M-8 0 C-11 8 -6 16 0 18 C6 16 11 8 8 0 Z" fill="#C81E32" />
                <path d="M-6 0 L0 -6 L6 0 Z" fill="#4D7C3F" />
              </g>
              <g transform="translate(286, 114)">
                <path d="M-8 0 C-11 8 -6 16 0 18 C6 16 11 8 8 0 Z" fill="#C81E32" />
                <path d="M-6 0 L0 -6 L6 0 Z" fill="#4D7C3F" />
              </g>
              {/* Middle Rim Chocolate Squares & Strawberries */}
              <polygon points="134,178 148,172 152,188 138,192" fill="#3B1C10" stroke="#E7B75B" strokeOpacity="0.5" />
              <polygon points="326,178 312,172 308,188 322,192" fill="#3B1C10" stroke="#E7B75B" strokeOpacity="0.5" />
              <circle cx="114" cy="254" r="7.5" fill="#C81E32" />
              <circle cx="346" cy="254" r="7.5" fill="#C81E32" />
              {/* Golden Pearls */}
              {[136, 168, 200, 230, 260, 292, 324].map((px, i) => (
                <circle key={i} cx={px} cy={258 + (i % 2) * 2} r="3.5" fill="#E7B75B" />
              ))}

              {/* ====== 5 GOLDEN BIRTHDAY CANDLES ====== */}
              {CANDLES.map((c, idx) => (
                <g key={idx}>
                  <rect
                    x={c.x - 4.5}
                    y={c.topY}
                    width="9"
                    height={120 - c.topY}
                    rx="3.5"
                    fill="url(#goldStand3D)"
                  />
                  {/* Diagonal stripe on candle */}
                  <line
                    x1={c.x - 3}
                    y1={c.topY + 12}
                    x2={c.x + 3}
                    y2={c.topY + 18}
                    stroke="#FFF1D6"
                    strokeOpacity="0.55"
                    strokeWidth="1.5"
                  />
                  {/* Wick */}
                  <line
                    x1={c.x}
                    y1={c.topY - 5}
                    x2={c.x}
                    y2={c.topY}
                    stroke="#1D0D08"
                    strokeWidth="2"
                  />

                  {/* Lit Flame vs Blown-out Smoke Wisp */}
                  {candlesLit ? (
                    <g
                      className="animate-candle-flame"
                      style={{
                        transformOrigin: `${c.x}px ${c.topY - 5}px`,
                        animationDelay: c.delay,
                      }}
                    >
                      <ellipse
                        cx={c.x}
                        cy={c.topY - 15}
                        rx="9"
                        ry="13"
                        fill="#E7B75B"
                        opacity="0.32"
                      />
                      <path
                        d={`M${c.x} ${c.topY - 26}
                            C${c.x + 6.5} ${c.topY - 16} ${c.x + 5.5} ${c.topY - 7} ${c.x} ${c.topY - 5}
                            C${c.x - 5.5} ${c.topY - 7} ${c.x - 6.5} ${c.topY - 16} ${c.x} ${c.topY - 26} Z`}
                        fill="#F59E0B"
                      />
                      <path
                        d={`M${c.x} ${c.topY - 20}
                            C${c.x + 3} ${c.topY - 14} ${c.x + 2.5} ${c.topY - 8} ${c.x} ${c.topY - 7}
                            C${c.x - 2.5} ${c.topY - 8} ${c.x - 3} ${c.topY - 14} ${c.x} ${c.topY - 20} Z`}
                        fill="#FFF1D6"
                      />
                    </g>
                  ) : (
                    <motion.path
                      initial={{ opacity: 0.9, y: 0 }}
                      animate={{ opacity: [0.8, 0.45, 0], y: -26 }}
                      transition={{ duration: 1.8, ease: "easeOut" }}
                      d={`M${c.x} ${c.topY - 6} Q${c.x - 5} ${c.topY - 18} ${c.x + 3} ${c.topY - 30}`}
                      stroke="#FFF1D6"
                      strokeOpacity="0.6"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      fill="none"
                    />
                  )}
                </g>
              ))}
            </svg>
          </div>

          {/* Wish Controls & Revealed Birthday Blessing */}
          <div className="relative z-20 flex flex-col items-center text-center lg:items-start lg:text-left">
            <span className="font-script text-3xl text-[#E7B75B] sm:text-4xl">
              Close Your Eyes &amp; Wish
            </span>
            <h3 className="font-display mt-2 text-2xl font-bold text-[#FFF1D6] sm:text-3xl">
              {candlesLit
                ? "Five Golden Candles Are Glowing For You"
                : "Your Birthday Wish Is On Its Way!"}
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-[#FFF1D6]/80 sm:text-base">
              {candlesLit
                ? "Take a breath, make a heartfelt birthday wish, and blow out the glowing candles on the chocolate cake."
                : "Every spark has carried your wish into the celebration sky. May joy, warmth, and sweetness follow you all year long."}
            </p>

            <AnimatePresence mode="wait">
              {wishMade && (
                <motion.div
                  key="wish-card"
                  initial={{ opacity: 0, y: 12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.45 }}
                  className="mt-6 w-full rounded-2xl border border-[#E7B75B]/40 bg-gradient-to-br from-[#6F3E27]/55 to-[#2B160F]/85 p-5 shadow-lg"
                >
                  <div className="flex items-center justify-center gap-2 text-[#E7B75B] lg:justify-start">
                    <Sparkles className="h-4 w-4" />
                    <span className="text-xs font-bold uppercase tracking-[0.2em]">
                      Birthday Wish Sealed
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-medium text-[#FFF1D6]">
                    &ldquo;May your day be as sweet as chocolate and as special as you are!&rdquo;
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              {candlesLit ? (
                <motion.button
                  type="button"
                  onClick={handleMakeWish}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#FFF1D6]/40 bg-gradient-to-r from-[#C58A4A] via-[#E7B75B] to-[#C58A4A] px-7 py-3.5 text-sm font-bold text-[#2B160F] shadow-[0_12px_34px_rgba(231,183,91,0.35)]"
                >
                  <Wind className="h-4 w-4" />
                  Make a Wish
                </motion.button>
              ) : (
                <motion.button
                  type="button"
                  onClick={handleRelight}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#E7B75B]/45 bg-[#40251B] px-7 py-3.5 text-sm font-bold text-[#FFF1D6] shadow-lg transition hover:border-[#E7B75B] hover:bg-[#6F3E27]"
                >
                  <Wand2 className="h-4 w-4 text-[#E7B75B]" />
                  Light Candles Again
                </motion.button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
