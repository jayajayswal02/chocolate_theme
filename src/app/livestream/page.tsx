"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Camera,
  Heart,
  Pause,
  Play,
  Radio,
  Sparkles,
  Users,
} from "lucide-react";
import { AmbientBackdrop } from "@/components/AmbientBackdrop";
import {
  CelebrationProvider,
  useCelebration,
} from "@/components/CelebrationProvider";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

const CAMERAS = [
  {
    id: "fountain",
    label: "Chocolate Fountain Cam",
    subtitle: "Live 3-tier molten chocolate cascade & dessert dipping bar",
  },
  {
    id: "cake",
    label: "Birthday Cake Cam",
    subtitle: "Candlelight centerpiece & three-tier ganache salon",
  },
  {
    id: "lounge",
    label: "Golden Party Lounge",
    subtitle: "Guests toasting, party games & birthday wishes",
  },
];

function LiveStreamContent() {
  const { triggerConfetti } = useCelebration();
  const [selectedCam, setSelectedCam] = useState(CAMERAS[0]);
  const [isPlaying, setIsPlaying] = useState(true);
  const [cheers, setCheers] = useState(142);

  const handleCheer = (e: React.MouseEvent<HTMLButtonElement>) => {
    setCheers((c) => c + 1);
    const rect = e.currentTarget.getBoundingClientRect();
    triggerConfetti({
      originX: (rect.left + rect.width / 2) / window.innerWidth,
      originY: (rect.top + rect.height / 2) / window.innerHeight,
      count: 55,
      spread: 1.1,
    });
  };

  return (
    <div className="relative min-h-screen bg-[#FFF1D6] text-[#2B160F]">
      <AmbientBackdrop />
      <Navbar />

      <main className="relative z-20 px-4 pb-24 pt-28 sm:px-8 sm:pt-32">
        <div className="mx-auto max-w-5xl">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/#home"
              className="inline-flex items-center gap-2 rounded-full border border-[#6F3E27]/35 bg-[#FFF8EC] px-4 py-2 text-xs font-semibold text-[#2B160F] shadow-sm transition hover:border-[#6F3E27]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Celebration
            </Link>

            <span className="inline-flex items-center gap-2 rounded-full border border-[#6F3E27]/30 bg-[#FFF8EC] px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#6F3E27]">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-rose-600" />
              Live Broadcast Ready
            </span>
          </div>

          <div className="text-center">
            <h1 className="font-display text-chocolate-gradient text-3xl font-bold sm:text-5xl">
              Birthday Celebration Live Stream
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-[#40251B]/85 sm:text-base">
              Celebrating from afar? Switch between live party stage cameras and send
              golden confetti cheers straight to the celebration hall.
            </p>
          </div>

          {/* Chocolate Glass Stream Stage */}
          <div className="chocolate-glass mt-10 overflow-hidden rounded-[32px] p-5 text-[#FFF1D6] sm:p-8">
            <div className="relative aspect-video overflow-hidden rounded-[24px] border border-[#E7B75B]/35 bg-[radial-gradient(circle_at_center,_#5E331F_0%,_#381C11_55%,_#221009_100%)] p-6">
              {/* Top overlay indicators */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#2B160F]/85 px-3.5 py-1.5 text-xs font-semibold text-[#E7B75B]">
                  <Radio className="h-3.5 w-3.5 text-rose-400" />
                  <span>{isPlaying ? "LIVE" : "PAUSED"} &bull; {selectedCam.label}</span>
                </div>

                <div className="inline-flex items-center gap-3 rounded-full bg-[#2B160F]/85 px-3.5 py-1.5 text-xs font-semibold text-[#FFF1D6]">
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 text-[#E7B75B]" /> 38 Watching
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#E7B75B]">
                    <Heart className="h-3.5 w-3.5 fill-current" /> {cheers}
                  </span>
                </div>
              </div>

              {/* Center Live Stage Visual */}
              <div className="flex h-[calc(100%-70px)] flex-col items-center justify-center text-center">
                <motion.div
                  animate={isPlaying ? { scale: [1, 1.05, 1] } : undefined}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="flex h-20 w-20 items-center justify-center rounded-full border border-[#E7B75B]/50 bg-[#2B160F]/80 text-[#E7B75B] shadow-2xl"
                >
                  <Sparkles className="h-9 w-9" />
                </motion.div>
                <h2 className="font-display mt-4 text-xl font-bold text-[#FFF1D6] sm:text-3xl">
                  {selectedCam.label}
                </h2>
                <p className="mt-2 max-w-md text-xs text-[#FFF1D6]/80 sm:text-sm">
                  {selectedCam.subtitle}
                </p>
              </div>
            </div>

            {/* Stream Controls + Camera Switcher */}
            <div className="mt-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
              <div className="flex flex-wrap justify-center gap-2">
                {CAMERAS.map((cam) => (
                  <button
                    key={cam.id}
                    type="button"
                    onClick={() => setSelectedCam(cam)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition ${
                      selectedCam.id === cam.id
                        ? "border-[#E7B75B] bg-[#E7B75B] text-[#2B160F]"
                        : "border-[#E7B75B]/30 bg-[#2B160F]/80 text-[#FFF1D6] hover:border-[#E7B75B]"
                    }`}
                  >
                    <Camera className="h-3.5 w-3.5" />
                    {cam.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E7B75B]/45 bg-[#2B160F] px-4 py-2.5 text-xs font-semibold text-[#FFF1D6] transition hover:border-[#E7B75B]"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5 text-[#E7B75B]" />
                      Pause Feed
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 text-[#E7B75B]" />
                      Resume Feed
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleCheer}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-r from-[#C58A4A] via-[#E7B75B] to-[#C58A4A] px-5 py-2.5 text-xs font-bold text-[#2B160F] shadow-md transition hover:brightness-105"
                >
                  <Heart className="h-3.5 w-3.5 fill-[#2B160F]" />
                  Send Cheer ({cheers})
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function LiveStreamPage() {
  return (
    <CelebrationProvider>
      <LiveStreamContent />
    </CelebrationProvider>
  );
}
