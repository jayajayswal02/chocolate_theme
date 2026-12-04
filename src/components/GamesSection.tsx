"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Gamepad2, HelpCircle, RotateCcw, Sparkles, Trophy } from "lucide-react";
import { useCelebration } from "./CelebrationProvider";

const CARD_PAIRS = [
  { key: "truffle", emoji: "🍫", label: "Dark Truffle" },
  { key: "berry", emoji: "🍓", label: "Berry Dip" },
  { key: "cake", emoji: "🎂", label: "Ganache Cake" },
  { key: "cupcake", emoji: "🧁", label: "Cocoa Cupcake" },
  { key: "donut", emoji: "🍩", label: "Glazed Donut" },
  { key: "gift", emoji: "🎁", label: "Golden Gift" },
];

interface DeckCard {
  uid: number;
  key: string;
  emoji: string;
  label: string;
}

function createShuffledDeck(): DeckCard[] {
  const doubled = [...CARD_PAIRS, ...CARD_PAIRS].map((item, idx) => ({
    ...item,
    uid: idx,
  }));
  // Deterministic-safe Fisher-Yates on user reset / initial client state
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled;
}

const QUIZ_QUESTIONS = [
  {
    q: "Which fruit is famously dipped first into a luxury dark chocolate fountain?",
    options: ["Fresh Ruby Strawberry", "Watermelon Slice", "Kiwi Wedge", "Lemon Peel"],
    answer: 0,
  },
  {
    q: "What gives glossy birthday cake ganache its mirror-like chocolate shine?",
    options: ["Crushed Ice", "Warm Cream & Tempered Cocoa", "Sparkling Water", "Mint Leaves"],
    answer: 1,
  },
  {
    q: "Which tree produces the cacao beans behind every birthday truffle?",
    options: ["Theobroma cacao", "Cinnamomum verum", "Coffea arabica", "Vanilla planifolia"],
    answer: 0,
  },
  {
    q: "What is the sweetest rule when making a birthday candle wish?",
    options: [
      "Tell everyone immediately",
      "Keep it secret in your heart & blow out the candles",
      "Wait until next Tuesday",
      "Write it on a chalkboard",
    ],
    answer: 1,
  },
];

export function GamesSection() {
  const { triggerConfetti } = useCelebration();
  const [activeTab, setActiveTab] = useState<"memory" | "quiz">("memory");

  // Memory Game state (fixed initial layout for SSR hydration safety, shuffled on reset)
  const [deck, setDeck] = useState<DeckCard[]>(() =>
    [...CARD_PAIRS, ...CARD_PAIRS].map((item, idx) => ({
      ...item,
      uid: idx,
    }))
  );
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [matchedKeys, setMatchedKeys] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);

  // Quiz Game state
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  const handleCardClick = (index: number) => {
    if (locked) return;
    if (flippedIndices.includes(index)) return;
    if (matchedKeys.includes(deck[index].key)) return;

    const nextFlipped = [...flippedIndices, index];
    setFlippedIndices(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [first, second] = nextFlipped;
      if (deck[first].key === deck[second].key) {
        const nextMatched = [...matchedKeys, deck[first].key];
        setMatchedKeys(nextMatched);
        setFlippedIndices([]);
        if (nextMatched.length === CARD_PAIRS.length) {
          triggerConfetti({ originX: 0.5, originY: 0.5, count: 110, spread: 1.3 });
        }
      } else {
        setLocked(true);
        window.setTimeout(() => {
          setFlippedIndices([]);
          setLocked(false);
        }, 720);
      }
    }
  };

  const resetMemoryGame = () => {
    setDeck(createShuffledDeck());
    setFlippedIndices([]);
    setMatchedKeys([]);
    setMoves(0);
    setLocked(false);
  };

  const handleAnswer = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    if (idx === QUIZ_QUESTIONS[quizIndex].answer) {
      setScore((s) => s + 1);
    }
    window.setTimeout(() => {
      if (quizIndex + 1 < QUIZ_QUESTIONS.length) {
        setQuizIndex((i) => i + 1);
        setSelectedOption(null);
      } else {
        setQuizDone(true);
        triggerConfetti({ originX: 0.5, originY: 0.5, count: 95, spread: 1.2 });
      }
    }, 850);
  };

  const resetQuiz = () => {
    setQuizIndex(0);
    setSelectedOption(null);
    setScore(0);
    setQuizDone(false);
  };

  const allMatched = matchedKeys.length === CARD_PAIRS.length;

  return (
    <section
      id="games"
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
            <Gamepad2 className="h-3.5 w-3.5 text-[#C58A4A]" />
            Chocolate Party Arcade
          </span>
          <h2 className="font-display text-chocolate-gradient mt-4 text-3xl font-bold sm:text-5xl">
            Sweet Party Games
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#40251B]/85 sm:text-base">
            Challenge your memory with matching chocolate treats or test your dessert
            wisdom in the birthday trivia quiz!
          </p>
        </motion.div>

        {/* Game Switcher Tabs */}
        <div className="mt-8 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => setActiveTab("memory")}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-bold transition sm:text-sm ${
              activeTab === "memory"
                ? "border-[#E7B75B] bg-[#2B160F] text-[#E7B75B] shadow-md"
                : "border-[#6F3E27]/30 bg-[#FFF8EC] text-[#40251B] hover:border-[#6F3E27]"
            }`}
          >
            <Sparkles className="h-4 w-4" />
            Chocolate Memory Match
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("quiz")}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-bold transition sm:text-sm ${
              activeTab === "quiz"
                ? "border-[#E7B75B] bg-[#2B160F] text-[#E7B75B] shadow-md"
                : "border-[#6F3E27]/30 bg-[#FFF8EC] text-[#40251B] hover:border-[#6F3E27]"
            }`}
          >
            <HelpCircle className="h-4 w-4" />
            Cocoa Trivia Quiz
          </button>
        </div>

        <div className="chocolate-glass mt-8 rounded-[32px] p-6 text-[#FFF1D6] sm:p-10">
          {activeTab === "memory" ? (
            <div>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-4 text-xs font-semibold sm:text-sm">
                  <span className="rounded-full border border-[#E7B75B]/35 bg-[#2B160F]/80 px-3.5 py-1.5 text-[#E7B75B]">
                    Matches: {matchedKeys.length} / {CARD_PAIRS.length}
                  </span>
                  <span className="rounded-full border border-[#E7B75B]/25 bg-[#2B160F]/70 px-3.5 py-1.5 text-[#FFF1D6]">
                    Moves: {moves}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={resetMemoryGame}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E7B75B]/45 bg-[#2B160F] px-4 py-2 text-xs font-semibold text-[#E7B75B] transition hover:bg-[#E7B75B] hover:text-[#2B160F]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Shuffle &amp; Restart
                </button>
              </div>

              {allMatched ? (
                <div className="py-10 text-center">
                  <Trophy className="mx-auto h-12 w-12 text-[#E7B75B]" />
                  <h3 className="font-display mt-3 text-2xl font-bold text-[#FFF1D6] sm:text-3xl">
                    Sweet Victory in {moves} Moves!
                  </h3>
                  <p className="mt-2 text-sm text-[#FFF1D6]/80">
                    You paired every chocolate delicacy on the board.
                  </p>
                  <button
                    type="button"
                    onClick={resetMemoryGame}
                    className="mt-6 cursor-pointer rounded-full bg-gradient-to-r from-[#C58A4A] via-[#E7B75B] to-[#C58A4A] px-6 py-3 text-xs font-bold text-[#2B160F]"
                  >
                    Play Another Round
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4">
                  {deck.map((card, idx) => {
                    const isOpen =
                      flippedIndices.includes(idx) ||
                      matchedKeys.includes(card.key);
                    const isMatched = matchedKeys.includes(card.key);
                    return (
                      <button
                        key={card.uid}
                        type="button"
                        onClick={() => handleCardClick(idx)}
                        aria-label={isOpen ? card.label : "Hidden chocolate card"}
                        className={`flex aspect-square cursor-pointer flex-col items-center justify-center rounded-2xl border transition-all duration-300 ${
                          isMatched
                            ? "border-[#E7B75B] bg-gradient-to-br from-[#6F3E27] to-[#40251B] shadow-[0_0_20px_rgba(231,183,91,0.3)]"
                            : isOpen
                            ? "border-[#FFF1D6]/50 bg-[#FFF1D6] text-[#2B160F]"
                            : "border-[#E7B75B]/30 bg-gradient-to-br from-[#40251B] to-[#2B160F] hover:border-[#E7B75B]"
                        }`}
                      >
                        {isOpen ? (
                          <>
                            <span className="text-3xl sm:text-4xl">{card.emoji}</span>
                            <span
                              className={`mt-1 text-[10px] font-bold sm:text-xs ${
                                isMatched ? "text-[#FFF1D6]" : "text-[#2B160F]"
                              }`}
                            >
                              {card.label}
                            </span>
                          </>
                        ) : (
                          <Sparkles className="h-6 w-6 text-[#E7B75B]/70" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <div className="mx-auto max-w-2xl">
              {quizDone ? (
                <div className="py-8 text-center">
                  <Trophy className="mx-auto h-12 w-12 text-[#E7B75B]" />
                  <h3 className="font-display mt-3 text-2xl font-bold text-[#FFF1D6] sm:text-3xl">
                    You Scored {score} / {QUIZ_QUESTIONS.length}!
                  </h3>
                  <p className="mt-2 text-sm text-[#FFF1D6]/80">
                    True Atelier Chocolat connoisseur!
                  </p>
                  <button
                    type="button"
                    onClick={resetQuiz}
                    className="mt-6 cursor-pointer rounded-full bg-gradient-to-r from-[#C58A4A] via-[#E7B75B] to-[#C58A4A] px-6 py-3 text-xs font-bold text-[#2B160F]"
                  >
                    Retake Trivia
                  </button>
                </div>
              ) : (
                <div>
                  <div className="mb-4 flex items-center justify-between text-xs font-semibold text-[#E7B75B]">
                    <span>
                      Question {quizIndex + 1} of {QUIZ_QUESTIONS.length}
                    </span>
                    <span>Score: {score}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#FFF1D6] sm:text-2xl">
                    {QUIZ_QUESTIONS[quizIndex].q}
                  </h3>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {QUIZ_QUESTIONS[quizIndex].options.map((opt, idx) => {
                      const isCorrect = idx === QUIZ_QUESTIONS[quizIndex].answer;
                      const isChosen = selectedOption === idx;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleAnswer(idx)}
                          disabled={selectedOption !== null}
                          className={`cursor-pointer rounded-2xl border p-4 text-left text-sm font-semibold transition ${
                            selectedOption !== null
                              ? isCorrect
                                ? "border-[#E7B75B] bg-[#6F3E27] text-[#FFF1D6]"
                                : isChosen
                                ? "border-rose-400 bg-rose-950/70 text-[#FFF1D6]"
                                : "border-[#E7B75B]/20 bg-[#2B160F]/60 text-[#FFF1D6]/60"
                              : "border-[#E7B75B]/30 bg-[#2B160F]/80 text-[#FFF1D6] hover:border-[#E7B75B]"
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
