"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { MotionConfig, useReducedMotion } from "framer-motion";
import { CONFIGURED_BIRTHDAY_DATE } from "@/data/birthdayData";

interface ConfettiOptions {
  originX?: number; // 0 to 1 normalized viewport x
  originY?: number; // 0 to 1 normalized viewport y
  count?: number;
  spread?: number;
}

interface CelebrationContextValue {
  triggerConfetti: (options?: ConfettiOptions) => void;
  triggerChocolateRain: (count?: number) => void;
  celebrationCount: number;
  birthdayDate: string | null;
  setBirthdayDate: (date: string | null) => void;
}

const CelebrationContext = createContext<CelebrationContextValue>({
  triggerConfetti: () => {},
  triggerChocolateRain: () => {},
  celebrationCount: 0,
  birthdayDate: CONFIGURED_BIRTHDAY_DATE,
  setBirthdayDate: () => {},
});

export function useCelebration() {
  return useContext(CelebrationContext);
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
  tilt: number;
  tiltSpeed: number;
  shape: "rect" | "circle" | "heart" | "ribbon" | "bar" | "drop";
  alpha: number;
  decay: number;
}

const PALETTE = [
  "#E7B75B", // Golden
  "#FFF1D6", // Cream
  "#C58A4A", // Caramel
  "#6F3E27", // Milk Chocolate
  "#F5D08A", // Light Gold
  "#D94C5A", // Ruby Strawberry accent
];

function drawHeart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number
) {
  ctx.beginPath();
  const s = size * 0.6;
  ctx.moveTo(x, y + s * 0.35);
  ctx.bezierCurveTo(x, y, x - s, y, x - s, y + s * 0.45);
  ctx.bezierCurveTo(x - s, y + s * 0.9, x, y + s * 1.15, x, y + s * 1.35);
  ctx.bezierCurveTo(x, y + s * 1.15, x + s, y + s * 0.9, x + s, y + s * 0.45);
  ctx.bezierCurveTo(x + s, y, x, y, x, y + s * 0.35);
  ctx.fill();
}

export function CelebrationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [celebrationCount, setCelebrationCount] = useState(0);
  const [birthdayDate, setBirthdayDate] = useState<string | null>(
    CONFIGURED_BIRTHDAY_DATE
  );
  const rainTimerRef = useRef<number | null>(null);

  const startLoop = useCallback(() => {
    if (rafRef.current !== null) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const tick = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;

      ctx.clearRect(0, 0, width, height);

      const list = particlesRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.vx *= 0.985;
        p.vy = p.vy * 0.988 + 0.24; // gravity
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;
        p.tilt += p.tiltSpeed;
        p.alpha -= p.decay;

        if (p.alpha <= 0.02 || p.y > height + 40) {
          list.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.scale(1, Math.cos(p.tilt) * 0.75 + 0.25);
        ctx.fillStyle = p.color;

        if (p.shape === "rect") {
          ctx.fillRect(-p.size / 2, -p.size * 0.35, p.size, p.size * 0.7);
        } else if (p.shape === "bar") {
          ctx.roundRect(-p.size * 0.48, -p.size * 0.7, p.size * 0.96, p.size * 1.4, p.size * 0.12);
          ctx.fill();
          ctx.fillStyle = "#C58A4A";
          ctx.globalAlpha *= 0.7;
          ctx.fillRect(-p.size * 0.25, -p.size * 0.45, p.size * 0.5, p.size * 0.26);
          ctx.fillRect(-p.size * 0.25, p.size * 0.08, p.size * 0.5, p.size * 0.26);
        } else if (p.shape === "drop") {
          ctx.beginPath();
          ctx.moveTo(0, -p.size * 0.75);
          ctx.bezierCurveTo(p.size * 0.55, -p.size * 0.15, p.size * 0.42, p.size * 0.65, 0, p.size * 0.75);
          ctx.bezierCurveTo(-p.size * 0.42, p.size * 0.65, -p.size * 0.55, -p.size * 0.15, 0, -p.size * 0.75);
          ctx.fill();
        } else if (p.shape === "ribbon") {
          ctx.fillRect(-p.size * 0.8, -p.size * 0.22, p.size * 1.6, p.size * 0.44);
        } else if (p.shape === "circle") {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
          ctx.fill();
        } else {
          drawHeart(ctx, 0, -p.size * 0.45, p.size * 0.95);
        }

        ctx.restore();
      }

      if (list.length > 0) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    const resize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const triggerConfetti = useCallback(
    (options?: ConfettiOptions) => {
      setCelebrationCount((c) => c + 1);
      if (prefersReducedMotion) return;

      const width = window.innerWidth;
      const height = window.innerHeight;
      const originX = (options?.originX ?? 0.5) * width;
      const originY = (options?.originY ?? 0.45) * height;
      const count = options?.count ?? 110;
      const spread = options?.spread ?? 1.25;
      const shapes: Particle["shape"][] = ["rect", "ribbon", "circle", "heart"];

      for (let i = 0; i < count; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * spread;
        const speed = 5.5 + Math.random() * 11;
        particlesRef.current.push({
          x: originX + (Math.random() - 0.5) * 40,
          y: originY + (Math.random() - 0.5) * 20,
          vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 3,
          vy: Math.sin(angle) * speed - Math.random() * 3,
          size: 7 + Math.random() * 8,
          color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.22,
          tilt: Math.random() * Math.PI,
          tiltSpeed: 0.06 + Math.random() * 0.1,
          shape: shapes[Math.floor(Math.random() * shapes.length)],
          alpha: 1,
          decay: 0.006 + Math.random() * 0.005,
        });
      }

      startLoop();
    },
    [prefersReducedMotion, startLoop]
  );

  const triggerChocolateRain = useCallback(
    (count = 85) => {
      if (prefersReducedMotion) {
        triggerConfetti({ count: 24, spread: 1.4 });
        return;
      }

      setCelebrationCount((c) => c + 1);
      const width = window.innerWidth;
      for (let i = 0; i < count; i++) {
        particlesRef.current.push({
          x: (i / count) * width + (Math.random() - 0.5) * 80,
          y: -30 - Math.random() * window.innerHeight * 0.35,
          vx: (Math.random() - 0.5) * 2.4,
          vy: 3.5 + Math.random() * 5,
          size: 10 + Math.random() * 13,
          color: i % 3 === 0 ? "#7A4228" : i % 3 === 1 ? "#40251B" : "#C58A4A",
          rotation: Math.random() * Math.PI,
          rotationSpeed: (Math.random() - 0.5) * 0.2,
          tilt: Math.random() * Math.PI,
          tiltSpeed: 0.08,
          shape: i % 5 === 0 ? "drop" : i % 4 === 0 ? "circle" : "bar",
          alpha: 1,
          decay: 0.0028 + Math.random() * 0.0018,
        });
      }

      triggerConfetti({ originX: 0.5, originY: 0.18, count: 70, spread: 1.7 });
      if (rainTimerRef.current !== null) window.clearTimeout(rainTimerRef.current);
      rainTimerRef.current = window.setTimeout(() => {
        rainTimerRef.current = null;
      }, 2200);
      startLoop();
    },
    [prefersReducedMotion, startLoop, triggerConfetti]
  );

  return (
    <MotionConfig reducedMotion="user">
      <CelebrationContext.Provider
        value={{
          triggerConfetti,
          triggerChocolateRain,
          celebrationCount,
          birthdayDate,
          setBirthdayDate,
        }}
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[70] h-full w-full"
        />
        {children}
      </CelebrationContext.Provider>
    </MotionConfig>
  );
}
