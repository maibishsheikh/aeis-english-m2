'use client';

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import {
  SimActions,
  SimComplete,
  SimFeedback,
  SimProgress,
  SimPrompt,
  type SimProps,
} from "./SimShared";

type DescribeChallenge = {
  kind: "describe";
  instruction: string;
  options: string[];
  correctAnswer: string;
  hint: string;
  successMessage: string;
};

type BuilderChallenge = {
  kind: "builder";
  instruction: string;
  tiles: string[];
  correctSentence: string;
  hint: string;
  successMessage: string;
};

type PunctuationChallenge = {
  kind: "punctuation";
  brokenSentence: string;
  instruction: string;
  options: string[];
  correctAnswer: string;
  hint: string;
  successMessage: string;
};

type WritingChallenge = DescribeChallenge | BuilderChallenge | PunctuationChallenge;

const challenges: WritingChallenge[] = [
  {
    kind: "describe",
    instruction: "Look at the picture. Which sentence describes it clearly?",
    options: [
      "A boy is flying a red kite in the sunny park.",
      "A girl is sleeping inside a dark cave.",
      "Two fish are swimming in a bowl.",
      "A bus is stopping in the snow.",
    ],
    correctAnswer: "A boy is flying a red kite in the sunny park.",
    hint: "Check who is in the picture, what they are holding, and where they are.",
    successMessage: "Clear descriptive writing! You named who, what and where.",
  },
  {
    kind: "builder",
    instruction: "Tap the word tiles in order to build a complete sentence.",
    tiles: ["watered", "the", "Maya", "flowers.", "yellow"],
    correctSentence: "Maya watered the yellow flowers.",
    hint: "Start with the person's name (capital letter!) and end with the word that has the full stop.",
    successMessage: "Great sentence! 'Maya watered the yellow flowers.'",
  },
  {
    kind: "builder",
    instruction: "Tap the word tiles in order to build a question.",
    tiles: ["your", "is", "Where", "blue", "bag?"],
    correctSentence: "Where is your blue bag?",
    hint: "Start with the question word 'Where' and end with 'bag?'.",
    successMessage: "Well built! 'Where is your blue bag?'",
  },
  {
    kind: "punctuation",
    brokenSentence: "did ali visit the bird park on saturday",
    instruction: "Fix the capital letters and punctuation mark.",
    options: [
      "did Ali visit the Bird Park on saturday.",
      "Did Ali visit the bird park on Saturday?",
      "Did ali visit the bird park on Saturday!",
      "Did Ali visit the bird park on saturday",
    ],
    correctAnswer: "Did Ali visit the bird park on Saturday?",
    hint: "Capitalise the first word ('Did'), the name ('Ali'), the day ('Saturday'), and end a 'Did...' question with '?'.",
    successMessage: "Every capital letter and the question mark are in the right place!",
  },
];

export default function WritingSim({ onComplete, color }: SimProps) {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState("");
  const [chosenIndices, setChosenIndices] = useState<number[]>([]);
  const [answered, setAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [completed, setCompleted] = useState(false);

  const c = challenges[idx];

  const reset = useCallback(() => {
    setSelected("");
    setChosenIndices([]);
    setAnswered(false);
    setShowHint(false);
  }, []);

  const builtSentence =
    c.kind === "builder" ? chosenIndices.map((i) => c.tiles[i]).join(" ") : "";

  const isCorrect =
    c.kind === "builder"
      ? builtSentence === c.correctSentence
      : selected === c.correctAnswer;

  const canCheck =
    c.kind === "builder"
      ? chosenIndices.length === c.tiles.length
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
        title="Writing Workshop complete!"
        message="You described scenes, built clear sentences and fixed punctuation. Off to the quiz!"
      />
    );
  }

  return (
    <div>
      <SimProgress total={challenges.length} current={idx} color={color} />
      <SimPrompt index={idx} total={challenges.length} instruction={c.instruction} color={color} />

      {c.kind === "describe" && (
        <div className="mb-5 rounded-2xl border-2 border-dashed border-line p-4">
          <svg viewBox="0 0 260 130" className="mx-auto h-36 w-full max-w-sm rounded-xl bg-sky-50" aria-hidden>
            <circle cx="220" cy="28" r="16" fill="#fbbf24" />
            <rect x="0" y="96" width="260" height="34" fill="#86efac" />
            {/* Kite */}
            <polygon points="168,18 190,38 168,62 146,38" fill="#ef4444" stroke="#b91c1c" strokeWidth="2" />
            <line x1="168" y1="18" x2="168" y2="62" stroke="#fef2f2" strokeWidth="1.5" />
            <line x1="146" y1="38" x2="190" y2="38" stroke="#fef2f2" strokeWidth="1.5" />
            {/* String */}
            <path d="M168 62 Q130 82 96 76" fill="none" stroke="#64748b" strokeWidth="1.5" />
            {/* Boy */}
            <circle cx="84" cy="64" r="10" fill="#fed7aa" />
            <path d="M74 61c2-8 18-8 20 0" fill="#1e293b" />
            <rect x="76" y="74" width="16" height="22" rx="4" fill="#3b82f6" />
            <line x1="92" y1="78" x2="98" y2="76" stroke="#fed7aa" strokeWidth="4" strokeLinecap="round" />
          </svg>
        </div>
      )}

      {c.kind === "punctuation" && (
        <div className="mb-5 rounded-2xl border-2 border-dashed border-line bg-mist/60 p-5 text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-muted">Fix this sentence</p>
          <p className="mt-2 font-mono text-lg font-bold text-ink">{c.brokenSentence}</p>
        </div>
      )}

      {c.kind === "builder" ? (
        <div className="mb-5 space-y-4">
          {/* Sentence tray */}
          <div
            className="flex min-h-16 flex-wrap items-center justify-center gap-2 rounded-2xl border-2 border-dashed p-4"
            style={{
              borderColor: answered ? (isCorrect ? "#10b981" : "#fb7185") : "#d9d3ee",
              backgroundColor: answered ? (isCorrect ? "#ecfdf5" : "#fff1f2") : "#f6f4fc",
            }}
          >
            {chosenIndices.length === 0 ? (
              <span className="text-sm text-muted">Tap the words below to build your sentence here…</span>
            ) : (
              chosenIndices.map((tileIdx, pos) => (
                <button
                  key={`${tileIdx}-${pos}`}
                  type="button"
                  disabled={answered}
                  onClick={() => setChosenIndices((prev) => prev.filter((_, p) => p !== pos))}
                  className="rounded-xl border-2 bg-white px-3.5 py-2 text-base font-bold text-ink shadow-xs transition hover:border-rose-300"
                  style={{ borderColor: color }}
                >
                  {c.tiles[tileIdx]}
                </button>
              ))
            )}
          </div>

          {/* Tile bank */}
          <div className="flex flex-wrap justify-center gap-2.5">
            {c.tiles.map((tile, tileIdx) => {
              const used = chosenIndices.includes(tileIdx);
              return (
                <button
                  key={`${tile}-${tileIdx}`}
                  type="button"
                  disabled={used || answered}
                  onClick={() => setChosenIndices((prev) => [...prev, tileIdx])}
                  className="rounded-xl border-2 border-line bg-white px-4 py-2.5 text-base font-bold text-ink transition hover:border-royal disabled:opacity-30"
                >
                  {tile}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="mb-5 space-y-2.5">
          {c.options.map((opt) => {
            const picked = selected === opt;
            const showRight = answered && opt === c.correctAnswer;
            const showWrong = answered && picked && !isCorrect;
            return (
              <motion.button
                key={opt}
                type="button"
                whileTap={!answered ? { scale: 0.99 } : {}}
                onClick={() => {
                  if (!answered) setSelected(opt);
                }}
                disabled={answered}
                className="learn-btn w-full justify-start border-2 py-3 text-left text-sm"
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
          c.kind === "builder" ? (
            <>
              The correct sentence is: <strong>{c.correctSentence}</strong>
            </>
          ) : (
            <>
              The best answer is <strong>{c.correctAnswer}</strong>. {c.successMessage}
            </>
          )
        }
      />
    </div>
  );
}
