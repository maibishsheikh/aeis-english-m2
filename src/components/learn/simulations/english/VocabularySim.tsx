'use client';

import { useState, useCallback, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  SimActions,
  SimComplete,
  SimFeedback,
  SimProgress,
  SimPrompt,
  type SimProps,
} from "./SimShared";

type PictureChallenge = {
  kind: "picture";
  picture: "lantern" | "compass" | "backpack";
  instruction: string;
  options: string[];
  correctAnswer: string;
  hint: string;
  successMessage: string;
};

type RelationChallenge = {
  kind: "relation";
  relationType: "Synonym (similar meaning)" | "Antonym (opposite meaning)";
  targetWord: string;
  instruction: string;
  options: string[];
  correctAnswer: string;
  hint: string;
  successMessage: string;
};

type SortChallenge = {
  kind: "sort";
  instruction: string;
  groups: [string, string];
  words: { word: string; group: string }[];
  hint: string;
  successMessage: string;
};

type VocabChallenge = PictureChallenge | RelationChallenge | SortChallenge;

function PictureCard({ kind }: { kind: PictureChallenge["picture"] }) {
  const art: Record<PictureChallenge["picture"], ReactNode> = {
    lantern: (
      <svg viewBox="0 0 180 120" className="mx-auto h-32 w-48 rounded-2xl bg-amber-50" aria-hidden>
        <line x1="90" y1="10" x2="90" y2="26" stroke="#78350f" strokeWidth="3" />
        <rect x="74" y="24" width="32" height="8" rx="3" fill="#b45309" />
        <ellipse cx="90" cy="60" rx="30" ry="30" fill="#fbbf24" stroke="#d97706" strokeWidth="2.5" />
        <line x1="90" y1="30" x2="90" y2="90" stroke="#f59e0b" strokeWidth="2" />
        <ellipse cx="90" cy="60" rx="15" ry="30" fill="none" stroke="#f59e0b" strokeWidth="2" />
        <rect x="76" y="88" width="28" height="7" rx="3" fill="#b45309" />
        <line x1="90" y1="95" x2="90" y2="112" stroke="#ef4444" strokeWidth="3" />
      </svg>
    ),
    compass: (
      <svg viewBox="0 0 180 120" className="mx-auto h-32 w-48 rounded-2xl bg-sky-50" aria-hidden>
        <circle cx="90" cy="60" r="38" fill="#fff" stroke="#0284c7" strokeWidth="5" />
        <text x="90" y="34" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0369a1">N</text>
        <text x="90" y="94" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#64748b">S</text>
        <polygon points="90,38 97,60 90,60" fill="#ef4444" />
        <polygon points="90,82 83,60 90,60" fill="#334155" />
        <circle cx="90" cy="60" r="4" fill="#0f172a" />
      </svg>
    ),
    backpack: (
      <svg viewBox="0 0 180 120" className="mx-auto h-32 w-48 rounded-2xl bg-pink-50" aria-hidden>
        <path d="M68 34c0-12 44-12 44 0" fill="none" stroke="#be185d" strokeWidth="5" strokeLinecap="round" />
        <rect x="54" y="34" width="72" height="66" rx="18" fill="#db2777" />
        <rect x="64" y="64" width="52" height="28" rx="8" fill="#f472b6" />
        <line x1="72" y1="54" x2="108" y2="54" stroke="#fdf2f8" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  };
  return art[kind];
}

const challenges: VocabChallenge[] = [
  {
    kind: "picture",
    picture: "lantern",
    instruction: "Look at the picture. Which word matches it?",
    options: ["Lantern", "Umbrella", "Pillow", "Whistle"],
    correctAnswer: "Lantern",
    hint: "It glows warmly and hangs from a handle.",
    successMessage: "Yes! That is a glowing lantern.",
  },
  {
    kind: "relation",
    relationType: "Synonym (similar meaning)",
    targetWord: "brave",
    instruction: "Which word means almost the SAME as 'brave'?",
    options: ["Sleepy", "Courageous", "Tiny", "Noisy"],
    correctAnswer: "Courageous",
    hint: "Someone who faces a challenge without giving up is...",
    successMessage: "'Brave' and 'courageous' are synonyms — both mean bold and unafraid!",
  },
  {
    kind: "relation",
    relationType: "Antonym (opposite meaning)",
    targetWord: "smooth",
    instruction: "Which word is the OPPOSITE of 'smooth'?",
    options: ["Soft", "Shiny", "Rough", "Clean"],
    correctAnswer: "Rough",
    hint: "Think of tree bark or sandpaper compared to glass.",
    successMessage: "'Rough' is the antonym (opposite) of 'smooth'!",
  },
  {
    kind: "sort",
    instruction: "Sort each word into the right basket: tap a word, then tap its group.",
    groups: ["Fruits", "Stationery"],
    words: [
      { word: "Papaya", group: "Fruits" },
      { word: "Ruler", group: "Stationery" },
      { word: "Mango", group: "Fruits" },
      { word: "Eraser", group: "Stationery" },
    ],
    hint: "Things you eat from trees go in Fruits; school tools go in Stationery.",
    successMessage: "Awesome sorting! Papaya and mango are fruits; ruler and eraser are stationery.",
  },
];

export default function VocabularySim({ onComplete, color }: SimProps) {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState("");
  const [activeWord, setActiveWord] = useState<string | null>(null);
  const [assignments, setAssignments] = useState<Record<string, string>>({});
  const [answered, setAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [completed, setCompleted] = useState(false);

  const c = challenges[idx];

  const reset = useCallback(() => {
    setSelected("");
    setActiveWord(null);
    setAssignments({});
    setAnswered(false);
    setShowHint(false);
  }, []);

  const isCorrect =
    c.kind === "sort"
      ? c.words.every((w) => assignments[w.word] === w.group)
      : selected === c.correctAnswer;

  const canCheck =
    c.kind === "sort"
      ? c.words.every((w) => Boolean(assignments[w.word]))
      : Boolean(selected);

  const check = useCallback(() => {
    if (canCheck) setAnswered(true);
  }, [canCheck]);

  const next = useCallback(() => {
    if (idx < challenges.length - 1) {
      setIdx((i) => i + 1);
      reset();
    } else {
      setCompleted(true);
      onComplete();
    }
  }, [idx, reset, onComplete]);

  if (completed) {
    return (
      <SimComplete
        title="Word builder star!"
        message="You matched pictures, synonyms, antonyms and word groups. Time for the quiz!"
      />
    );
  }

  const assignToGroup = (group: string) => {
    if (answered || !activeWord) return;
    setAssignments((prev) => ({ ...prev, [activeWord]: group }));
    setActiveWord(null);
  };

  return (
    <div>
      <SimProgress total={challenges.length} current={idx} color={color} />
      <SimPrompt index={idx} total={challenges.length} instruction={c.instruction} color={color} />

      {c.kind === "picture" && (
        <div className="mb-5 rounded-2xl border-2 border-dashed border-line p-5 text-center">
          <PictureCard kind={c.picture} />
        </div>
      )}

      {c.kind === "relation" && (
        <div className="mb-5 rounded-2xl border-2 border-dashed border-line p-6 text-center">
          <span className="inline-block rounded-full px-3 py-1 text-xs font-bold" style={{ backgroundColor: `${color}15`, color }}>
            {c.relationType}
          </span>
          <p className="mt-3 text-3xl font-extrabold tracking-tight text-ink">{c.targetWord}</p>
        </div>
      )}

      {c.kind !== "sort" ? (
        <div className="mb-5 grid grid-cols-2 gap-3">
          {c.options.map((opt) => {
            const picked = selected === opt;
            const showRight = answered && opt === c.correctAnswer;
            const showWrong = answered && picked && !isCorrect;
            return (
              <motion.button
                key={opt}
                type="button"
                whileTap={!answered ? { scale: 0.97 } : {}}
                onClick={() => {
                  if (!answered) setSelected(opt);
                }}
                disabled={answered}
                className="learn-btn border-2 text-base"
                style={{
                  borderColor: showRight ? "#10b981" : showWrong ? "#e11d48" : picked ? color : "#e7e3f3",
                  backgroundColor: showRight ? "#ecfdf5" : showWrong ? "#fff1f2" : picked ? `${color}0f` : "#fff",
                  color: showRight ? "#047857" : showWrong ? "#be123c" : picked ? color : "#1b1238",
                }}
              >
                {showRight ? "✓ " : showWrong ? "✗ " : ""}
                {opt}
              </motion.button>
            );
          })}
        </div>
      ) : (
        <div className="mb-5 space-y-4">
          {/* Unassigned / clickable word bank */}
          <div className="flex flex-wrap justify-center gap-2.5 rounded-2xl border-2 border-dashed border-line p-4">
            {c.words.map(({ word }) => {
              const chosen = activeWord === word;
              const placed = assignments[word];
              return (
                <button
                  key={word}
                  type="button"
                  disabled={answered}
                  onClick={() => setActiveWord(chosen ? null : word)}
                  className="rounded-xl border-2 px-4 py-2 text-sm font-bold transition-all"
                  style={{
                    borderColor: chosen ? color : placed ? "#cbd5e1" : "#e7e3f3",
                    backgroundColor: chosen ? color : placed ? "#f8fafc" : "#fff",
                    color: chosen ? "#fff" : placed ? "#64748b" : "#1b1238",
                  }}
                >
                  {word} {placed ? `→ ${placed}` : ""}
                </button>
              );
            })}
          </div>

          {/* Two baskets */}
          <div className="grid gap-3 sm:grid-cols-2">
            {c.groups.map((group) => {
              const items = c.words.filter((w) => assignments[w.word] === group);
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => assignToGroup(group)}
                  disabled={answered}
                  className="flex min-h-28 flex-col items-center rounded-2xl border-2 p-4 text-left transition-colors"
                  style={{
                    borderColor: activeWord ? color : "#e7e3f3",
                    backgroundColor: activeWord ? `${color}08` : "#f6f4fc",
                  }}
                >
                  <span className="text-sm font-extrabold uppercase tracking-wider" style={{ color }}>
                    {group}
                  </span>
                  <span className="mt-0.5 text-xs text-muted">
                    {activeWord ? `Tap to put "${activeWord}" here` : "Tap a word above first"}
                  </span>
                  <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                    {items.map((item) => {
                      const right = answered && item.group === group;
                      const wrong = answered && item.group !== group;
                      return (
                        <span
                          key={item.word}
                          className="rounded-full px-3 py-1 text-xs font-bold"
                          style={{
                            backgroundColor: right ? "#d1fae5" : wrong ? "#ffe4e6" : "#fff",
                            color: right ? "#047857" : wrong ? "#be123c" : "#1b1238",
                          }}
                        >
                          {right ? "✓ " : wrong ? "✗ " : ""}
                          {item.word}
                        </span>
                      );
                    })}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <SimActions
        canCheck={canCheck}
        answered={answered}
        isLast={idx === challenges.length - 1}
        showHint={showHint}
        color={color}
        onReset={reset}
        onHint={() => setShowHint(true)}
        onCheck={check}
        onNext={next}
      />

      <SimFeedback
        showHint={showHint}
        answered={answered}
        isCorrect={isCorrect}
        hint={c.hint}
        successMessage={c.successMessage}
        retryMessage={
          c.kind === "sort" ? (
            <>{c.successMessage}</>
          ) : (
            <>
              The best match is <strong>{c.correctAnswer}</strong>. {c.successMessage}
            </>
          )
        }
      />
    </div>
  );
}
