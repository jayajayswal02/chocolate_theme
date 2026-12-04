"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, CakeSlice, HeartHandshake, Sparkles } from "lucide-react";

const STORY_CARDS = [
  {
    icon: CakeSlice,
    title: "Single-Origin Cocoa Craft",
    text: "Every dessert on tonight's table is crafted with velvety 70% dark chocolate, toasted caramel, and fresh hand-picked berries.",
  },
  {
    icon: HeartHandshake,
    title: "Gathered With Loved Ones",
    text: "A celebration created to honor cherished friendships, unforgettable milestones, and joyful moments shared together.",
  },
  {
    icon: Award,
    title: "Golden Keepsake Evening",
    text: "From the cascading fountain to candlelit wishes, chocolate fortunes, and party games, every corner holds a sweet surprise.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[radial-gradient(circle_at_top,_#FFF8EB_0%,_#FFF1D6_45%,_#F2D7AE_100%)] px-4 py-20 text-[#2B160F] sm:px-8 sm:py-24"
    >
      <div className="relative z-20 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#6F3E27]/30 bg-[#FFF8EC] px-4 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-[#6F3E27] shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#C58A4A]" />
            About Tonight&apos;s Soirée
          </span>
          <h2 className="font-display text-chocolate-gradient mt-4 text-3xl font-bold sm:text-5xl">
            A Celebration Baked in Love &amp; Cocoa
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#40251B]/85 sm:text-base">
            Step inside an evening inspired by luxury chocolate ateliers—where warm
            aromas, glowing golden candlelight, and joyful company turn a birthday into
            an unforgettable feast for the senses.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {STORY_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="chocolate-glass rounded-[28px] p-6 text-[#FFF1D6] transition-transform duration-300 hover:-translate-y-1.5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E7B75B]/40 bg-[#2B160F]/80 text-[#E7B75B]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display mt-5 text-xl font-bold text-[#FFF1D6]">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#FFF1D6]/80">
                  {card.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
