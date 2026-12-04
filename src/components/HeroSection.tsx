"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  Calendar,
  CloudRain,
  PartyPopper,
  Sparkles,
} from "lucide-react";
import { useCelebration } from "./CelebrationProvider";
import { useBirthdayCountdown } from "@/hooks/useBirthdayCountdown";

export function HeroSection() {
  const {
    triggerConfetti,
    triggerChocolateRain,
    birthdayDate,
  } = useCelebration();
  const prefersReducedMotion = useReducedMotion();
  const [celebrating, setCelebrating] = useState(false);
  const { countdown } = useBirthdayCountdown(birthdayDate);

  const handleCelebrate = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const originX = (rect.left + rect.width / 2) / window.innerWidth;
    const originY = (rect.top + rect.height / 2) / window.innerHeight;

    setCelebrating(true);
    triggerConfetti({ originX, originY, count: 145, spread: 1.45 });
    triggerChocolateRain(55);
    setTimeout(() => {
      triggerConfetti({ originX: 0.25, originY: 0.35, count: 65, spread: 1.2 });
      triggerConfetti({ originX: 0.75, originY: 0.35, count: 65, spread: 1.2 });
    }, 220);

    setTimeout(() => {
      setCelebrating(false);
      const next = document.getElementById("fountain");
      next?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 680);
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_top,_#FFF8EB_0%,_#FFF1D6_48%,_#F2D7AE_100%)] px-4 pb-20 pt-28 text-[#2B160F] sm:px-8 lg:pt-32"
    >
      {/* Top Chocolate Dripping Curtain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 165"
          preserveAspectRatio="none"
          className="h-24 w-full sm:h-32 md:h-36"
        >
          <defs>
            <linearGradient id="heroTopDrip" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2B160F" />
              <stop offset="55%" stopColor="#4A2719" />
              <stop offset="100%" stopColor="#351B11" />
            </linearGradient>
          </defs>
          <path
            d="M0,0 L1440,0 L1440,56
               C1392,56 1384,128 1350,128
               C1316,128 1310,58 1255,58
               C1200,58 1192,146 1156,146
               C1120,146 1110,54 1054,54
               C998,54 990,114 958,114
               C926,114 918,48 860,48
               C804,48 792,150 756,150
               C720,150 710,56 654,56
               C596,56 588,120 554,120
               C520,120 514,48 456,48
               C398,48 390,144 356,144
               C322,144 314,58 256,58
               C200,58 190,118 158,118
               C126,118 118,52 64,52
               C24,52 16,96 0,96 Z"
            fill="url(#heroTopDrip)"
          />
          <path
            d="M153,110 Q158,115 163,110 M351,136 Q356,141 361,136 M549,112 Q554,117 559,112 M751,142 Q756,147 761,142 M953,106 Q958,111 963,106 M1151,138 Q1156,143 1161,138 M1345,120 Q1350,125 1355,120"
            stroke="#E7B75B"
            strokeOpacity="0.6"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>

      {/* Warm Ambient Golden Spotlights & Caramel Silk Rays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute left-1/2 top-1/3 h-[580px] w-[580px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E7B75B]/20 blur-[140px]" />
        <div className="absolute -left-24 top-1/2 h-[380px] w-[380px] rounded-full bg-[#C58A4A]/20 blur-[120px]" />
        <div className="absolute -right-24 top-1/4 h-[380px] w-[380px] rounded-full bg-[#FFF1D6]/10 blur-[130px]" />
        <div className="absolute bottom-0 left-1/2 h-64 w-[860px] -translate-x-1/2 rounded-full bg-[#C58A4A]/18 blur-[120px]" />
      </div>

      {/* Animated Cocoa Particles & Golden Sparkles in Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      >
        {[
          { left: "12%", top: "28%", size: 8, dur: 5.2, delay: 0 },
          { left: "22%", top: "72%", size: 10, dur: 6.4, delay: 0.7 },
          { left: "82%", top: "26%", size: 9, dur: 5.8, delay: 0.4 },
          { left: "88%", top: "68%", size: 11, dur: 6.9, delay: 1.1 },
          { left: "48%", top: "18%", size: 7, dur: 4.8, delay: 0.9 },
        ].map((dot, idx) => (
          <motion.span
            key={idx}
            style={{
              left: dot.left,
              top: dot.top,
              width: dot.size,
              height: dot.size,
            }}
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    y: [0, -22, 0],
                    opacity: [0.35, 0.95, 0.35],
                    scale: [0.9, 1.25, 0.9],
                  }
            }
            transition={{
              duration: dot.dur,
              delay: dot.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute rounded-full bg-[#E7B75B] shadow-[0_0_12px_rgba(231,183,91,0.8)]"
          />
        ))}
      </div>

      {/* Main Hero Grid */}
      <div className="relative z-30 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        {/* Copy & CTA */}
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#6F3E27]/30 bg-[#FFF8EC] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#6F3E27] shadow-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#C58A4A]" />
            Luxury Chocolate Soirée
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="font-script text-3xl text-[#8C5229] sm:text-4xl"
          >
            Cheers to a Sweet New Year
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16 }}
            className="font-display text-chocolate-gradient mt-2 text-5xl font-bold leading-[1.06] tracking-tight sm:text-6xl md:text-7xl"
          >
            Happy Birthday!
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.26 }}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#40251B]/90 sm:text-xl lg:mx-0"
          >
            A Celebration Filled With Love, Chocolate &amp; Sweet Memories
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mx-auto mt-6 flex w-full max-w-xl flex-col items-center gap-3 rounded-2xl border border-[#E7B75B]/35 bg-[#2B160F]/95 p-4 text-[#FFF1D6] shadow-[0_14px_36px_rgba(43,22,15,0.2)] backdrop-blur-md lg:mx-0"
          >
            <>
              <div className="flex w-full items-center justify-center gap-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFF1D6]/80 sm:text-xs">
                  Countdown to the celebration
                </span>
                <a
                  href="#countdown"
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#E7B75B]/40 bg-[#E7B75B]/10 px-2.5 py-1 text-[10px] font-semibold text-[#E7B75B] transition hover:bg-[#E7B75B]/20"
                >
                  <Calendar className="h-3 w-3" />
                  Set Date
                </a>
              </div>
              <div className="grid w-full max-w-[360px] grid-cols-4 gap-3">
                {[
                  { label: "Days", value: countdown?.days },
                  { label: "Hours", value: countdown?.hours },
                  { label: "Mins", value: countdown?.minutes },
                  { label: "Secs", value: countdown?.seconds },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="flex min-h-[64px] flex-col items-center justify-center rounded-[18px] border border-[#E7B75B]/45 bg-[#E7B75B]/[0.08] px-2 py-2 shadow-[inset_0_1px_0_rgba(255,241,214,0.08)]"
                  >
                    <span className="font-display text-2xl font-bold tabular-nums text-[#E7B75B]">
                      {countdown && !countdown.isPastOrToday && unit.value !== undefined
                        ? String(unit.value).padStart(2, "0")
                        : "--"}
                    </span>
                    <span className="text-[9px] uppercase tracking-[0.16em] text-[#FFF1D6]/70">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            </>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.36 }}
            className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start"
          >
            <motion.button
              type="button"
              onClick={handleCelebrate}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              animate={
                celebrating
                  ? {
                      boxShadow: [
                        "0 0 0 0 rgba(197,138,74,0.75)",
                        "0 0 0 22px rgba(197,138,74,0)",
                      ],
                    }
                  : undefined
              }
              transition={{ duration: 0.55 }}
              className="group relative inline-flex cursor-pointer items-center gap-3 overflow-hidden rounded-full border border-[#E7B75B]/55 bg-gradient-to-r from-[#40251B] via-[#6F3E27] to-[#40251B] px-8 py-4 text-base font-bold text-[#FFF1D6] shadow-[0_14px_34px_rgba(43,22,15,0.28)] transition hover:shadow-[0_18px_42px_rgba(43,22,15,0.38)]"
            >
              <PartyPopper className="h-5 w-5 text-[#E7B75B] transition-transform duration-300 group-hover:-rotate-12" />
              <span>Celebrate Now</span>
              <ArrowDown className="h-4 w-4 text-[#E7B75B] transition-transform duration-300 group-hover:translate-y-0.5" />
            </motion.button>

            <motion.button
              type="button"
              onClick={() => triggerChocolateRain(95)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#6F3E27]/35 bg-[#FFF8EC]/90 px-6 py-4 text-sm font-bold text-[#2B160F] shadow-sm transition hover:border-[#6F3E27] hover:bg-[#FFF8EC]"
            >
              <CloudRain className="h-4 w-4 text-[#C58A4A]" />
              Make It Rain Chocolate
            </motion.button>

            <a
              href="#cake"
              className="inline-flex items-center gap-2 rounded-full border border-[#6F3E27]/35 bg-[#FFF8EC]/90 px-6 py-4 text-sm font-semibold text-[#2B160F] shadow-sm transition hover:border-[#6F3E27] hover:bg-[#FFF8EC]"
            >
              Make a Birthday Wish
            </a>
          </motion.div>
        </div>

        {/* Hero Centerpiece: Luxury Chocolate Cake with Glowing Candles */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative mx-auto flex w-full max-w-[390px] items-center justify-center"
        >
          {/* Floating Cocoa & Gold Halo */}
          <div
            aria-hidden="true"
            className="absolute inset-4 rounded-full bg-gradient-to-tr from-[#C58A4A]/20 via-[#E7B75B]/20 to-transparent blur-2xl"
          />

          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="chocolate-glass relative w-full overflow-hidden rounded-[32px] p-4 sm:p-5"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] border border-[#E7B75B]/25 bg-[#40251B]">
              <Image
                src="/images/hero-baby-photo.png"
                alt="Sleeping baby holding a teddy bear"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 390px"
                className="object-cover"
              />
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-[#E7B75B]/20 pt-3 text-xs text-[#FFF1D6]/75">
              <span className="font-medium tracking-wide text-[#E7B75B]">
                Belgian Ganache Reserve
              </span>
              <span>Candles Lit &bull; Party Live</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
