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

type SortChallenge = {
  kind: "pos-sort";
  instruction: string;
  buckets: ["Noun", "Verb", "Adjective"];
  items: { word: string; bucket: "Noun" | "Verb" | "Adjective" }[];
  hint: string;
  successMessage: string;
};

type ChoiceChallenge = {
  kind: "choice";
  badge: string;
  sentenceBefore: string;
  sentenceAfter: string;
  instruction: string;
  options: string[];
  correctAnswer: string;
  hint: string;
  successMessage: string;
};

type GrammarChallenge = SortChallenge | ChoiceChallenge;

const challenges: GrammarChallenge[] = [
  {
    kind: "pos-sort",
    instruction: "Tap a word card, then tap its Grammar Garden pot: Noun, Verb or Adjective.",
    buckets: ["Noun", "Verb", "Adjective"],
    items: [
      { word: "turtle", bucket: "Noun" },
      { word: "hopped", bucket: "Verb" },
      { word: "sparkly", bucket: "Adjective" },
    ],
    hint: "A Noun names a thing, a Verb is an action, and an Adjective describes!",
    successMessage: "Spot on! 'turtle' is a noun, 'hopped' is a verb, and 'sparkly' is an adjective.",
  },
  {
    kind: "choice",
    badge: "Articles: a / an / the",
    sentenceBefore: "Siti peeled",
    sentenceAfter: "apple during recess.",
    instruction: "Pick the right article (a, an, or the) to complete the sentence.",
    options: ["a", "an", "the"],
    correctAnswer: "an",
    hint: "'apple' starts with a vowel sound (a-). Which article pairs with vowel sounds?",
    successMessage: "Use 'an' before vowel sounds: 'an apple'!",
  },
  {
    kind: "choice",
    badge: "Past · Present · Future",
    sentenceBefore: "Yesterday, our class",
    sentenceAfter: "butterflies at the park.",
    instruction: "Check the time clue ('Yesterday') and choose the right verb tense.",
    options: ["watch", "watched", "will watch"],
    correctAnswer: "watched",
    hint: "'Yesterday' means the action already happened in the past.",
    successMessage: "Because it happened yesterday, we use the past tense 'watched'!",
  },
  {
    kind: "choice",
    badge: "Past · Present · Future",
    sentenceBefore: "Tomorrow morning, Ben",
    sentenceAfter: "his grandparents.",
    instruction: "Check the time clue ('Tomorrow morning') and pick the right verb.",
    options: ["visited", "visits", "will visit"],
    correctAnswer: "will visit",
    hint: "'Tomorrow' tells us it is in the future — it has not happened yet!",
    successMessage: "Future actions use 'will': 'Tomorrow morning, Ben will visit his grandparents.'",
  },
];

export default function GrammarSim({ onComplete, color }: SimProps) {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState("");
  const [activeWord, setActiveWord] = useState<string | null>(null);
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [answered, setAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [completed, setCompleted] = useState(false);

  const c = challenges[idx];

  const reset = useCallback(() => {
    setSelected("");
    setActiveWord(null);
    setPlaced({});
    setAnswered(false);
    setShowHint(false);
  }, []);

  const isCorrect =
    c.kind === "pos-sort"
      ? c.items.every((item) => placed[item.word] === item.bucket)
      : selected === c.correctAnswer;

  const canCheck =
    c.kind === "pos-sort"
      ? c.items.every((item) => Boolean(placed[item.word]))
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
        title="Grammar Garden in bloom!"
        message="You sorted parts of speech, articles and tenses. Ready for the quiz!"
      />
    );
  }

  return (
    <div>
      <SimProgress total={challenges.length} current={idx} color={color} />
      <SimPrompt index={idx} total={challenges.length} instruction={c.instruction} color={color} />

      {c.kind === "pos-sort" ? (
        <div className="mb-5 space-y-4">
          <div className="flex flex-wrap justify-center gap-3 rounded-2xl border-2 border-dashed border-line p-4">
            {c.items.map(({ word }) => {
              const isActive = activeWord === word;
              const current = placed[word];
              return (
                <button
                  key={word}
                  type="button"
                  disabled={answered}
                  onClick={() => setActiveWord(isActive ? null : word)}
                  className="rounded-xl border-2 px-5 py-2.5 text-base font-bold transition-all"
                  style={{
                    borderColor: isActive ? color : current ? "#cbd5e1" : "#e7e3f3",
                    backgroundColor: isActive ? color : current ? "#f8fafc" : "#fff",
                    color: isActive ? "#fff" : current ? "#64748b" : "#1b1238",
                  }}
                >
                  {word} {current ? `(${current})` : ""}
                </button>
              );
            })}
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {c.buckets.map((bucket) => {
              const subtitle =
                bucket === "Noun" ? "Naming word" : bucket === "Verb" ? "Action word" : "Describing word";
              const items = c.items.filter((i) => placed[i.word] === bucket);
              return (
                <button
                  key={bucket}
                  type="button"
                  disabled={answered}
                  onClick={() => {
                    if (!activeWord || answered) return;
                    setPlaced((prev) => ({ ...prev, [activeWord]: bucket }));
                    setActiveWord(null);
                  }}
                  className="flex min-h-28 flex-col items-center rounded-2xl border-2 p-4 text-center transition-colors"
                  style={{
                    borderColor: activeWord ? color : "#e7e3f3",
                    backgroundColor: activeWord ? `${color}08` : "#f6f4fc",
                  }}
                >
                  <span className="text-sm font-extrabold" style={{ color }}>
                    {bucket}
                  </span>
                  <span className="text-xs text-muted">{subtitle}</span>
                  <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                    {items.map((item) => {
                      const right = answered && item.bucket === bucket;
                      const wrong = answered && item.bucket !== bucket;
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
      ) : (
        <>
          <div className="mb-5 rounded-2xl border-2 border-dashed border-line p-6 text-center">
            <span
              className="inline-block rounded-full px-3 py-1 text-xs font-bold"
              style={{ backgroundColor: `${color}15`, color }}
            >
              {c.badge}
            </span>
            <p className="mt-4 text-xl font-bold leading-relaxed text-ink">
              {c.sentenceBefore}{" "}
              <span
                className="inline-block min-w-20 rounded-xl border-2 px-3 py-0.5 font-extrabold"
                style={{
                  borderColor: answered ? (isCorrect ? "#10b981" : "#e11d48") : color,
                  backgroundColor: answered ? (isCorrect ? "#ecfdf5" : "#fff1f2") : `${color}12`,
                  color: answered ? (isCorrect ? "#047857" : "#be123c") : color,
                }}
              >
                {selected || "___"}
              </span>{" "}
              {c.sentenceAfter}
            </p>
          </div>

          <div className="mb-5 grid grid-cols-3 gap-3">
            {c.options.map((opt) => {
              const picked = selected === opt;
              const showRight = answered && opt === c.correctAnswer;
              const showWrong = answered && picked && !isCorrect;
              return (
                <motion.button
                  key={opt}
                  type="button"
                  whileTap={!answered ? { scale: 0.96 } : {}}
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
        </>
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
          c.kind === "pos-sort" ? (
            <>{c.successMessage}</>
          ) : (
            <>
              The correct choice is <strong>{c.correctAnswer}</strong>. {c.successMessage}
            </>
          )
        }
      />
    </div>
  );
}
