"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { CHOCOLATE_TREATS, TreatItem } from "@/data/birthdayData";

function TreatArtwork({ id }: { id: TreatItem["id"] }) {
  switch (id) {
    case "cupcakes":
      return (
        <svg viewBox="0 0 180 150" className="h-36 w-auto drop-shadow-xl">
          <path d="M52 92 L62 134 H118 L128 92 Z" fill="#C58A4A" />
          <path d="M62 92 L68 134 M80 92 L82 134 M100 92 L98 134 M118 92 L112 134" stroke="#8C5422" strokeWidth="2" />
          <path d="M46 92 C46 72 134 72 134 92 C134 100 46 100 46 92 Z" fill="#4B2516" />
          <path d="M56 76 C56 54 124 54 124 76 Z" fill="#6F3E27" />
          <path d="M68 58 C70 36 108 32 104 54 C102 64 72 64 68 58 Z" fill="#3A1B0F" />
          <circle cx="92" cy="34" r="7" fill="#D92638" />
          <circle cx="76" cy="70" r="2.5" fill="#E7B75B" />
          <circle cx="106" cy="68" r="2.5" fill="#FFF1D6" />
        </svg>
      );
    case "strawberries":
      return (
        <svg viewBox="0 0 180 150" className="h-36 w-auto drop-shadow-xl">
          <g transform="translate(65, 82) rotate(-10)">
            <path d="M-24 -22 C-34 -8 -24 26 0 38 C24 26 34 -8 24 -22 C12 -30 -12 -30 -24 -22 Z" fill="#C81E32" />
            <path d="M-25 -2 Q-10 10 0 -2 Q12 11 25 -2 C20 18 8 34 0 38 C-8 34 -20 18 -25 -2 Z" fill="#2B160F" />
            <path d="M-14 12 Q0 22 15 12" stroke="#E7B75B" strokeWidth="2.5" fill="none" />
            <path d="M-14 -26 L0 -38 L14 -26 L0 -19 Z" fill="#4D7C3F" />
          </g>
          <g transform="translate(115, 88) rotate(12)">
            <path d="M-20 -18 C-28 -6 -20 22 0 32 C20 22 28 -6 20 -18 C10 -25 -10 -25 -20 -18 Z" fill="#D92638" />
            <path d="M-21 0 Q-8 10 0 0 Q10 11 21 0 C16 15 6 29 0 32 C-6 29 -16 15 -21 0 Z" fill="#3E1E12" />
            <path d="M-10 12 Q0 20 12 12" stroke="#FFF1D6" strokeWidth="2" fill="none" />
            <path d="M-11 -22 L0 -32 L11 -22 L0 -16 Z" fill="#5A8F49" />
          </g>
        </svg>
      );
    case "brownies":
      return (
        <svg viewBox="0 0 180 150" className="h-36 w-auto drop-shadow-xl">
          <polygon points="36,92 90,64 146,90 92,118" fill="#5B2F1D" />
          <polygon points="36,92 92,118 92,136 36,110" fill="#2B160F" />
          <polygon points="92,118 146,90 146,108 92,136" fill="#3E1E12" />
          <polygon points="48,66 94,42 136,64 90,88" fill="#6F3E27" />
          <polygon points="48,66 90,88 90,104 48,82" fill="#33190F" />
          <polygon points="90,88 136,64 136,80 90,104" fill="#4A2516" />
          <path d="M62 64 Q90 54 118 68" stroke="#E7B75B" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <path d="M68 74 Q94 64 114 76" stroke="#C58A4A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );
    case "donuts":
      return (
        <svg viewBox="0 0 180 150" className="h-36 w-auto drop-shadow-xl">
          <circle cx="90" cy="78" r="46" fill="#C58A4A" />
          <path d="M44 76 C44 46 136 46 136 76 C132 90 120 82 112 90 C102 98 92 84 80 92 C68 98 52 88 44 76 Z" fill="#2B160F" />
          <circle cx="90" cy="78" r="16" fill="#2B160F" stroke="#40251B" strokeWidth="3" />
          <path d="M62 56 Q88 44 116 58" stroke="#FFF1D6" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" fill="none" />
          <rect x="64" y="64" width="9" height="3" rx="1.5" transform="rotate(24 64 64)" fill="#E7B75B" />
          <rect x="104" y="60" width="9" height="3" rx="1.5" transform="rotate(-22 104 60)" fill="#FFF1D6" />
          <rect x="86" y="48" width="9" height="3" rx="1.5" transform="rotate(10 86 48)" fill="#E7B75B" />
        </svg>
      );
    case "truffles":
      return (
        <svg viewBox="0 0 180 150" className="h-36 w-auto drop-shadow-xl">
          <circle cx="62" cy="94" r="24" fill="#3B1D12" />
          <circle cx="118" cy="94" r="24" fill="#2B160F" />
          <circle cx="90" cy="64" r="28" fill="#5A2F1C" />
          <path d="M70 54 Q90 44 110 56" stroke="#E7B75B" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          <path d="M46 86 Q62 78 78 88" stroke="#C58A4A" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <path d="M104 88 Q118 78 134 88" stroke="#E7B75B" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <polygon points="88,46 96,43 93,51" fill="#FFF1D6" />
        </svg>
      );
    case "milkshakes":
    default:
      return (
        <svg viewBox="0 0 180 150" className="h-36 w-auto drop-shadow-xl">
          <line x1="108" y1="22" x2="96" y2="70" stroke="#E7B75B" strokeWidth="5" strokeLinecap="round" />
          <path d="M62 56 H118 L108 128 H72 Z" fill="#4A2516" stroke="#FFF1D6" strokeOpacity="0.4" strokeWidth="2" />
          <path d="M65 62 Q78 78 90 66 Q102 78 115 62" fill="#2B160F" />
          <ellipse cx="90" cy="54" rx="28" ry="12" fill="#FFF1D6" />
          <path d="M72 48 C72 32 108 32 108 48 Z" fill="#FFF7EA" />
          <circle cx="90" cy="30" r="6" fill="#D92638" />
          <rect x="78" y="128" width="24" height="8" rx="3" fill="#C58A4A" />
        </svg>
      );
  }
}

export function ChocolateTreatsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [likedIds, setLikedIds] = useState<string[]>([]);

  const toggleLike = (id: string) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="treats"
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
            <Sparkles className="h-3.5 w-3.5 text-[#C58A4A]" />
            Artisan Dessert Bar
          </span>
          <h2 className="font-display text-chocolate-gradient mt-4 text-3xl font-bold sm:text-5xl">
            Welcome to Chocolate Heaven
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#40251B]/85 sm:text-base">
            Six handcrafted patisserie indulgences curated exclusively for tonight&apos;s
            birthday dessert table.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CHOCOLATE_TREATS.map((treat, idx) => {
            const isLiked = likedIds.includes(treat.id);
            return (
              <motion.div
                key={treat.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                whileHover={prefersReducedMotion ? undefined : { y: -8 }}
                className="chocolate-glass group relative flex flex-col justify-between overflow-hidden rounded-[28px] p-6 text-[#FFF1D6] transition-shadow duration-300 hover:border-[#E7B75B]/65 hover:shadow-[0_24px_55px_rgba(43,22,15,0.3)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[#E7B75B]/30 bg-[#2B160F]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#E7B75B]">
                      {treat.badge}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleLike(treat.id)}
                      aria-label={`Favorite ${treat.name}`}
                      className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition ${
                        isLiked
                          ? "border-[#E7B75B] bg-[#E7B75B] text-[#2B160F]"
                          : "border-[#E7B75B]/25 bg-[#2B160F]/70 text-[#FFF1D6]/75 hover:border-[#E7B75B] hover:text-[#E7B75B]"
                      }`}
                    >
                      <Heart className={`h-4 w-4 ${isLiked ? "fill-current" : ""}`} />
                    </button>
                  </div>

                  {/* Subtle Floating Illustration */}
                  <motion.div
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { y: [0, -7, 0] }
                    }
                    transition={{
                      duration: 4.5 + idx * 0.35,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="my-4 flex items-center justify-center"
                  >
                    <TreatArtwork id={treat.id} />
                  </motion.div>

                  <h3 className="font-display text-xl font-bold text-[#FFF1D6] transition-colors group-hover:text-[#E7B75B]">
                    {treat.name}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#C58A4A]">
                    {treat.subtitle}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#FFF1D6]/80">
                    {treat.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#E7B75B]/15 pt-3.5 text-xs">
                  <span className="text-[#FFF1D6]/65">{treat.note}</span>
                  <span className="font-semibold text-[#E7B75B]">
                    {isLiked ? "Saved to Favorites" : "Tap heart to adore"}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
