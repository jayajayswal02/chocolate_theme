"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useCelebration } from "./CelebrationProvider";

type ChocolateKind =
  | "bar"
  | "truffle"
  | "white-chocolate"
  | "strawberry"
  | "donut"
  | "heart"
  | "wafer";

const FLOATING_CHOCOLATES: {
  kind: ChocolateKind;
  top: string;
  left?: string;
  right?: string;
  size: number;
  rotate: number;
  duration: number;
  delay: number;
}[] = [
  { kind: "bar", top: "11%", left: "6%", size: 32, rotate: -18, duration: 8.5, delay: 0 },
  { kind: "strawberry", top: "28%", right: "5%", size: 34, rotate: 14, duration: 9.5, delay: 1.1 },
  { kind: "truffle", top: "46%", left: "3%", size: 25, rotate: 12, duration: 7.5, delay: 0.6 },
  { kind: "donut", top: "61%", right: "4%", size: 34, rotate: -10, duration: 9, delay: 1.8 },
  { kind: "white-chocolate", top: "78%", left: "7%", size: 27, rotate: 24, duration: 8, delay: 0.3 },
  { kind: "heart", top: "88%", right: "9%", size: 25, rotate: -12, duration: 7.2, delay: 1.4 },
  { kind: "wafer", top: "36%", right: "12%", size: 29, rotate: 20, duration: 8.8, delay: 2 },
];

const BALLOONS = [
  { id: "cocoa", side: "left", top: "19%", color: "#6F3E27", size: 70, label: "Birthday" },
  { id: "gold", side: "right", top: "15%", color: "#D6A542", size: 76, label: "HBD" },
  { id: "pink", side: "right", top: "42%", color: "#D98791", size: 62, label: "" },
  { id: "cream", side: "left", top: "57%", color: "#FFF1D6", size: 64, label: "" },
  { id: "ruby", side: "right", top: "75%", color: "#B9444D", size: 68, label: "♥" },
] as const;

const SPARKLES = [
  { top: "14%", left: "18%", delay: 0 },
  { top: "29%", right: "16%", delay: 0.8 },
  { top: "43%", left: "88%", delay: 1.4 },
  { top: "59%", left: "11%", delay: 0.5 },
  { top: "73%", right: "14%", delay: 1.1 },
  { top: "89%", left: "82%", delay: 1.7 },
];

const HEARTS = [
  { top: "20%", left: "9%", delay: 0.3 },
  { top: "54%", right: "9%", delay: 1.5 },
  { top: "79%", left: "14%", delay: 0.9 },
];

function ChocolateDecoration({ kind }: { kind: ChocolateKind }) {
  if (kind === "bar") {
    return (
      <span className="relative block h-full w-full rounded-[6px] border border-[#E7B75B]/40 bg-gradient-to-br from-[#935A37] via-[#542B1A] to-[#281109] p-[4px] shadow-[inset_2px_2px_5px_rgba(255,241,214,0.22),0_8px_18px_rgba(43,22,15,0.35)]">
        <span className="grid h-full grid-cols-2 gap-[2px]">
          {[0, 1, 2, 3].map((piece) => (
            <span key={piece} className="rounded-[2px] border border-[#C58A4A]/40 bg-gradient-to-br from-[#794629] to-[#3A1D13]" />
          ))}
        </span>
      </span>
    );
  }

  if (kind === "strawberry") {
    return (
      <svg viewBox="0 0 48 52" className="h-full w-full drop-shadow-[0_6px_8px_rgba(43,22,15,0.4)]">
        <path d="M24 13 13 7l4 10-10-2 7 9-7 3 10 2c1 10 4 16 7 18 4-2 7-8 8-18l10-2-7-4 7-8-11 2 3-10-10 6Z" fill="#477544" />
        <path d="M14 17c-8 4-7 14 0 23 3 5 7 8 10 10 4-2 8-5 11-10 7-9 8-19 0-23-6-3-15-3-21 0Z" fill="url(#berryChoco)" stroke="#E7B75B" strokeOpacity=".35" />
        <defs>
          <linearGradient id="berryChoco" x1="13" y1="14" x2="35" y2="49">
            <stop stopColor="#9A5A36" />
            <stop offset=".48" stopColor="#552817" />
            <stop offset="1" stopColor="#2B160F" />
          </linearGradient>
        </defs>
        <path d="M18 25c3-4 9-5 13-2" fill="none" stroke="#FFF1D6" strokeOpacity=".55" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === "donut") {
    return (
      <svg viewBox="0 0 48 48" className="h-full w-full drop-shadow-[0_6px_8px_rgba(43,22,15,0.4)]">
        <circle cx="24" cy="24" r="20" fill="#8C542F" />
        <path d="M5 22c1-10 12-17 22-15 9 2 15 8 16 16-4-4-6-2-9 0-4 2-6-2-10-1-4 1-5 4-9 2-4-2-6 0-10 3Z" fill="#452016" />
        <circle cx="24" cy="24" r="7" fill="#FFF1D6" />
        <path d="M13 16c3-4 8-6 12-6" fill="none" stroke="#FFF1D6" strokeOpacity=".45" strokeWidth="2" strokeLinecap="round" />
        <circle cx="32" cy="16" r="1.5" fill="#E7B75B" />
        <circle cx="15" cy="28" r="1.4" fill="#E7B75B" />
      </svg>
    );
  }

  if (kind === "heart") {
    return (
      <svg viewBox="0 0 48 48" className="h-full w-full drop-shadow-[0_6px_8px_rgba(43,22,15,0.4)]">
        <path d="M24 42 7 26C-3 15 12 2 23 14 34 2 50 15 41 26Z" fill="url(#heartChoco)" stroke="#E7B75B" strokeOpacity=".5" />
        <path d="M12 17c2-3 5-4 8-3" fill="none" stroke="#FFF1D6" strokeOpacity=".55" strokeWidth="2.5" strokeLinecap="round" />
        <defs>
          <linearGradient id="heartChoco" x1="12" y1="10" x2="36" y2="38">
            <stop stopColor="#96603B" />
            <stop offset=".45" stopColor="#542A1A" />
            <stop offset="1" stopColor="#2B160F" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  if (kind === "wafer") {
    return (
      <span className="block h-full w-full rotate-[-12deg] rounded-[5px] border border-[#E7B75B]/35 bg-gradient-to-br from-[#C58A4A] via-[#80502D] to-[#4A2818] p-[4px] shadow-[inset_2px_2px_5px_rgba(255,241,214,0.25),0_8px_18px_rgba(43,22,15,0.35)]">
        <span className="block h-full w-full rounded-[2px] border border-dashed border-[#F2D7AE]/50" />
      </span>
    );
  }

  return (
    <span
      className={`block h-full w-full border border-[#FFF1D6]/20 bg-gradient-to-br shadow-[inset_3px_3px_6px_rgba(255,241,214,0.28),0_8px_18px_rgba(43,22,15,0.35)] ${
        kind === "truffle"
          ? "rounded-full from-[#A16A43] via-[#522B1C] to-[#241109]"
          : "rounded-[7px] from-[#FFF8EB] via-[#F2D7AE] to-[#C58A4A]"
      }`}
    >
      <span className="ml-[22%] mt-[18%] block h-[18%] w-[34%] rounded-full bg-white/35 blur-[1px]" />
    </span>
  );
}

function BalloonArtwork({
  id,
  color,
  label,
}: {
  id: string;
  color: string;
  label: string;
}) {
  const gradientId = `balloon-gradient-${id}`;
  const isHeart = id === "ruby";

  return (
    <svg viewBox="0 0 100 160" className="h-full w-full overflow-visible drop-shadow-[0_10px_12px_rgba(43,22,15,0.18)]">
      <defs>
        <radialGradient id={gradientId} cx="30%" cy="24%" r="80%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity=".95" />
          <stop offset="12%" stopColor={color} />
          <stop offset="72%" stopColor={color} />
          <stop offset="100%" stopColor="#2B160F" stopOpacity=".42" />
        </radialGradient>
      </defs>
      {isHeart ? (
        <path d="M50 104 15 70C-4 51 9 20 31 22c9 0 15 5 19 13 4-8 10-13 19-13 22-1 35 29 16 48Z" fill={`url(#${gradientId})`} stroke="#FFF1D6" strokeOpacity=".4" strokeWidth="2" />
      ) : (
        <ellipse cx="50" cy="58" rx="35" ry="45" fill={`url(#${gradientId})`} stroke="#FFF1D6" strokeOpacity=".35" strokeWidth="2" />
      )}
      <ellipse cx="35" cy="34" rx="7" ry="15" transform="rotate(28 35 34)" fill="#FFF" opacity=".58" />
      {label && (
        <text x="50" y={isHeart ? "62" : "66"} textAnchor="middle" fill={id === "gold" || id === "cream" ? "#40251B" : "#FFF1D6"} fontSize={label === "Birthday" ? "8" : "10"} fontWeight="700" letterSpacing=".4">
          {label}
        </text>
      )}
      <path d={isHeart ? "M50 104 46 111 50 116 54 111Z" : "M50 102 46 109 54 109Z"} fill={color} />
      <path d="M50 111 C44 124 56 135 49 151" fill="none" stroke="#6F3E27" strokeOpacity=".72" strokeWidth="1.4" />
    </svg>
  );
}

export function AmbientBackdrop() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      {/* Subtle warm caramel & golden radiance */}
      <div aria-hidden="true" className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-[#E7B75B]/20 blur-[120px]" />
      <div aria-hidden="true" className="absolute top-1/2 -right-28 h-[420px] w-[420px] rounded-full bg-[#C58A4A]/18 blur-[140px]" />
      <div aria-hidden="true" className="absolute bottom-12 -left-24 h-80 w-80 rounded-full bg-[#E7B75B]/16 blur-[110px]" />

      {/* Twinkling golden sparkles */}
      {SPARKLES.map((sp, idx) => (
        <motion.svg
          key={`sparkle-${idx}`}
          viewBox="0 0 24 24"
          style={{ top: sp.top, left: sp.left, right: sp.right }}
          animate={
            prefersReducedMotion
              ? undefined
              : { scale: [0.7, 1.2, 0.7], opacity: [0.25, 0.85, 0.25] }
          }
          transition={{ duration: 3.4, delay: sp.delay, repeat: Infinity, ease: "easeInOut" }}
          className="absolute h-4 w-4 text-[#C58A4A]"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2L13.9 9.1L21 11L13.9 12.9L12 20L10.1 12.9L3 11L10.1 9.1L12 2Z" />
        </motion.svg>
      ))}

      {/* Subtle floating caramel hearts */}
      {HEARTS.map((ht, idx) => (
        <motion.svg
          key={`heart-${idx}`}
          viewBox="0 0 24 24"
          style={{ top: ht.top, left: ht.left, right: ht.right }}
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, -14, 0], opacity: [0.2, 0.55, 0.2] }
          }
          transition={{ duration: 5.4, delay: ht.delay, repeat: Infinity, ease: "easeInOut" }}
          className="absolute hidden h-4 w-4 text-[#9C5D2D] md:block"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 21s-7-4.6-9.4-8.8C.7 8.9 2.6 5 6.4 5c2.1 0 3.7 1.1 4.6 2.5C11.9 6.1 13.5 5 15.6 5c3.8 0 5.7 3.9 3.8 7.2C19 16.4 12 21 12 21z" />
        </motion.svg>
      ))}
    </div>
  );
}

export function FloatingChocolates() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[30] overflow-hidden">
      {FLOATING_CHOCOLATES.map((item, idx) => (
        <motion.div
          key={`choco-${idx}`}
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
            width: item.size,
            height: item.size,
          }}
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  y: [18, -18, 18],
                  x: [0, idx % 2 ? -9 : 9, 0],
                  rotate: [item.rotate, item.rotate + 12, item.rotate],
                }
          }
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="group pointer-events-auto absolute cursor-pointer transition-[filter] hover:brightness-125"
        >
          <span className="block h-full w-full transition-transform duration-300 group-hover:scale-125 group-hover:drop-shadow-[0_0_10px_rgba(231,183,91,0.65)]">
            <ChocolateDecoration kind={item.kind} />
          </span>
        </motion.div>
      ))}
    </div>
  );
}

export function BirthdayBalloons() {
  const prefersReducedMotion = useReducedMotion();
  const { triggerConfetti, celebrationCount } = useCelebration();
  const [poppedBalloons, setPoppedBalloons] = useState<string[]>([]);

  const popBalloon = (id: string, event: React.MouseEvent<HTMLButtonElement>) => {
    if (poppedBalloons.includes(id)) return;
    const rect = event.currentTarget.getBoundingClientRect();
    setPoppedBalloons((current) => [...current, id]);
    triggerConfetti({
      originX: (rect.left + rect.width / 2) / window.innerWidth,
      originY: (rect.top + rect.height / 2) / window.innerHeight,
      count: 28,
      spread: 0.9,
    });
    window.setTimeout(() => {
      setPoppedBalloons((current) => current.filter((balloonId) => balloonId !== id));
    }, 2600);
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-[35] overflow-hidden">
      {BALLOONS.map((balloon, idx) => {
        const popped = poppedBalloons.includes(balloon.id);
        const offset = balloon.side === "left" ? "left-[1%] sm:left-[2%]" : "right-[1%] sm:right-[2%]";
        return (
          <motion.button
            key={balloon.id}
            type="button"
            aria-label={`Pop ${balloon.label || `${balloon.id} colored`} birthday balloon`}
            onClick={(event) => popBalloon(balloon.id, event)}
            initial={false}
            animate={
              popped
                ? { scale: 0, opacity: 0, rotate: 35 }
                : prefersReducedMotion
                  ? { scale: 1, opacity: 0.9 }
                  : {
                      y: celebrationCount > 0 ? [0, -20, 0] : [10, -16, 10],
                      x: [0, idx % 2 ? 8 : -8, 0],
                      rotate: [idx % 2 ? -4 : 4, idx % 2 ? 4 : -4, idx % 2 ? -4 : 4],
                      scale: 1,
                      opacity: 0.9,
                    }
            }
            transition={{
              duration: celebrationCount > 0 ? 1.2 : 5 + idx * 0.4,
              delay: idx * 0.18,
              repeat: popped || prefersReducedMotion ? 0 : Infinity,
              ease: "easeInOut",
            }}
            style={{
              top: balloon.top,
              width: "clamp(38px, 5vw, 76px)",
              height: "clamp(58px, 7.5vw, 114px)",
            }}
            className={`pointer-events-auto absolute ${offset} cursor-pointer rounded-full outline-none transition-[filter] hover:brightness-110 focus-visible:ring-2 focus-visible:ring-[#E7B75B]`}
          >
            <BalloonArtwork id={balloon.id} color={balloon.color} label={balloon.label} />
          </motion.button>
        );
      })}
    </div>
  );
}
