"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Heart, MessageSquareHeart, Send } from "lucide-react";
import { INITIAL_WISHES, InitialWish } from "@/data/birthdayData";
import { useCelebration } from "./CelebrationProvider";

const STICKERS = ["🍫", "🍓", "🎂", "✨", "🎁", "🥂"];

export function WishWallSection() {
  const { triggerConfetti } = useCelebration();
  const [wishes, setWishes] = useState<InitialWish[]>(INITIAL_WISHES);
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [author, setAuthor] = useState("");
  const [message, setMessage] = useState("");
  const [badge, setBadge] = useState("🍫");

  const handleAddWish = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!author.trim() || !message.trim()) return;

    const newWish: InitialWish = {
      id: `wish-${Date.now()}`,
      author: author.trim(),
      badge,
      message: message.trim(),
      hearts: 1,
    };

    setWishes((prev) => [newWish, ...prev]);
    setAuthor("");
    setMessage("");
    triggerConfetti({ originX: 0.5, originY: 0.48, count: 75, spread: 1.15 });
  };

  const toggleHeart = (id: string) => {
    const alreadyLiked = likedIds.includes(id);
    setLikedIds((prev) =>
      alreadyLiked ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setWishes((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, hearts: w.hearts + (alreadyLiked ? -1 : 1) } : w
      )
    );
  };

  return (
    <section
      id="wishes"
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
            <MessageSquareHeart className="h-3.5 w-3.5 text-[#C58A4A]" />
            Guestbook of Love
          </span>
          <h2 className="font-display text-chocolate-gradient mt-4 text-3xl font-bold sm:text-5xl">
            Birthday Wish Wall
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#40251B]/85 sm:text-base">
            Pin a heartfelt birthday note onto our chocolate-and-gold wall and celebrate
            every kind word with a heart reaction.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Compose a Wish Form */}
          <form
            onSubmit={handleAddWish}
            className="chocolate-glass h-fit rounded-[28px] p-6 text-[#FFF1D6] sm:p-8"
          >
            <h3 className="font-display text-xl font-bold text-[#FFF1D6]">
              Leave a Birthday Wish
            </h3>
            <p className="mt-1 text-xs text-[#FFF1D6]/75">
              Your note appears instantly on the celebration wall.
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="wish-author"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E7B75B]"
                >
                  Your Name
                </label>
                <input
                  id="wish-author"
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="e.g. Noah Williams"
                  className="w-full rounded-xl border border-[#E7B75B]/30 bg-[#2B160F]/85 px-4 py-2.5 text-sm text-[#FFF1D6] placeholder:text-[#FFF1D6]/40 focus:border-[#E7B75B] focus:outline-none"
                />
              </div>

              <div>
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E7B75B]">
                  Choose a Treat Badge
                </span>
                <div className="flex flex-wrap gap-2">
                  {STICKERS.map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setBadge(st)}
                      className={`cursor-pointer rounded-xl border px-3 py-1.5 text-lg transition ${
                        badge === st
                          ? "border-[#E7B75B] bg-[#6F3E27]"
                          : "border-[#E7B75B]/25 bg-[#2B160F]/70 hover:border-[#E7B75B]/60"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="wish-message"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E7B75B]"
                >
                  Your Message
                </label>
                <textarea
                  id="wish-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write a warm birthday wish..."
                  className="w-full rounded-xl border border-[#E7B75B]/30 bg-[#2B160F]/85 px-4 py-2.5 text-sm text-[#FFF1D6] placeholder:text-[#FFF1D6]/40 focus:border-[#E7B75B] focus:outline-none"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C58A4A] via-[#E7B75B] to-[#C58A4A] px-6 py-3 text-sm font-bold text-[#2B160F] shadow-lg"
              >
                <Send className="h-4 w-4" />
                Post to Wish Wall
              </motion.button>
            </div>
          </form>

          {/* Wishes Grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            {wishes.map((wish) => {
              const liked = likedIds.includes(wish.id);
              return (
                <motion.article
                  key={wish.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="chocolate-glass flex flex-col justify-between rounded-[24px] p-5 text-[#FFF1D6]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E7B75B]/40 bg-[#2B160F] text-lg">
                          {wish.badge}
                        </span>
                        <h4 className="font-display text-base font-bold text-[#FFF1D6]">
                          {wish.author}
                        </h4>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#FFF1D6]/85">
                      &ldquo;{wish.message}&rdquo;
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-end border-t border-[#E7B75B]/15 pt-3">
                    <button
                      type="button"
                      onClick={() => toggleHeart(wish.id)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition ${
                        liked
                          ? "border-[#E7B75B] bg-[#E7B75B] text-[#2B160F]"
                          : "border-[#E7B75B]/30 bg-[#2B160F]/75 text-[#E7B75B] hover:border-[#E7B75B]"
                      }`}
                    >
                      <Heart className={`h-3.5 w-3.5 ${liked ? "fill-current" : ""}`} />
                      <span>{wish.hearts}</span>
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
