"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import { CELEBRATION_TIMELINE } from "@/data/birthdayData";

export function TimelineSection() {
  return (
    <section
      id="timeline"
      className="relative overflow-hidden bg-[radial-gradient(circle_at_top,_#FFF8EB_0%,_#FFF1D6_45%,_#F2D7AE_100%)] px-4 py-20 text-[#2B160F] sm:px-8 sm:py-24"
    >
      <div className="relative z-20 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#6F3E27]/30 bg-[#FFF8EC] px-4 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-[#6F3E27] shadow-sm">
            <Clock className="h-3.5 w-3.5 text-[#C58A4A]" />
            Celebration Schedule
          </span>
          <h2 className="font-display text-chocolate-gradient mt-4 text-3xl font-bold sm:text-5xl">
            Evening Party Timeline
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#40251B]/85 sm:text-base">
            Follow every sweet milestone of the night—click any chapter below to jump
            straight to its attraction.
          </p>
        </motion.div>

        <div className="relative mt-12 space-y-5 before:absolute before:left-5 before:top-4 before:h-[calc(100%-32px)] before:w-0.5 before:bg-gradient-to-b before:from-[#C58A4A] before:via-[#6F3E27] before:to-[#C58A4A] sm:before:left-8">
          {CELEBRATION_TIMELINE.map((event, idx) => (
            <motion.div
              key={event.time}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="relative pl-14 sm:pl-20"
            >
              {/* Timeline marker dot */}
              <span className="absolute left-3 top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#FFF1D6] bg-[#6F3E27] shadow-md sm:left-6">
                <span className="h-2 w-2 rounded-full bg-[#E7B75B]" />
              </span>

              <div className="chocolate-glass flex flex-col justify-between gap-4 rounded-[24px] p-5 text-[#FFF1D6] sm:flex-row sm:items-center sm:p-6">
                <div>
                  <span className="inline-block rounded-full border border-[#E7B75B]/40 bg-[#2B160F]/80 px-3 py-0.5 text-xs font-bold tracking-wider text-[#E7B75B]">
                    {event.time}
                  </span>
                  <h3 className="font-display mt-2 text-lg font-bold text-[#FFF1D6] sm:text-xl">
                    {event.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#FFF1D6]/80 sm:text-sm">
                    {event.description}
                  </p>
                </div>

                <Link
                  href={event.targetHref}
                  className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#E7B75B]/45 bg-[#2B160F]/80 px-4 py-2 text-xs font-semibold text-[#E7B75B] transition hover:bg-[#E7B75B] hover:text-[#2B160F] sm:self-center"
                >
                  <span>{event.targetLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
