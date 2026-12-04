"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Copy, Sparkles } from "lucide-react";
import { BIRTHDAY_FORTUNES } from "@/data/birthdayData";
import { useCelebration } from "./CelebrationProvider";

export function FortuneJarSection() {
  const { triggerConfetti } = useCelebration();
  const [fortuneIndex, setFortuneIndex] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const handleDrawFortune = () => {
    const nextIdx =
      fortuneIndex === null
        ? 0
        : (fortuneIndex + 1 + Math.floor(Math.random() * (BIRTHDAY_FORTUNES.length - 1))) %
          BIRTHDAY_FORTUNES.length;
    setFortuneIndex(nextIdx);
    setCopied(false);
    triggerConfetti({ originX: 0.5, originY: 0.52, count: 65, spread: 1.05 });
  };

  const currentFortune =
    fortuneIndex !== null ? BIRTHDAY_FORTUNES[fortuneIndex] : null;

  const handleCopy = async () => {
    if (!currentFortune) return;
    const text = `"${currentFortune.fortune}" — Chocolate Fortune (${currentFortune.pairing})`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="fortune"
      className="relative overflow-hidden bg-[radial-gradient(circle_at_top,_#FFF8EB_0%,_#FFF1D6_45%,_#F2D7AE_100%)] px-4 py-20 text-[#2B160F] sm:px-8 sm:py-24"
    >
      <div className="relative z-20 mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#6F3E27]/30 bg-[#FFF8EC] px-4 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-[#6F3E27] shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#C58A4A]" />
            Golden Truffle Wishes
          </span>
          <h2 className="font-display text-chocolate-gradient mt-4 text-3xl font-bold sm:text-5xl">
            Chocolate Fortune Jar
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#40251B]/85 sm:text-base">
            Tap the crystal truffle jar to unwrap a gold-foiled birthday blessing and
            your lucky dessert pairing.
          </p>
        </motion.div>

        <div className="chocolate-glass mt-10 grid items-center gap-8 rounded-[32px] p-6 text-[#FFF1D6] sm:p-10 md:grid-cols-[0.85fr_1.15fr]">
          {/* Interactive Truffle Jar SVG */}
          <div className="flex flex-col items-center">
            <motion.button
              type="button"
              onClick={handleDrawFortune}
              whileHover={{ scale: 1.04, rotate: -1.5 }}
              whileTap={{ scale: 0.96 }}
              aria-label="Draw a birthday fortune from the chocolate truffle jar"
              className="group cursor-pointer focus:outline-none"
            >
              <svg
                viewBox="0 0 220 240"
                className="h-56 w-auto drop-shadow-[0_18px_32px_rgba(10,4,2,0.6)]"
              >
                <defs>
                  <linearGradient id="jarGlass" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FFF1D6" stopOpacity="0.38" />
                    <stop offset="50%" stopColor="#E7B75B" stopOpacity="0.14" />
                    <stop offset="100%" stopColor="#FFF1D6" stopOpacity="0.28" />
                  </linearGradient>
                  <linearGradient id="jarLid" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#9C692F" />
                    <stop offset="50%" stopColor="#FFF1D6" />
                    <stop offset="100%" stopColor="#C58A4A" />
                  </linearGradient>
                </defs>
                {/* Jar Lid */}
                <rect x="64" y="24" width="92" height="22" rx="8" fill="url(#jarLid)" />
                <circle cx="110" cy="18" r="10" fill="#E7B75B" />
                {/* Glass Body */}
                <path
                  d="M54 54 H166 L176 92 V196 C176 212 162 222 144 222 H76 C58 222 44 212 44 196 V92 Z"
                  fill="url(#jarGlass)"
                  stroke="#FFF1D6"
                  strokeOpacity="0.5"
                  strokeWidth="2.5"
                />
                {/* Gold & Chocolate Truffles inside */}
                <circle cx="82" cy="190" r="18" fill="#5A2E1B" />
                <circle cx="114" cy="194" r="19" fill="#E7B75B" />
                <circle cx="144" cy="188" r="17" fill="#3E1D11" />
                <circle cx="72" cy="160" r="17" fill="#C58A4A" />
                <circle cx="104" cy="162" r="18" fill="#4A2516" />
                <circle cx="138" cy="160" r="18" fill="#E7B75B" />
                <circle cx="90" cy="132" r="16" fill="#6F3E27" />
                <circle cx="126" cy="134" r="16" fill="#C58A4A" />
                {/* Specular highlight */}
                <path
                  d="M62 96 V186"
                  stroke="#FFF1D6"
                  strokeOpacity="0.45"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </motion.button>

            <button
              type="button"
              onClick={handleDrawFortune}
              className="mt-2 cursor-pointer rounded-full bg-gradient-to-r from-[#C58A4A] via-[#E7B75B] to-[#C58A4A] px-6 py-3 text-xs font-bold text-[#2B160F] shadow-lg transition hover:brightness-105"
            >
              {currentFortune ? "Draw Another Truffle" : "Pick a Golden Truffle"}
            </button>
          </div>

          {/* Revealed Fortune Card */}
          <div className="flex min-h-[200px] flex-col justify-center">
            <AnimatePresence mode="wait">
              {currentFortune ? (
                <motion.div
                  key={fortuneIndex}
                  initial={{ opacity: 0, y: 12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="rounded-3xl border border-[#E7B75B]/45 bg-[#2B160F]/85 p-6 shadow-xl"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#E7B75B]">
                    <Sparkles className="h-3.5 w-3.5" />
                    Golden Foil Fortune
                  </span>
                  <p className="font-display mt-3 text-lg leading-relaxed text-[#FFF1D6] sm:text-xl">
                    &ldquo;{currentFortune.fortune}&rdquo;
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E7B75B]/20 pt-3.5">
                    <span className="text-xs text-[#C58A4A]">
                      Pairing: <strong className="text-[#FFF1D6]">{currentFortune.pairing}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E7B75B]/40 bg-[#40251B] px-3.5 py-1.5 text-xs font-semibold text-[#E7B75B] transition hover:bg-[#E7B75B] hover:text-[#2B160F]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy Fortune
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="fortune-empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="rounded-3xl border border-dashed border-[#E7B75B]/35 bg-[#2B160F]/45 p-8 text-center"
                >
                  <p className="font-display text-xl text-[#FFF1D6]">
                    Your Golden Fortune Awaits
                  </p>
                  <p className="mt-2 text-sm text-[#FFF1D6]/75">
                    Click the jar or press &ldquo;Pick a Golden Truffle&rdquo; to reveal a
                    sweet birthday prophecy.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
