"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Gift, Heart, RotateCcw, Sparkles } from "lucide-react";
import { useCelebration } from "./CelebrationProvider";

export function SurpriseSection() {
  const prefersReducedMotion = useReducedMotion();
  const { triggerConfetti } = useCelebration();
  const [opened, setOpened] = useState(false);

  const handleOpenSurprise = (e: React.MouseEvent<HTMLButtonElement>) => {
    setOpened(true);
    const rect = e.currentTarget.getBoundingClientRect();
    const ox = (rect.left + rect.width / 2) / window.innerWidth;
    const oy = (rect.top + rect.height / 2) / window.innerHeight;

    triggerConfetti({ originX: ox, originY: oy, count: 140, spread: 1.5 });
    setTimeout(() => {
      triggerConfetti({ originX: 0.3, originY: 0.4, count: 70, spread: 1.25 });
      triggerConfetti({ originX: 0.7, originY: 0.4, count: 70, spread: 1.25 });
    }, 240);
  };

  return (
    <section
      id="gifts"
      className="relative overflow-hidden bg-[radial-gradient(circle_at_top,_#FFF8EB_0%,_#FFF1D6_45%,_#F2D7AE_100%)] px-4 py-24 text-[#2B160F] sm:px-8 sm:py-32"
    >
      <span id="surprise" className="sr-only" />
      {/* Floating golden glow behind gift box */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E7B75B]/22 blur-[130px]" />
      </div>

      <div className="relative z-20 mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#6F3E27]/30 bg-[#FFF8EC] px-4 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-[#6F3E27] shadow-sm">
            <Gift className="h-3.5 w-3.5 text-[#C58A4A]" />
            Golden Ribbon Finale
          </span>
          <h2 className="font-display text-chocolate-gradient mt-4 text-3xl font-bold sm:text-5xl">
            Your Birthday Surprise
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#40251B]/85 sm:text-base">
            A handcrafted chocolate-velvet keepsake box tied in shimmering gold awaits
            at the heart of tonight&apos;s celebration.
          </p>
        </motion.div>

        <div className="chocolate-glass relative mt-12 overflow-hidden rounded-[36px] px-6 py-12 text-[#FFF1D6] sm:px-12 sm:py-16">
          {/* Floating Hearts & Golden Sparkles when opened */}
          <AnimatePresence>
            {opened && !prefersReducedMotion && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
              >
                {[
                  { left: "14%", delay: 0 },
                  { left: "28%", delay: 0.25 },
                  { left: "50%", delay: 0.1 },
                  { left: "72%", delay: 0.35 },
                  { left: "86%", delay: 0.2 },
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ y: 180, opacity: 0, scale: 0.7 }}
                    animate={{ y: -120, opacity: [0, 1, 0], scale: [0.8, 1.2, 0.9] }}
                    transition={{
                      duration: 3.2,
                      delay: item.delay,
                      repeat: Infinity,
                      ease: "easeOut",
                    }}
                    style={{ left: item.left, bottom: "15%" }}
                    className="absolute text-[#E7B75B]"
                  >
                    {idx % 2 === 0 ? (
                      <Heart className="h-5 w-5 fill-[#C58A4A] text-[#E7B75B]" />
                    ) : (
                      <Sparkles className="h-5 w-5 text-[#FFF1D6]" />
                    )}
                  </motion.div>
                ))}
              </div>
            )}
          </AnimatePresence>

          {/* Animated 3D Chocolate Gift Box + Golden Bow */}
          <div className="relative mx-auto flex max-w-xs flex-col items-center justify-center">
            {opened && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1.15 }}
                transition={{ duration: 0.6 }}
                className="pointer-events-none absolute top-4 h-36 w-52 rounded-full bg-[#E7B75B]/35 blur-2xl"
              />
            )}

            <svg
              viewBox="0 0 280 250"
              className="relative z-10 h-auto w-60 drop-shadow-[0_22px_36px_rgba(8,3,1,0.75)] sm:w-72"
              role="img"
              aria-label="Luxury chocolate gift box with golden ribbon and bow"
            >
              <defs>
                <linearGradient id="giftBoxBody" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#6F3E27" />
                  <stop offset="55%" stopColor="#40251B" />
                  <stop offset="100%" stopColor="#24110A" />
                </linearGradient>
                <linearGradient id="giftRibbonGold" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFF1D6" />
                  <stop offset="45%" stopColor="#E7B75B" />
                  <stop offset="100%" stopColor="#B87A35" />
                </linearGradient>
              </defs>

              <ellipse cx="140" cy="224" rx="95" ry="15" fill="#120603" opacity="0.65" />

              {/* Box Base */}
              <rect
                x="56"
                y="108"
                width="168"
                height="112"
                rx="14"
                fill="url(#giftBoxBody)"
                stroke="#C58A4A"
                strokeOpacity="0.4"
                strokeWidth="2"
              />
              {/* Vertical Golden Ribbon */}
              <rect x="126" y="108" width="28" height="112" fill="url(#giftRibbonGold)" />
              {/* Horizontal Golden Ribbon */}
              <rect x="56" y="152" width="168" height="22" fill="url(#giftRibbonGold)" />

              <AnimatePresence>
                {opened && (
                  <motion.g
                    initial={{ opacity: 0, y: 28, scale: 0.7 }}
                    animate={{ opacity: 1, y: -16, scale: 1 }}
                    transition={{ duration: 0.65, delay: 0.2 }}
                    style={{ transformOrigin: "140px 118px" }}
                  >
                    {[
                      [98, 112],
                      [140, 104],
                      [182, 112],
                      [118, 132],
                      [162, 132],
                    ].map(([cx, cy], i) => (
                      <g key={i}>
                        <rect
                          x={cx - 13}
                          y={cy - 13}
                          width="26"
                          height="26"
                          rx="6"
                          fill={i % 2 ? "#6F3E27" : "#3A1D13"}
                          stroke="#E7B75B"
                          strokeOpacity="0.55"
                        />
                        <circle cx={cx} cy={cy} r="4" fill="#C58A4A" />
                      </g>
                    ))}
                  </motion.g>
                )}
              </AnimatePresence>

              {/* Animated Box Lid + Sculpted Bow */}
              <motion.g
                animate={
                  opened
                    ? { y: -48, rotate: -14, x: -10 }
                    : { y: 0, rotate: 0, x: 0 }
                }
                transition={{ type: "spring", stiffness: 180, damping: 16 }}
                style={{ transformOrigin: "60px 105px" }}
              >
                <rect
                  x="46"
                  y="80"
                  width="188"
                  height="34"
                  rx="10"
                  fill="#5A2F1C"
                  stroke="#E7B75B"
                  strokeOpacity="0.55"
                  strokeWidth="2"
                />
                <rect x="126" y="80" width="28" height="34" fill="url(#giftRibbonGold)" />
                {/* Golden Bow Loops */}
                <path
                  d="M140 80 C114 44 74 50 82 74 C90 94 124 85 140 80 Z"
                  fill="url(#giftRibbonGold)"
                />
                <path
                  d="M140 80 C166 44 206 50 198 74 C190 94 156 85 140 80 Z"
                  fill="url(#giftRibbonGold)"
                />
                <circle cx="140" cy="79" r="10" fill="#FFF1D6" />
              </motion.g>
            </svg>
          </div>

          {/* Surprise Message Reveal */}
          <AnimatePresence mode="wait">
            {opened ? (
              <motion.div
                key="revealed-msg"
                initial={{ opacity: 0, y: 18, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.55 }}
                className="relative z-20 mx-auto mt-6 max-w-2xl rounded-3xl border border-[#E7B75B]/45 bg-gradient-to-br from-[#6F3E27]/55 via-[#40251B]/80 to-[#2B160F]/90 p-6 shadow-2xl sm:p-8"
              >
                <p className="font-script text-3xl text-[#E7B75B] sm:text-4xl">
                  A Box Full of Sweet Happiness!
                </p>
                <p className="font-display mt-3 text-lg leading-relaxed text-[#FFF1D6] sm:text-2xl">
                  &ldquo;Today is all about celebrating you! May your life always be filled
                  with happiness, love, laughter, and endless sweetness.&rdquo;
                </p>
                <div className="mt-6 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setOpened(false)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E7B75B]/40 bg-[#2B160F]/80 px-5 py-2.5 text-xs font-semibold text-[#FFF1D6] transition hover:border-[#E7B75B] hover:text-[#E7B75B]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Close &amp; Replay Surprise
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="open-btn"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="relative z-20 mt-6"
              >
                <motion.button
                  type="button"
                  onClick={handleOpenSurprise}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex cursor-pointer items-center gap-3 rounded-full border border-[#FFF1D6]/45 bg-gradient-to-r from-[#C58A4A] via-[#E7B75B] to-[#C58A4A] px-8 py-4 text-base font-bold text-[#2B160F] shadow-[0_14px_40px_rgba(231,183,91,0.38)] transition hover:shadow-[0_18px_48px_rgba(231,183,91,0.55)]"
                >
                  <Gift className="h-5 w-5" />
                  Open Chocolate Box
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
