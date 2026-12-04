"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Calendar, Clock, PartyPopper, RotateCcw, Sparkles } from "lucide-react";
import { useBirthdayCountdown } from "@/hooks/useBirthdayCountdown";
import { useCelebration } from "./CelebrationProvider";

export function CelebrationCountdown() {
  const prefersReducedMotion = useReducedMotion();
  const { triggerConfetti, birthdayDate: configuredDate, setBirthdayDate } =
    useCelebration();
  const [dateInput, setDateInput] = useState("");
  const [showPicker, setShowPicker] = useState(false);
  const { nowMs, countdown } = useBirthdayCountdown(configuredDate);

  const currentClock =
    nowMs !== null
      ? new Date(nowMs).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      : "--:--:--";

  const handleSaveDate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dateInput) return;
    setBirthdayDate(dateInput);
    setShowPicker(false);
    triggerConfetti({ originX: 0.5, originY: 0.5, count: 55, spread: 1.1 });
  };

  const handleReset = () => {
    setBirthdayDate(null);
    setDateInput("");
    setShowPicker(false);
  };

  return (
    <section
      id="countdown"
      aria-label="Birthday celebration status and clock"
      className="relative overflow-hidden bg-[radial-gradient(circle_at_center,_#FFF8EB_0%,_#FFF1D6_50%,_#F2D7AE_100%)] px-4 py-14 text-[#FFF1D6] sm:px-8"
    >
      {/* Floating Party Balloons */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          { left: "6%", color: "#E7B75B", delay: 0 },
          { left: "14%", color: "#C58A4A", delay: 0.8 },
          { right: "12%", color: "#6F3E27", delay: 0.4 },
          { right: "5%", color: "#FFF1D6", delay: 1.2 },
        ].map((balloon, idx) => (
          <motion.div
            key={idx}
            style={{ left: balloon.left, right: balloon.right, top: "18%" }}
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [0, -18, 0], rotate: [-3, 3, -3] }
            }
            transition={{
              duration: 5.2,
              delay: balloon.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute hidden flex-col items-center md:flex"
          >
            <div
              style={{
                background: `radial-gradient(circle at 32% 28%, #FFF1D6 0%, ${balloon.color} 55%, #2B160F 100%)`,
              }}
              className="h-14 w-11 rounded-full opacity-80 shadow-lg"
            />
            <div className="h-10 w-[1.5px] bg-[#E7B75B]/45" />
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="chocolate-glass relative z-20 mx-auto max-w-5xl rounded-[28px] p-6 sm:p-8"
      >
        <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
          {/* Status Indicator */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E7B75B]/40 bg-[#40251B]/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#E7B75B]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#E7B75B]" />
              {countdown && !countdown.isPastOrToday
                ? "Birthday Countdown Active"
                : "Birthday Celebration Live"}
            </div>
            <h3 className="font-display mt-3 text-2xl font-bold text-[#FFF1D6] sm:text-3xl">
              {countdown && !countdown.isPastOrToday
                ? "Counting Down to the Sweetest Day"
                : "Every Moment Is Worth Celebrating"}
            </h3>
            <p className="mt-1.5 text-xs text-[#FFF1D6]/75 sm:text-sm">
              {configuredDate
                ? `Configured celebration date: ${new Date(configuredDate).toLocaleString()}`
                : "Party mode is active! Optionally set a specific birthday date for a live countdown."}
            </p>
          </div>

          {/* Digital Clock OR Accurate Configured Countdown */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {countdown && !countdown.isPastOrToday ? (
              <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
                {[
                  { label: "Days", value: countdown.days },
                  { label: "Hours", value: countdown.hours },
                  { label: "Mins", value: countdown.minutes },
                  { label: "Secs", value: countdown.seconds },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="flex min-w-[66px] flex-col items-center rounded-2xl border border-[#E7B75B]/30 bg-[#1D0D08]/85 px-3 py-2.5 shadow-inner sm:min-w-[78px]"
                  >
                    <span className="font-display text-xl font-bold tabular-nums text-[#E7B75B] sm:text-2xl">
                      {String(unit.value).padStart(2, "0")}
                    </span>
                    <span className="text-[10px] uppercase tracking-widest text-[#FFF1D6]/70">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-4 rounded-2xl border border-[#E7B75B]/30 bg-[#1D0D08]/85 px-5 py-3 shadow-inner">
                <Clock className="h-5 w-5 text-[#E7B75B]" />
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-[#E7B75B]/80">
                    Celebration Time
                  </span>
                  <span className="font-display text-xl font-bold tabular-nums text-[#FFF1D6] sm:text-2xl">
                    {currentClock}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E7B75B]/20 px-2.5 py-1 text-xs font-semibold text-[#E7B75B]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Party On
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Controls Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E7B75B]/15 pt-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowPicker((p) => !p)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E7B75B]/35 bg-[#40251B]/70 px-4 py-2 text-xs font-semibold text-[#FFF1D6] transition hover:border-[#E7B75B]"
            >
              <Calendar className="h-3.5 w-3.5 text-[#E7B75B]" />
              {configuredDate ? "Change Birthday Date" : "Set Birthday Date"}
            </button>

            {configuredDate && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#FFF1D6]/20 bg-transparent px-3.5 py-2 text-xs font-medium text-[#FFF1D6]/75 transition hover:border-[#FFF1D6]/45 hover:text-[#FFF1D6]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Back to Party Clock
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              triggerConfetti({
                originX: (rect.left + rect.width / 2) / window.innerWidth,
                originY: (rect.top + rect.height / 2) / window.innerHeight,
                count: 75,
                spread: 1.2,
              });
            }}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#C58A4A] to-[#E7B75B] px-4 py-2 text-xs font-bold text-[#2B160F] shadow-md transition hover:brightness-105"
          >
            <PartyPopper className="h-3.5 w-3.5" />
            Pop Party Confetti
          </button>
        </div>

        {showPicker && (
          <form
            onSubmit={handleSaveDate}
            className="mt-4 flex flex-col gap-3 rounded-2xl border border-[#E7B75B]/25 bg-[#1D0D08]/80 p-4 sm:flex-row sm:items-center"
          >
            <label
              htmlFor="birthday-date-input"
              className="text-xs font-medium text-[#FFF1D6]/85"
            >
              Select birthday date &amp; time:
            </label>
            <input
              id="birthday-date-input"
              type="datetime-local"
              value={dateInput}
              onChange={(e) => setDateInput(e.target.value)}
              className="rounded-xl border border-[#E7B75B]/35 bg-[#2B160F] px-3 py-2 text-sm text-[#FFF1D6] focus:border-[#E7B75B] focus:outline-none"
              required
            />
            <button
              type="submit"
              className="cursor-pointer rounded-xl bg-[#E7B75B] px-4 py-2 text-xs font-bold text-[#2B160F] transition hover:bg-[#f2c873]"
            >
              Start Countdown
            </button>
          </form>
        )}
      </motion.div>
    </section>
  );
}
