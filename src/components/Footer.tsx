"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Sparkles } from "lucide-react";
import { NAV_ITEMS } from "@/data/birthdayData";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#E7B75B]/25 bg-gradient-to-b from-[#2B160F] to-[#21100A] px-4 py-12 text-center sm:px-8">
      {/* Subtle Golden Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-32 w-96 -translate-x-1/2 rounded-full bg-[#E7B75B]/12 blur-[80px]"
      />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center gap-5">
        {/* Decorative Chocolate Illustration */}
        <svg
          viewBox="0 0 180 48"
          className="h-10 w-auto opacity-90"
          aria-hidden="true"
        >
          <rect x="26" y="10" width="26" height="26" rx="5" fill="#6F3E27" stroke="#E7B75B" strokeOpacity="0.45" />
          <rect x="31" y="15" width="16" height="16" rx="2.5" fill="#40251B" />
          <circle cx="90" cy="23" r="13" fill="#4B2516" stroke="#E7B75B" strokeOpacity="0.5" />
          <path d="M81 20 Q90 14 99 21" stroke="#E7B75B" strokeWidth="2" fill="none" />
          <rect x="128" y="10" width="26" height="26" rx="5" fill="#6F3E27" stroke="#E7B75B" strokeOpacity="0.45" />
          <rect x="133" y="15" width="16" height="16" rx="2.5" fill="#40251B" />
        </svg>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="text-xs font-medium text-[#FFF1D6]/75 transition hover:text-[#E7B75B]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <p className="font-display text-lg font-semibold tracking-wide text-[#FFF1D6] sm:text-xl">
          Made with Love, Chocolate &amp; Happiness ❤️
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-[#FFF1D6]/65">
          <span className="inline-flex items-center gap-1.5 text-[#E7B75B]">
            <Sparkles className="h-3.5 w-3.5" />
            Atelier Chocolat Birthday Celebration
          </span>
          <Link
            href="/#home"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E7B75B]/30 bg-[#2B160F] px-3.5 py-1.5 font-medium text-[#FFF1D6] transition hover:border-[#E7B75B] hover:text-[#E7B75B]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Back to Top
          </Link>
        </div>
      </div>
    </footer>
  );
}
