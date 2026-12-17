'use client';

import { useState, useCallback, type ReactNode } from "react";
import { motion } from "framer-motion";
import { BookOpen, ArrowUp, ArrowDown } from "lucide-react";
import ReadAloud from "../../ReadAloud";
import {
  SimActions,
  SimComplete,
  SimFeedback,
  SimProgress,
  SimPrompt,
  type SimProps,
} from "./SimShared";

type WhChallenge = {
  kind: "wh";
  title: string;
  scene: "rain" | "garden" | "library";
  story: string;
  cluePhrase: string;
  instruction: string;
  options: string[];
  correctAnswer: string;
  hint: string;
  successMessage: string;
};

type SequenceChallenge = {
  kind: "sequence";
  title: string;
  scene: "baking";
  story: string;
  instruction: string;
  /** Correct chronological order. */
  correctOrder: string[];
  /** Starting jumbled order. */
  initialOrder: string[];
  hint: string;
  successMessage: string;
};

type ReadingChallenge = WhChallenge | SequenceChallenge;

function StoryArt({ scene }: { scene: ReadingChallenge["scene"] }) {
  const wraps: Record<ReadingChallenge["scene"], ReactNode> = {
    rain: (
      <svg viewBox="0 0 220 110" className="h-28 w-full rounded-xl bg-sky-50" aria-hidden>
        <path d="M55 42c-12 0-22-9-22-20 0-10 8-18 18-19 4-8 14-13 24-11 10 2 17 10 18 20 8 2 14 9 14 17 0 8-7 13-16 13H55z" fill="#94a3b8" />
        <path d="M138 38c-10 0-18-7-18-16s7-15 16-16c4-6 11-10 20-8 8 1 14 8 15 16 6 1 11 7 11 13 0 6-6 11-13 11h-31z" fill="#cbd5e1" />
        {[45, 70, 95, 130, 155, 178].map((x, i) => (
          <line key={x} x1={x} y1={52 + (i % 2) * 8} x2={x - 5} y2={68 + (i % 2) * 8} stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" />
        ))}
        <path d="M84 68c0-14 12-24 26-24s26 10 26 24H84z" fill="#6a3cf0" />
        <line x1="110" y1="68" x2="110" y2="96" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
        <rect x="0" y="96" width="220" height="14" fill="#cbd5e1" />
      </svg>
    ),
    garden: (
      <svg viewBox="0 0 220 110" className="h-28 w-full rounded-xl bg-emerald-50" aria-hidden>
        <circle cx="182" cy="26" r="14" fill="#fbbf24" />
        <rect x="0" y="80" width="220" height="30" fill="#86efac" />
        <polygon points="48,82 172,82 158,64 62,64" fill="#f43f5e" />
        <polygon points="75,82 95,82 91,64 79,64" fill="#fff" />
        <polygon points="125,82 145,82 141,64 129,64" fill="#fff" />
        <ellipse cx="110" cy="72" rx="16" ry="7" fill="#fde047" />
        <circle cx="104" cy="69" r="4" fill="#ef4444" />
        <circle cx="115" cy="69" r="4" fill="#22c55e" />
        <circle cx="32" cy="64" r="12" fill="#22c55e" />
        <rect x="29" y="72" width="6" height="12" fill="#78350f" />
      </svg>
    ),
    library: (
      <svg viewBox="0 0 220 110" className="h-28 w-full rounded-xl bg-violet-50" aria-hidden>
        <rect x="26" y="18" width="168" height="74" rx="6" fill="#ede9fe" stroke="#c4b5fd" strokeWidth="2" />
        <line x1="26" y1="54" x2="194" y2="54" stroke="#c4b5fd" strokeWidth="3" />
        <rect x="40" y="26" width="14" height="28" rx="2" fill="#6a3cf0" />
        <rect x="57" y="28" width="12" height="26" rx="2" fill="#db2777" />
        <rect x="72" y="24" width="16" height="30" rx="2" fill="#0f766e" />
        <rect x="132" y="60" width="48" height="26" rx="3" fill="#fff" stroke="#6a3cf0" strokeWidth="2" />
        <line x1="156" y1="60" x2="156" y2="86" stroke="#c4b5fd" strokeWidth="2" />
      </svg>
    ),
    baking: (
      <svg viewBox="0 0 220 110" className="h-28 w-full rounded-xl bg-amber-50" aria-hidden>
        <rect x="35" y="76" width="150" height="20" rx="4" fill="#fde68a" />
        <path d="M72 52h76l-10 24H82l-10-24z" fill="#f59e0b" />
        <circle cx="98" cy="48" r="10" fill="#fef3c7" />
        <circle cx="116" cy="46" r="12" fill="#fef3c7" />
        <rect x="150" y="42" width="18" height="34" rx="3" fill="#fff" stroke="#d97706" strokeWidth="2" />
      </svg>
    ),
  };
  return wraps[scene];
}

const challenges: ReadingChallenge[] = [
  {
    kind: "wh",
    title: "The Rainy Walk",
    scene: "rain",
    story: "Before leaving home, Maya grabbed her purple umbrella because dark clouds were gathering outside. She walked quickly to the bus stop before the rain started.",
    cluePhrase: "dark clouds were gathering outside",
    instruction: "WHY did Maya grab her purple umbrella?",
    options: [
      "She wanted to use it as a walking stick",
      "Dark clouds were gathering outside",
      "Her teacher asked for a purple umbrella",
      "It was very sunny and bright",
    ],
    correctAnswer: "Dark clouds were gathering outside",
    hint: "Look for the word 'because' in the story — it explains why!",
    successMessage: "The story says she grabbed her umbrella because dark clouds were gathering outside.",
  },
  {
    kind: "wh",
    title: "Saturday Picnic",
    scene: "garden",
    story: "On Saturday morning, Leo and his sister spread a red checkered mat under the shady mango tree. They shared sweet watermelon slices and cheese sandwiches.",
    cluePhrase: "under the shady mango tree",
    instruction: "WHERE did Leo and his sister spread their picnic mat?",
    options: [
      "Inside the kitchen",
      "On a school bus",
      "Under the shady mango tree",
      "Next to a swimming pool",
    ],
    correctAnswer: "Under the shady mango tree",
    hint: "'Where' asks for a place. Look after the word 'mat'.",
    successMessage: "They spread the mat under the shady mango tree!",
  },
  {
    kind: "wh",
    title: "Quiet Time at the Library",
    scene: "library",
    story: "Every Friday afternoon, Aunt Nora takes Amir to the neighbourhood library. Amir always chooses two animal picture books to read over the weekend.",
    cluePhrase: "Every Friday afternoon",
    instruction: "WHEN does Amir visit the neighbourhood library?",
    options: [
      "Every Monday morning",
      "Every Friday afternoon",
      "Every Sunday night",
      "Only during school holidays",
    ],
    correctAnswer: "Every Friday afternoon",
    hint: "'When' asks about time. Read the very first phrase of the story.",
    successMessage: "Amir goes to the library every Friday afternoon!",
  },
  {
    kind: "sequence",
    title: "Grandma's Muffins",
    scene: "baking",
    story: "First, Grandma and Zara mixed flour, eggs and milk in a yellow bowl. Next, they poured the batter into paper cups. Finally, they baked the muffins until golden brown.",
    instruction: "Put the 3 story events in order from First (top) to Last (bottom).",
    correctOrder: [
      "Mix flour, eggs and milk in a bowl",
      "Pour the batter into paper cups",
      "Bake the muffins until golden brown",
    ],
    initialOrder: [
      "Bake the muffins until golden brown",
      "Mix flour, eggs and milk in a bowl",
      "Pour the batter into paper cups",
    ],
    hint: "Follow the clue words in the story: First → Next → Finally.",
    successMessage: "Great sequencing! First mix, next pour, and finally bake.",
  },
];

export default function ReadingSim({ onComplete, color }: SimProps) {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState("");
  const [order, setOrder] = useState<string[]>(() =>
    challenges[0].kind === "sequence" ? [...challenges[0].initialOrder] : []
  );
  const [answered, setAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [completed, setCompleted] = useState(false);

  const c = challenges[idx];

  const loadChallenge = useCallback((nextIdx: number) => {
    const target = challenges[nextIdx];
    setIdx(nextIdx);
    setSelected("");
    setOrder(target.kind === "sequence" ? [...target.initialOrder] : []);
    setAnswered(false);
    setShowHint(false);
  }, []);

  const reset = useCallback(() => {
    loadChallenge(idx);
  }, [idx, loadChallenge]);

  const moveItem = (from: number, dir: -1 | 1) => {
    if (answered) return;
    const to = from + dir;
    if (to < 0 || to >= order.length) return;
    setOrder((prev) => {
      const next = [...prev];
      [next[from], next[to]] = [next[to], next[from]];
      return next;
    });
  };

  const isCorrect =
    c.kind === "wh"
      ? selected === c.correctAnswer
      : order.every((item, i) => item === c.correctOrder[i]);

  const canCheck = c.kind === "wh" ? Boolean(selected) : order.length > 0;

  const check = useCallback(() => {
    if (canCheck) setAnswered(true);
  }, [canCheck]);

  const next = useCallback(() => {
    if (idx < challenges.length - 1) {
      loadChallenge(idx + 1);
    } else {
      setCompleted(true);
      onComplete();
    }
  }, [idx, loadChallenge, onComplete]);

  if (completed) {
    return (
      <SimComplete
        title="Story detective badge earned!"
        message="You answered WH questions and put events in order. Ready for the quiz!"
      />
    );
  }

  const renderHighlightedStory = () => {
    if (c.kind !== "wh" || !answered) return c.story;
    const parts = c.story.split(c.cluePhrase);
    if (parts.length !== 2) return c.story;
    return (
      <>
        {parts[0]}
        <mark className="rounded bg-amber-200/80 px-1 py-0.5 font-semibold text-ink">{c.cluePhrase}</mark>
        {parts[1]}
      </>
    );
  };

  return (
    <div>
      <SimProgress total={challenges.length} current={idx} color={color} />
      <SimPrompt
        index={idx}
        total={challenges.length}
        instruction={c.instruction}
        readText={`${c.story} ${c.instruction}`}
        color={color}
      />

      {/* Story card */}
      <div className="mb-5 rounded-2xl border-2 border-line bg-mist/60 p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider" style={{ color }}>
            <BookOpen size={14} /> {c.title}
          </span>
          <ReadAloud text={c.story} color={color} />
        </div>
        <div className="mb-4">
          <StoryArt scene={c.scene} />
        </div>
        <p className="text-base leading-relaxed text-ink">{renderHighlightedStory()}</p>
      </div>

      {/* Interactive answer area */}
      {c.kind === "wh" ? (
        <div className="mb-5 grid gap-3 sm:grid-cols-2">
          {c.options.map((opt) => {
            const picked = selected === opt;
            const showRight = answered && opt === c.correctAnswer;
            const showWrong = answered && picked && !isCorrect;
            return (
              <motion.button
                key={opt}
                type="button"
                whileTap={!answered ? { scale: 0.98 } : {}}
                onClick={() => {
                  if (!answered) setSelected(opt);
                }}
                disabled={answered}
                className="learn-btn justify-start border-2 py-3 text-left text-sm"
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
        <div className="mb-5 space-y-2.5">
          {order.map((step, i) => {
            const stepCorrect = answered && step === c.correctOrder[i];
            const stepWrong = answered && step !== c.correctOrder[i];
            return (
              <div
                key={step}
                className="flex items-center gap-3 rounded-2xl border-2 bg-white p-3.5 transition-colors"
                style={{
                  borderColor: stepCorrect ? "#10b981" : stepWrong ? "#fb7185" : "#e7e3f3",
                  backgroundColor: stepCorrect ? "#ecfdf5" : stepWrong ? "#fff1f2" : "#fff",
                }}
              >
                <span
                  className="grid size-8 shrink-0 place-items-center rounded-full text-sm font-extrabold text-white"
                  style={{ backgroundColor: stepCorrect ? "#10b981" : stepWrong ? "#e11d48" : color }}
                >
                  {i + 1}
                </span>
                <span className="flex-1 text-sm font-semibold text-ink">{step}</span>
                {!answered && (
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => moveItem(i, -1)}
                      disabled={i === 0}
                      aria-label={`Move step ${i + 1} up`}
                      className="grid size-9 place-items-center rounded-xl border border-line text-ink hover:bg-mist disabled:opacity-30"
                    >
                      <ArrowUp size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveItem(i, 1)}
                      disabled={i === order.length - 1}
                      aria-label={`Move step ${i + 1} down`}
                      className="grid size-9 place-items-center rounded-xl border border-line text-ink hover:bg-mist disabled:opacity-30"
                    >
                      <ArrowDown size={16} />
                    </button>
                  </div>
                )}
              </div>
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
          c.kind === "wh" ? (
            <>
              The best answer is <strong>{c.correctAnswer}</strong>. {c.successMessage}
            </>
          ) : (
            <>
              The right order is: <strong>1. {c.correctOrder[0]}</strong> → <strong>2. {c.correctOrder[1]}</strong> → <strong>3. {c.correctOrder[2]}</strong>.
            </>
          )
        }
      />
    </div>
  );
}
