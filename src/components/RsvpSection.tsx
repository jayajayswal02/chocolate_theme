"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Heart, Users } from "lucide-react";
import { useCelebration } from "./CelebrationProvider";

const PAIRINGS = [
  "70% Dark Ganache",
  "Velvet Milk Chocolate",
  "Salted Caramel Truffle",
  "Strawberry Fondue",
];

export function RsvpSection() {
  const { triggerConfetti } = useCelebration();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [attending, setAttending] = useState<"yes" | "remote">("yes");
  const [guests, setGuests] = useState(2);
  const [pairing, setPairing] = useState(PAIRINGS[0]);
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [confirmedCount, setConfirmedCount] = useState(28);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (attending === "yes") {
      setConfirmedCount((c) => c + guests);
    }
    setSubmitted(true);
    triggerConfetti({ originX: 0.5, originY: 0.5, count: 105, spread: 1.35 });
  };

  return (
    <section
      id="rsvp"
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
            <Heart className="h-3.5 w-3.5 fill-current text-[#C58A4A]" />
            Reserve Your Seat
          </span>
          <h2 className="font-display text-chocolate-gradient mt-4 text-3xl font-bold sm:text-5xl">
            Party RSVP
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#40251B]/85 sm:text-base">
            Let us know if you&apos;re joining in person or cheering from afar—and choose
            your favorite chocolate pairing for the dessert bar!
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#6F3E27]/25 bg-[#FFF8EC]/80 px-4 py-1.5 text-xs font-semibold text-[#40251B]">
            <Users className="h-3.5 w-3.5 text-[#C58A4A]" />
            <span>{confirmedCount} Guests Confirmed</span>
          </div>
        </motion.div>

        <div className="chocolate-glass mt-10 rounded-[32px] p-6 text-[#FFF1D6] sm:p-10">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="rsvp-done"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="py-6 text-center"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#E7B75B]/50 bg-[#2B160F] text-[#E7B75B]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="font-display mt-4 text-2xl font-bold text-[#FFF1D6] sm:text-3xl">
                  Sweet! Your RSVP Is Confirmed, {name}!
                </h3>
                <p className="mx-auto mt-3 max-w-md text-sm text-[#FFF1D6]/80">
                  {attending === "yes"
                    ? `We've saved ${guests} ${guests === 1 ? "seat" : "seats"} and your ${pairing} pairing at the chocolate table.`
                    : `Thank you for celebrating with us from afar! We'll save a virtual slice of ${pairing} for you.`}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 cursor-pointer rounded-full border border-[#E7B75B]/45 bg-[#2B160F] px-6 py-2.5 text-xs font-semibold text-[#E7B75B] transition hover:bg-[#E7B75B] hover:text-[#2B160F]"
                >
                  Update RSVP Details
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="rsvp-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="grid gap-5 sm:grid-cols-2"
              >
                <div>
                  <label
                    htmlFor="rsvp-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E7B75B]"
                  >
                    Your Name *
                  </label>
                  <input
                    id="rsvp-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aria Montgomery"
                    className="w-full rounded-xl border border-[#E7B75B]/30 bg-[#2B160F]/80 px-4 py-3 text-sm text-[#FFF1D6] placeholder:text-[#FFF1D6]/40 focus:border-[#E7B75B] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="rsvp-email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E7B75B]"
                  >
                    Email Address
                  </label>
                  <input
                    id="rsvp-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#E7B75B]/30 bg-[#2B160F]/80 px-4 py-3 text-sm text-[#FFF1D6] placeholder:text-[#FFF1D6]/40 focus:border-[#E7B75B] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E7B75B]">
                    Attendance
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setAttending("yes")}
                      className={`cursor-pointer rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                        attending === "yes"
                          ? "border-[#E7B75B] bg-[#E7B75B] text-[#2B160F]"
                          : "border-[#E7B75B]/30 bg-[#2B160F]/70 text-[#FFF1D6]/80"
                      }`}
                    >
                      Joyfully Attending
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttending("remote")}
                      className={`cursor-pointer rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                        attending === "remote"
                          ? "border-[#E7B75B] bg-[#E7B75B] text-[#2B160F]"
                          : "border-[#E7B75B]/30 bg-[#2B160F]/70 text-[#FFF1D6]/80"
                      }`}
                    >
                      Joining Virtually
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rsvp-guests"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E7B75B]"
                  >
                    Number of Guests
                  </label>
                  <select
                    id="rsvp-guests"
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#E7B75B]/30 bg-[#2B160F]/90 px-4 py-3 text-sm text-[#FFF1D6] focus:border-[#E7B75B] focus:outline-none"
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E7B75B]">
                    Preferred Chocolate Pairing
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {PAIRINGS.map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setPairing(p)}
                        className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                          pairing === p
                            ? "border-[#E7B75B] bg-[#6F3E27] text-[#FFF1D6]"
                            : "border-[#E7B75B]/25 bg-[#2B160F]/70 text-[#FFF1D6]/75 hover:border-[#E7B75B]/60"
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="rsvp-note"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E7B75B]"
                  >
                    Birthday Note or Dietary Request
                  </label>
                  <textarea
                    id="rsvp-note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Share a quick note for the host..."
                    className="w-full rounded-xl border border-[#E7B75B]/30 bg-[#2B160F]/80 px-4 py-3 text-sm text-[#FFF1D6] placeholder:text-[#FFF1D6]/40 focus:border-[#E7B75B] focus:outline-none"
                  />
                </div>

                <div className="flex justify-center sm:col-span-2">
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#FFF1D6]/40 bg-gradient-to-r from-[#C58A4A] via-[#E7B75B] to-[#C58A4A] px-8 py-3.5 text-sm font-bold text-[#2B160F] shadow-lg"
                  >
                    <Heart className="h-4 w-4 fill-[#2B160F]" />
                    Confirm Birthday RSVP
                  </motion.button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
