"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Clock, Copy, Mail, MapPin, Radio, Send } from "lucide-react";
import { useCelebration } from "./CelebrationProvider";

const VENUE_ADDRESS = "Atelier Chocolat Grand Salon, 24 Cocoa Boulevard, Sweet District";

export function ContactSection() {
  const { triggerConfetti } = useCelebration();
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderMessage, setSenderMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(VENUE_ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSendNote = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!senderName.trim() || !senderMessage.trim()) return;
    setSent(true);
    setSenderName("");
    setSenderMessage("");
    triggerConfetti({ originX: 0.5, originY: 0.55, count: 60, spread: 1.0 });
  };

  return (
    <section
      id="contact"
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
            <MapPin className="h-3.5 w-3.5 text-[#C58A4A]" />
            Venue &amp; Host Desk
          </span>
          <h2 className="font-display text-chocolate-gradient mt-4 text-3xl font-bold sm:text-5xl">
            Celebration Details &amp; Contact
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#40251B]/85 sm:text-base">
            Join us in person at the Grand Salon, tune into the live celebration stream,
            or send a quick note to the hosts.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Venue Details Card */}
          <div className="chocolate-glass flex flex-col justify-between rounded-[28px] p-6 text-[#FFF1D6] sm:p-8">
            <div className="space-y-5">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E7B75B]/40 bg-[#2B160F] text-[#E7B75B]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#FFF1D6]">
                    Venue Location
                  </h3>
                  <p className="mt-1 text-sm text-[#FFF1D6]/80">{VENUE_ADDRESS}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E7B75B]/40 bg-[#2B160F] text-[#E7B75B]">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#FFF1D6]">
                    Evening Celebration Hours
                  </h3>
                  <p className="mt-1 text-sm text-[#FFF1D6]/80">
                    Doors open at 6:00 PM &bull; Chocolate Fountain &amp; Cake Toast
                    through 10:00 PM
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E7B75B]/40 bg-[#2B160F] text-[#E7B75B]">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#FFF1D6]">
                    Dress Code &amp; Concierge
                  </h3>
                  <p className="mt-1 text-sm text-[#FFF1D6]/80">
                    Cocoa, Cream &amp; Golden Elegance &bull; celebrate@atelierchocolat.party
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-[#E7B75B]/20 pt-5">
              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E7B75B]/45 bg-[#2B160F] px-4 py-2.5 text-xs font-semibold text-[#E7B75B] transition hover:bg-[#E7B75B] hover:text-[#2B160F]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Address Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Venue Address
                  </>
                )}
              </button>

              <Link
                href="/livestream"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C58A4A] via-[#E7B75B] to-[#C58A4A] px-5 py-2.5 text-xs font-bold text-[#2B160F] shadow-md transition hover:brightness-105"
              >
                <Radio className="h-3.5 w-3.5" />
                Open Live Stream
              </Link>
            </div>
          </div>

          {/* Send Host a Note Form */}
          <form
            onSubmit={handleSendNote}
            className="chocolate-glass rounded-[28px] p-6 text-[#FFF1D6] sm:p-8"
          >
            <h3 className="font-display text-xl font-bold text-[#FFF1D6]">
              Message the Party Hosts
            </h3>
            <p className="mt-1 text-xs text-[#FFF1D6]/75">
              Need directions, song requests, or allergy accommodations? Drop us a note.
            </p>

            {sent ? (
              <div className="mt-6 rounded-2xl border border-[#E7B75B]/45 bg-[#2B160F]/85 p-6 text-center">
                <p className="font-display text-lg font-bold text-[#E7B75B]">
                  Message Delivered!
                </p>
                <p className="mt-1.5 text-xs text-[#FFF1D6]/80">
                  Thank you—our celebration hosts received your note.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-4 cursor-pointer rounded-full border border-[#E7B75B]/40 px-4 py-2 text-xs font-semibold text-[#FFF1D6]"
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E7B75B]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-[#E7B75B]/30 bg-[#2B160F]/85 px-4 py-2.5 text-sm text-[#FFF1D6] placeholder:text-[#FFF1D6]/40 focus:border-[#E7B75B] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-msg"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E7B75B]"
                  >
                    Your Note
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    required
                    value={senderMessage}
                    onChange={(e) => setSenderMessage(e.target.value)}
                    placeholder="Ask a question or request a birthday song..."
                    className="w-full rounded-xl border border-[#E7B75B]/30 bg-[#2B160F]/85 px-4 py-2.5 text-sm text-[#FFF1D6] placeholder:text-[#FFF1D6]/40 focus:border-[#E7B75B] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C58A4A] via-[#E7B75B] to-[#C58A4A] px-6 py-3 text-sm font-bold text-[#2B160F] shadow-lg transition hover:brightness-105"
                >
                  <Send className="h-4 w-4" />
                  Send Note to Hosts
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
