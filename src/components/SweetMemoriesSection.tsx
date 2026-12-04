"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { SWEET_MEMORIES } from "@/data/birthdayData";

export function SweetMemoriesSection() {
  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[radial-gradient(circle_at_top,_#FFF8EB_0%,_#FFF1D6_45%,_#F2D7AE_100%)] px-4 py-20 text-[#2B160F] sm:px-8 sm:py-28"
    >
      <span id="memories" className="sr-only" />
      {/* Subtle warm caramel-gold radiance */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-12 top-20 h-48 w-48 rounded-full bg-[#E7B75B]/25 blur-3xl" />
        <div className="absolute bottom-16 right-12 h-56 w-56 rounded-full bg-[#C58A4A]/22 blur-3xl" />
      </div>

      <div className="relative z-20 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#6F3E27]/30 bg-[#FFF8EC] px-4 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-[#6F3E27] shadow-sm">
            <Heart className="h-3.5 w-3.5 fill-current text-[#C58A4A]" />
            Golden Keepsakes
          </span>
          <h2 className="font-display text-chocolate-gradient mt-4 text-3xl font-bold sm:text-5xl">
            Sweet Memories Gallery
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#40251B]/85 sm:text-base">
            Framed in warm cocoa and gold — cherished moments, laughter, and celebrations
            ready to hold your favorite photographs anytime.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SWEET_MEMORIES.map((memory, idx) => (
            <motion.article
              key={memory.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="group relative overflow-hidden rounded-[26px] border-2 border-[#6F3E27]/75 bg-gradient-to-b from-[#40251B] to-[#2B160F] p-3 text-[#FFF1D6] shadow-[0_22px_45px_rgba(43,22,15,0.28)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C58A4A] hover:shadow-[0_28px_55px_rgba(43,22,15,0.38)]"
            >
              {/* Image Frame with Hover Zoom */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] border border-[#E7B75B]/30 bg-[#2B160F]">
                <Image
                  src={memory.imageSrc}
                  alt={memory.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2B160F]/70 via-transparent to-transparent" />

                {/* Floating badge & heart */}
                <div className="absolute left-3 top-3 rounded-full border border-[#E7B75B]/45 bg-[#2B160F]/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#E7B75B] backdrop-blur-md">
                  {memory.dateLabel}
                </div>
                <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#E7B75B]/35 bg-[#2B160F]/80 text-[#E7B75B] opacity-90 transition-transform duration-300 group-hover:scale-110">
                  <Heart className="h-3.5 w-3.5 fill-current" />
                </div>
              </div>

              {/* Caption */}
              <div className="px-2 pb-2 pt-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-[#FFF1D6] transition-colors group-hover:text-[#E7B75B]">
                    {memory.title}
                  </h3>
                  <Sparkles className="h-4 w-4 shrink-0 text-[#E7B75B]/75" />
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#FFF1D6]/80 sm:text-sm">
                  {memory.caption}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
