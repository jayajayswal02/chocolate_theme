"use client";

import { useEffect, useState } from "react";

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPastOrToday: boolean;
}

function computeCountdown(targetDate: string, nowMs: number): CountdownParts {
  const targetMs = new Date(targetDate).getTime();
  if (Number.isNaN(targetMs)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPastOrToday: true };
  }

  const diff = targetMs - nowMs;
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPastOrToday: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPastOrToday: false,
  };
}

export function useBirthdayCountdown(targetDate: string | null) {
  const [nowMs, setNowMs] = useState<number | null>(null);

  useEffect(() => {
    const initialId = window.setTimeout(() => setNowMs(Date.now()), 0);
    const intervalId = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => {
      window.clearTimeout(initialId);
      window.clearInterval(intervalId);
    };
  }, []);

  const countdown =
    targetDate && nowMs !== null ? computeCountdown(targetDate, nowMs) : null;

  return { nowMs, countdown };
}
