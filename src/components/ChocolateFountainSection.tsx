"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Sparkles, UtensilsCrossed } from "lucide-react";
import { useCelebration } from "./CelebrationProvider";

type DipTreatType = "strawberry" | "marshmallow" | "wafer";

const TREAT_OPTIONS: { id: DipTreatType; label: string; note: string }[] = [
  { id: "strawberry", label: "Fresh Strawberry", note: "Ruby berry + dark ganache" },
  { id: "marshmallow", label: "Fluffy Marshmallow", note: "Cloud-soft vanilla puff" },
  { id: "wafer", label: "Crispy Wafer", note: "Golden hazelnut crunch" },
];

export function ChocolateFountainSection() {
  const prefersReducedMotion = useReducedMotion();
  const { triggerConfetti } = useCelebration();

  const [selectedTreat, setSelectedTreat] = useState<DipTreatType>("strawberry");
  const [dipStage, setDipStage] = useState<"idle" | "dipping" | "coated">("idle");
  const [hoveredBerry, setHoveredBerry] = useState<number | null>(null);
  const [dippedCount, setDippedCount] = useState(0);

  const handleDipSweet = () => {
    if (dipStage === "dipping") return;
    setDipStage("dipping");

    setTimeout(() => {
      setDipStage("coated");
      setDippedCount((c) => c + 1);
      triggerConfetti({ originX: 0.5, originY: 0.55, count: 38, spread: 0.9 });
    }, 1050);

    setTimeout(() => {
      setDipStage("idle");
    }, 3200);
  };

  return (
    <section
      id="fountain"
      className="relative overflow-hidden bg-[radial-gradient(circle_at_top,_#FFF8EB_0%,_#FFF1D6_45%,_#F2D7AE_100%)] px-4 py-20 text-[#2B160F] sm:px-8 sm:py-28"
    >
      {/* Subtle warm caramel-gold radiance */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-[12%] top-28 h-40 w-40 rounded-full bg-[#E7B75B]/25 blur-3xl" />
        <div className="absolute right-[14%] top-24 h-44 w-44 rounded-full bg-[#C58A4A]/22 blur-3xl" />
      </div>

      <div className="relative z-20 mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#6F3E27]/30 bg-[#FFF8EC] px-4 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-[#6F3E27] shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#C58A4A]" />
            The Signature Centerpiece
          </span>
          <h2 className="font-display text-chocolate-gradient mt-4 text-3xl font-bold sm:text-5xl">
            The Grand Chocolate Fountain
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#40251B]/85 sm:text-base">
            Silky warm Belgian dark chocolate cascading endlessly over three sculpted
            tiers. Hover over the strawberries or dip a treat straight into the molten stream.
          </p>
        </motion.div>

        {/* Fountain Stage Card */}
        <div className="chocolate-glass relative mt-12 overflow-hidden rounded-[36px] px-4 pb-8 pt-8 text-[#FFF1D6] sm:px-10 sm:pb-12 sm:pt-12">
          {/* Interactive Treat Selector & Dip Button Bar */}
          <div className="relative z-30 mb-6 flex flex-col items-center justify-between gap-4 border-b border-[#E7B75B]/15 pb-6 md:flex-row">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {TREAT_OPTIONS.map((opt) => {
                const active = selectedTreat === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedTreat(opt.id)}
                    className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                      active
                        ? "border border-[#E7B75B] bg-gradient-to-r from-[#6F3E27] to-[#40251B] text-[#FFF1D6] shadow-[0_0_20px_rgba(231,183,91,0.28)]"
                        : "border border-[#E7B75B]/25 bg-[#2B160F]/70 text-[#FFF1D6]/75 hover:border-[#E7B75B]/60 hover:text-[#FFF1D6]"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-4">
              {dippedCount > 0 && (
                <span className="rounded-full border border-[#E7B75B]/30 bg-[#2B160F]/80 px-3.5 py-1.5 text-xs font-medium text-[#E7B75B]">
                  {dippedCount} {dippedCount === 1 ? "Treat" : "Treats"} Dipped
                </span>
              )}

              <motion.button
                type="button"
                onClick={handleDipSweet}
                disabled={dipStage === "dipping"}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#FFF1D6]/40 bg-gradient-to-r from-[#C58A4A] via-[#E7B75B] to-[#C58A4A] px-6 py-3 text-sm font-bold text-[#2B160F] shadow-[0_10px_30px_rgba(231,183,91,0.35)] transition disabled:cursor-wait disabled:opacity-80"
              >
                <UtensilsCrossed className="h-4 w-4" />
                <span>
                  {dipStage === "dipping"
                    ? "Dipping in Molten Chocolate..."
                    : dipStage === "coated"
                    ? "Glazed & Delicious!"
                    : "Dip Something Sweet"}
                </span>
              </motion.button>
            </div>
          </div>

          {/* Main Fountain Visual Stage */}
          <div className="relative mx-auto flex max-w-4xl flex-col items-center justify-center">
            {/* Warm Golden Halo directly behind the fountain so dark chocolate pops */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,_rgba(255,241,214,0.22)_0%,_rgba(231,183,91,0.18)_45%,_transparent_75%)] blur-2xl sm:h-[460px] sm:w-[460px]"
            />
            {/* Subtle warm steam wisps rising above the fountain */}
            <div
              aria-hidden="true"
              className="pointer-events-none relative h-10 w-64 overflow-visible"
            >
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  style={{
                    left: `${28 + i * 22}%`,
                    animationDelay: `${i * 1.1}s`,
                  }}
                  className="animate-steam absolute bottom-0 h-14 w-8 rounded-full bg-gradient-to-t from-[#FFF1D6]/18 to-transparent blur-md"
                />
              ))}
            </div>

            {/* Animated Interactive Dipping Skewer Overlay */}
            <AnimatePresence>
              {dipStage !== "idle" && (
                <motion.div
                  key="dip-arm"
                  initial={{ x: 180, y: -40, opacity: 0, rotate: 18 }}
                  animate={
                    dipStage === "dipping"
                      ? { x: 42, y: 120, opacity: 1, rotate: -14 }
                      : { x: 135, y: 18, opacity: 1, rotate: 8 }
                  }
                  exit={{ x: 200, y: -30, opacity: 0 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute left-1/2 top-24 z-40 -translate-x-1/2"
                >
                  <div className="relative flex flex-col items-center">
                    {/* Golden Fondue Skewer */}
                    <div className="h-24 w-1.5 rounded-full bg-gradient-to-b from-[#FFF1D6] via-[#E7B75B] to-[#9C692F] shadow-md" />
                    {/* Dipped Treat Preview */}
                    <div className="relative -mt-2">
                      {selectedTreat === "strawberry" && (
                        <svg viewBox="0 0 64 72" className="h-14 w-12 drop-shadow-xl">
                          <path d="M22 14 L32 4 L42 14 L32 18 Z" fill="#4D7C3F" />
                          <path
                            d="M16 18 C8 22 8 44 20 58 C26 65 30 68 32 68 C34 68 38 65 44 58 C56 44 56 22 48 18 C40 14 24 14 16 18 Z"
                            fill="#D11F33"
                          />
                          {dipStage === "coated" && (
                            <motion.path
                              initial={{ opacity: 0, scaleY: 0.6 }}
                              animate={{ opacity: 1, scaleY: 1 }}
                              d="M11 32 Q21 42 32 31 Q43 44 53 32 C51 48 39 68 32 68 C25 68 13 48 11 32 Z"
                              fill="#2B160F"
                            />
                          )}
                          {dipStage === "coated" && (
                            <path
                              d="M18 42 Q29 53 44 43"
                              stroke="#E7B75B"
                              strokeOpacity="0.7"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              fill="none"
                            />
                          )}
                        </svg>
                      )}
                      {selectedTreat === "marshmallow" && (
                        <svg viewBox="0 0 64 64" className="h-12 w-12 drop-shadow-xl">
                          <rect
                            x="14"
                            y="12"
                            width="36"
                            height="40"
                            rx="10"
                            fill="#FFF7EA"
                            stroke="#E8D3B9"
                            strokeWidth="2"
                          />
                          {dipStage === "coated" && (
                            <motion.path
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              d="M14 26 Q24 35 32 27 Q41 36 50 26 V42 C50 48 45 52 40 52 H24 C19 52 14 48 14 42 Z"
                              fill="#3A1D12"
                            />
                          )}
                        </svg>
                      )}
                      {selectedTreat === "wafer" && (
                        <svg viewBox="0 0 64 64" className="h-12 w-12 drop-shadow-xl">
                          <rect
                            x="18"
                            y="8"
                            width="28"
                            height="48"
                            rx="6"
                            fill="#D2944B"
                            stroke="#9B6328"
                            strokeWidth="2"
                          />
                          <line x1="18" y1="20" x2="46" y2="20" stroke="#A66B2C" strokeWidth="1.5" />
                          <line x1="18" y1="32" x2="46" y2="32" stroke="#A66B2C" strokeWidth="1.5" />
                          {dipStage === "coated" && (
                            <motion.path
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              d="M18 28 Q26 36 33 29 Q40 37 46 28 V50 C46 54 43 56 40 56 H24 C21 56 18 54 18 50 Z"
                              fill="#2B160F"
                            />
                          )}
                        </svg>
                      )}

                      {dipStage === "coated" && (
                        <motion.span
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-1 block whitespace-nowrap rounded-full bg-[#E7B75B] px-2.5 py-0.5 text-[11px] font-bold text-[#2B160F] shadow-md"
                        >
                          Coated in Silk Ganache!
                        </motion.span>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Layered SVG Multi-Tier Chocolate Fountain */}
            <svg
              viewBox="0 0 760 540"
              className="h-auto w-full max-w-[720px] select-none drop-shadow-[0_28px_45px_rgba(8,3,1,0.75)]"
              role="img"
              aria-label="Interactive multi-tier cascading chocolate fountain surrounded by strawberries, marshmallows, and wafers"
            >
              <defs>
                {/* Brushed Steel & Bronze Basin Gradients */}
                <linearGradient id="steelBody" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#3D312B" />
                  <stop offset="22%" stopColor="#8E7B70" />
                  <stop offset="44%" stopColor="#D6C4B8" />
                  <stop offset="64%" stopColor="#6D5C53" />
                  <stop offset="85%" stopColor="#A9968B" />
                  <stop offset="100%" stopColor="#2F241F" />
                </linearGradient>

                <linearGradient id="steelRim" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#5D4E46" />
                  <stop offset="30%" stopColor="#E7D8CE" />
                  <stop offset="55%" stopColor="#8E7B70" />
                  <stop offset="80%" stopColor="#F4EAE2" />
                  <stop offset="100%" stopColor="#463932" />
                </linearGradient>

                {/* Glossy Melted Chocolate Gradients */}
                <linearGradient id="chocoTierBase" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#241009" />
                  <stop offset="26%" stopColor="#592D1A" />
                  <stop offset="48%" stopColor="#7A4228" />
                  <stop offset="72%" stopColor="#472213" />
                  <stop offset="100%" stopColor="#1D0B06" />
                </linearGradient>

                <linearGradient id="chocoCurtainGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#261009" />
                  <stop offset="22%" stopColor="#5E301B" />
                  <stop offset="38%" stopColor="#8B4D2E" />
                  <stop offset="55%" stopColor="#4F2615" />
                  <stop offset="78%" stopColor="#733D24" />
                  <stop offset="100%" stopColor="#1F0C06" />
                </linearGradient>

                <linearGradient id="chocoGloss" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFF1D6" stopOpacity="0.6" />
                  <stop offset="35%" stopColor="#E7B75B" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#C58A4A" stopOpacity="0" />
                </linearGradient>

                <radialGradient id="chocoPool" cx="0.5" cy="0.45" r="0.55">
                  <stop offset="0%" stopColor="#5A2D1A" />
                  <stop offset="55%" stopColor="#3B1B0F" />
                  <stop offset="100%" stopColor="#1E0B06" />
                </radialGradient>

                <linearGradient id="marbleTable" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#EFE1CD" />
                  <stop offset="50%" stopColor="#D8C2A8" />
                  <stop offset="100%" stopColor="#B89B7D" />
                </linearGradient>

                {/* Repeating Flowing Chocolate Ribbons Pattern (seamless 2x height loop) */}
                <pattern
                  id="chocolateFlowStripes"
                  width="64"
                  height="120"
                  patternUnits="userSpaceOnUse"
                >
                  <rect width="64" height="120" fill="transparent" />
                  <path
                    d="M12 0 C18 30 6 60 12 90 C15 105 14 115 12 120"
                    stroke="#8E4E2E"
                    strokeOpacity="0.55"
                    strokeWidth="6"
                    fill="none"
                  />
                  <path
                    d="M32 0 C26 32 38 62 32 92 C29 106 30 116 32 120"
                    stroke="#FFF1D6"
                    strokeOpacity="0.22"
                    strokeWidth="2.8"
                    fill="none"
                  />
                  <path
                    d="M50 0 C56 30 44 60 50 90 C53 105 52 115 50 120"
                    stroke="#1D0B06"
                    strokeOpacity="0.45"
                    strokeWidth="5"
                    fill="none"
                  />
                </pattern>

                {/* Clip paths for Tier 1 -> 2, Tier 2 -> 3, and Tier 3 -> Basin Curtains */}
                <clipPath id="curtainTopClip">
                  <path d="M312 118 C312 135 304 152 296 168 H464 C456 152 448 135 448 118 Z" />
                </clipPath>
                <clipPath id="curtainMidClip">
                  <path d="M276 206 C272 228 260 248 252 266 H508 C500 248 488 228 484 206 Z" />
                </clipPath>
                <clipPath id="curtainBotClip">
                  <path d="M238 304 C236 332 232 356 226 376 H534 C528 356 524 332 522 304 Z" />
                </clipPath>
              </defs>

              {/* Warm Marble Table Plinth */}
              <ellipse cx="380" cy="468" rx="345" ry="52" fill="#130704" opacity="0.55" />
              <path
                d="M44 452 Q380 402 716 452 L738 498 Q380 534 22 498 Z"
                fill="url(#marbleTable)"
                opacity="0.92"
              />
              {/* Subtle marble veining */}
              <path
                d="M110 462 Q210 444 285 470 T480 458 T650 476"
                stroke="#9C7B5C"
                strokeOpacity="0.28"
                strokeWidth="2.5"
                fill="none"
              />

              {/* Stainless Steel Pedestal Base */}
              <ellipse cx="380" cy="458" rx="142" ry="22" fill="#180A06" opacity="0.7" />
              <path
                d="M262 396 L252 452 C252 468 508 468 508 452 L498 396 Z"
                fill="url(#steelBody)"
              />
              <ellipse cx="380" cy="452" rx="128" ry="18" fill="none" stroke="#FFF1D6" strokeOpacity="0.25" strokeWidth="1.5" />

              {/* Wide Stainless Basin Bowl */}
              <path
                d="M174 352 C178 408 242 426 380 426 C518 426 582 408 586 352 Z"
                fill="url(#steelBody)"
              />
              <ellipse cx="380" cy="352" rx="206" ry="38" fill="url(#steelRim)" />
              <ellipse cx="380" cy="354" rx="192" ry="32" fill="url(#chocoPool)" />

              {/* Animated Ripples in the Chocolate Basin Pool */}
              <g className={prefersReducedMotion ? "" : "animate-pool-ripple"} style={{ transformOrigin: "380px 356px" }}>
                <ellipse
                  cx="380"
                  cy="356"
                  rx="148"
                  ry="22"
                  fill="none"
                  stroke="#C58A4A"
                  strokeOpacity="0.45"
                  strokeWidth="2"
                />
                <ellipse
                  cx="380"
                  cy="356"
                  rx="112"
                  ry="16"
                  fill="none"
                  stroke="#FFF1D6"
                  strokeOpacity="0.3"
                  strokeWidth="1.5"
                />
              </g>

              {/* Central Tower Support Tube (visible slightly between curtains) */}
              <rect x="348" y="110" width="64" height="250" fill="url(#steelBody)" />

              {/* ====== TIER 3 -> BASIN CASCADING CURTAIN ====== */}
              <g clipPath="url(#curtainBotClip)">
                <rect x="220" y="300" width="320" height="84" fill="url(#chocoCurtainGrad)" />
                <g className={prefersReducedMotion ? "" : "animate-choco-flow"}>
                  <rect x="220" y="180" width="320" height="240" fill="url(#chocolateFlowStripes)" />
                </g>
                {/* Curtain Arch Cutouts for 3D depth */}
                <path
                  d="M276 378 C276 330 302 322 308 378 Z"
                  fill="#1E0B06"
                  opacity="0.7"
                />
                <path
                  d="M452 378 C458 322 484 330 484 378 Z"
                  fill="#1E0B06"
                  opacity="0.7"
                />
              </g>

              {/* ====== TIER 3 (WIDE LOWER DOME) ====== */}
              <path
                d="M222 292 C222 260 538 260 538 292 C538 318 222 318 222 292 Z"
                fill="url(#chocoTierBase)"
              />
              <ellipse cx="380" cy="278" rx="145" ry="24" fill="#6B371E" />
              {/* Glossy curved highlight across Tier 3 */}
              <path
                d="M248 288 Q320 306 435 298"
                stroke="#FFF1D6"
                strokeOpacity="0.45"
                strokeWidth="4.5"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M285 270 Q365 262 455 272"
                stroke="#E7B75B"
                strokeOpacity="0.35"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />

              {/* ====== TIER 2 -> TIER 3 CASCADING CURTAIN ====== */}
              <g clipPath="url(#curtainMidClip)">
                <rect x="245" y="202" width="270" height="72" fill="url(#chocoCurtainGrad)" />
                <g className={prefersReducedMotion ? "" : "animate-choco-flow-slow"}>
                  <rect x="245" y="82" width="270" height="240" fill="url(#chocolateFlowStripes)" />
                </g>
              </g>

              {/* ====== TIER 2 (MIDDLE DOME) ====== */}
              <path
                d="M254 198 C254 170 506 170 506 198 C506 222 254 222 254 198 Z"
                fill="url(#chocoTierBase)"
              />
              <ellipse cx="380" cy="186" rx="116" ry="20" fill="#743E24" />
              <path
                d="M282 198 Q350 212 435 204"
                stroke="#FFF1D6"
                strokeOpacity="0.52"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />

              {/* ====== TIER 1 -> TIER 2 CASCADING CURTAIN ====== */}
              <g clipPath="url(#curtainTopClip)">
                <rect x="290" y="114" width="180" height="62" fill="url(#chocoCurtainGrad)" />
                <g className={prefersReducedMotion ? "" : "animate-choco-flow"}>
                  <rect x="290" y="-6" width="180" height="240" fill="url(#chocolateFlowStripes)" />
                </g>
              </g>

              {/* ====== TIER 1 (TOP CROWN DOME) ====== */}
              <path
                d="M294 114 C294 88 466 88 466 114 C466 135 294 135 294 114 Z"
                fill="url(#chocoTierBase)"
              />
              <ellipse cx="380" cy="100" rx="86" ry="16" fill="#7D4428" />
              <ellipse cx="380" cy="96" rx="34" ry="8" fill="#C58A4A" opacity="0.35" />
              <path
                d="M320 112 Q368 124 420 114"
                stroke="#FFF1D6"
                strokeOpacity="0.6"
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
              />

              {/* Animated Falling Chocolate Droplets */}
              {[
                { cx: 242, cy: 312, delay: "0s" },
                { cx: 318, cy: 316, delay: "0.65s" },
                { cx: 444, cy: 316, delay: "1.2s" },
                { cx: 516, cy: 312, delay: "0.35s" },
                { cx: 282, cy: 215, delay: "0.9s" },
                { cx: 476, cy: 215, delay: "1.5s" },
              ].map((drop, i) => (
                <g
                  key={i}
                  className={prefersReducedMotion ? "" : "animate-droplet"}
                  style={{ animationDelay: drop.delay }}
                >
                  <path
                    d={`M${drop.cx} ${drop.cy - 8} C${drop.cx + 5} ${drop.cy} ${drop.cx + 4} ${drop.cy + 7} ${drop.cx} ${drop.cy + 7} C${drop.cx - 4} ${drop.cy + 7} ${drop.cx - 5} ${drop.cy} ${drop.cx} ${drop.cy - 8} Z`}
                    fill="#6F3E27"
                  />
                  <circle cx={drop.cx - 1.2} cy={drop.cy + 1.5} r="1.3" fill="#FFF1D6" opacity="0.65" />
                </g>
              ))}

              {/* ====== INTERACTIVE SURROUNDING TREATS ON MARBLE TABLE ====== */}
              {/* Left Cluster: Interactive Strawberries (hover to dip!) */}
              {[
                { x: 108, y: 448, scale: 1, idx: 0 },
                { x: 152, y: 462, scale: 0.92, idx: 1 },
                { x: 192, y: 446, scale: 0.96, idx: 2 },
              ].map((berry) => {
                const isHovered = hoveredBerry === berry.idx;
                return (
                  <g
                    key={berry.idx}
                    transform={`translate(${berry.x}, ${berry.y}) scale(${berry.scale})`}
                    onMouseEnter={() => setHoveredBerry(berry.idx)}
                    onMouseLeave={() => setHoveredBerry(null)}
                    onClick={() => {
                      setSelectedTreat("strawberry");
                      handleDipSweet();
                    }}
                    className="cursor-pointer"
                  >
                    <motion.g
                      animate={
                        isHovered
                          ? { y: -14, rotate: -14 }
                          : { y: 0, rotate: 0 }
                      }
                      transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    >
                      <ellipse cx="0" cy="26" rx="20" ry="7" fill="#180A05" opacity="0.35" />
                      <path
                        d="M-16 -6 C-24 2 -18 24 -4 30 C0 32 4 32 8 30 C22 24 24 2 16 -6 C8 -12 -8 -12 -16 -6 Z"
                        fill="#C81E32"
                      />
                      {/* Strawberry seeds */}
                      <circle cx="-6" cy="4" r="1.2" fill="#FDE68A" />
                      <circle cx="5" cy="6" r="1.2" fill="#FDE68A" />
                      <circle cx="0" cy="14" r="1.2" fill="#FDE68A" />
                      {/* Chocolate coating rises smoothly on hover! */}
                      <motion.path
                        initial={false}
                        animate={{ opacity: isHovered ? 1 : 0.25 }}
                        transition={{ duration: 0.28 }}
                        d="M-17 10 Q-8 18 0 10 Q10 19 18 10 C15 24 6 31 2 31 C-4 31 -14 23 -17 10 Z"
                        fill="#2B160F"
                      />
                      {isHovered && (
                        <path
                          d="M-10 18 Q0 24 11 18"
                          stroke="#E7B75B"
                          strokeWidth="2"
                          strokeLinecap="round"
                          fill="none"
                        />
                      )}
                      {/* Green leaf crown */}
                      <path d="M-12 -10 L0 -20 L12 -10 L0 -5 Z" fill="#4D7C3F" />
                    </motion.g>
                  </g>
                );
              })}

              {/* Center-Left Fluffy Marshmallows */}
              <g transform="translate(232, 468)">
                <rect x="-18" y="-12" width="24" height="28" rx="6" fill="#FFF7EB" stroke="#DFC8AD" strokeWidth="1.5" />
                <ellipse cx="-6" cy="-12" rx="12" ry="4" fill="#FFFDF8" />
                <rect x="10" y="-6" width="24" height="26" rx="6" fill="#F7EAD7" stroke="#DFC8AD" strokeWidth="1.5" />
                <ellipse cx="22" cy="-6" rx="12" ry="4" fill="#FFFDF8" />
              </g>

              {/* Right Cluster: Crispy Wafers & Chocolate Truffle Bites */}
              <g transform="translate(525, 456)">
                {/* Chocolate Truffle Bites */}
                <circle cx="0" cy="16" r="13" fill="#4B2516" />
                <circle cx="24" cy="20" r="12" fill="#3A1B0F" />
                <circle cx="48" cy="15" r="14" fill="#5B2F1C" />
                <path d="M-6 12 Q2 7 8 14" stroke="#E7B75B" strokeWidth="1.8" fill="none" />
                <path d="M40 10 Q48 5 55 12" stroke="#C58A4A" strokeWidth="1.8" fill="none" />

                {/* Rolled Golden Wafers */}
                <g transform="translate(82, -6) rotate(-14)">
                  <rect x="0" y="0" width="54" height="15" rx="7" fill="#D5984E" stroke="#9B6328" strokeWidth="1.5" />
                  <path d="M0 0 H18 V15 H0 C-3 15 -3 0 0 0 Z" fill="#2B160F" />
                </g>
                <g transform="translate(94, 14) rotate(8)">
                  <rect x="0" y="0" width="56" height="15" rx="7" fill="#C58A4A" stroke="#8C5620" strokeWidth="1.5" />
                  <path d="M0 0 H20 V15 H0 C-3 15 -3 0 0 0 Z" fill="#3B1D12" />
                </g>
              </g>
            </svg>

            {/* Subtle Helper Caption */}
            <p className="mt-2 text-center text-xs text-[#FFF1D6]/65 sm:text-sm">
              Tip: Hover over the strawberries on the left or click{" "}
              <span className="font-semibold text-[#E7B75B]">
                Dip Something Sweet
              </span>{" "}
              above to coat a treat in flowing dark chocolate.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
