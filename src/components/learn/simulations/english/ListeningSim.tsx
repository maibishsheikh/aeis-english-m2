'use client';

import { useState, useEffect, useCallback, type ReactNode } from "react";
import { Volume2, Square, Eye } from "lucide-react";
import {
  SimActions,
  SimComplete,
  SimFeedback,
  SimProgress,
  SimPrompt,
  type SimProps,
} from "./SimShared";

type PictureListening = {
  kind: "picture";
  spokenText: string;
  instruction: string;
  options: { id: string; label: string; art: ReactNode }[];
  correctAnswer: string;
  hint: string;
  successMessage: string;
};

type NumberListening = {
  kind: "number";
  spokenText: string;
  instruction: string;
  placeholder: string;
  correctAnswer: string;
  hint: string;
  successMessage: string;
};

type ListeningChallenge = PictureListening | NumberListening;

const challenges: ListeningChallenge[] = [
  {
    kind: "picture",
    spokenText: "The yellow duck is swimming on the blue pond.",
    instruction: "Press Play and listen carefully, then pick the matching picture.",
    options: [
      {
        id: "duck",
        label: "Duck on a pond",
        art: (
          <svg viewBox="0 0 140 80" className="h-20 w-full rounded-xl bg-sky-50" aria-hidden>
            <ellipse cx="70" cy="60" rx="52" ry="14" fill="#38bdf8" />
            <ellipse cx="68" cy="48" rx="18" ry="11" fill="#facc15" />
            <circle cx="82" cy="36" r="8" fill="#facc15" />
            <polygon points="89,36 97,38 89,40" fill="#f97316" />
          </svg>
        ),
      },
      {
        id: "cat",
        label: "Cat on a mat",
        art: (
          <svg viewBox="0 0 140 80" className="h-20 w-full rounded-xl bg-amber-50" aria-hidden>
            <rect x="24" y="56" width="92" height="14" rx="4" fill="#f43f5e" />
            <ellipse cx="70" cy="48" rx="18" ry="11" fill="#94a3b8" />
            <circle cx="82" cy="36" r="8" fill="#94a3b8" />
            <polygon points="76,30 79,22 83,29" fill="#94a3b8" />
            <polygon points="83,29 87,22 89,30" fill="#94a3b8" />
          </svg>
        ),
      },
    ],
    correctAnswer: "duck",
    hint: "Listen for the animal and where it is!",
    successMessage: "You heard it: the yellow duck is swimming on the blue pond.",
  },
  {
    kind: "number",
    spokenText: "Our school library has 16 new picture books on the shelf.",
    instruction: "Listen to the sentence, then type the number of new picture books.",
    placeholder: "Type the number…",
    correctAnswer: "16",
    hint: "Listen carefully between sixteen (16) and sixty (60).",
    successMessage: "Great ear! The sentence said 16 new picture books.",
  },
  {
    kind: "picture",
    spokenText: "Put the green apple inside the brown basket.",
    instruction: "Listen and pick the picture that matches the instruction.",
    options: [
      {
        id: "green-apple",
        label: "Green apple in basket",
        art: (
          <svg viewBox="0 0 140 80" className="h-20 w-full rounded-xl bg-emerald-50" aria-hidden>
            <circle cx="70" cy="34" r="12" fill="#22c55e" />
            <path d="M40 42h60l-8 26H48l-8-26z" fill="#b45309" />
          </svg>
        ),
      },
      {
        id: "red-apple",
        label: "Red apple beside box",
        art: (
          <svg viewBox="0 0 140 80" className="h-20 w-full rounded-xl bg-rose-50" aria-hidden>
            <circle cx="44" cy="54" r="12" fill="#ef4444" />
            <rect x="68" y="38" width="38" height="28" rx="4" fill="#64748b" />
          </svg>
        ),
      },
    ],
    correctAnswer: "green-apple",
    hint: "Listen for both the colour of the apple and the basket.",
    successMessage: "Spot on! A green apple inside the brown basket.",
  },
  {
    kind: "number",
    spokenText: "Train number 42 leaves from platform 3.",
    instruction: "Listen closely! What is the train number?",
    placeholder: "Type the train number…",
    correctAnswer: "42",
    hint: "Do not confuse the train number with the platform number (3).",
    successMessage: "Nice listening! The train number is 42.",
  },
];

export default function ListeningSim({ onComplete, color }: SimProps) {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState("");
  const [answered, setAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [slowMode, setSlowMode] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [completed, setCompleted] = useState(false);

  const c = challenges[idx];

  useEffect(() => {
    setSpeechSupported(typeof window !== "undefined" && "speechSynthesis" in window);
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stopAudio = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  }, []);

  const playSentence = () => {
    if (!speechSupported) {
      setShowTranscript(true);
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(c.spokenText);
    u.rate = slowMode ? 0.72 : 0.92;
    u.pitch = 1.04;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(u);
  };

  const reset = useCallback(() => {
    stopAudio();
    setSelected("");
    setAnswered(false);
    setShowHint(false);
    setShowTranscript(false);
  }, [stopAudio]);

  const isCorrect = selected.trim() === c.correctAnswer;
  const canCheck = selected.trim().length > 0;

  const check = useCallback(() => {
    if (canCheck) setAnswered(true);
  }, [canCheck]);

  const next = useCallback(() => {
    stopAudio();
    if (idx < challenges.length - 1) {
      setIdx((i) => i + 1);
      setSelected("");
      setAnswered(false);
      setShowHint(false);
      setShowTranscript(false);
    } else {
      setCompleted(true);
      onComplete();
    }
  }, [idx, onComplete, stopAudio]);

  if (completed) {
    return (
      <SimComplete
        title="Listening Lab complete!"
        message="You caught pictures and key numbers by listening carefully. Ready for the quiz!"
      />
    );
  }

  return (
    <div>
      <SimProgress total={challenges.length} current={idx} color={color} />
      <SimPrompt index={idx} total={challenges.length} instruction={c.instruction} color={color} />

      {/* Audio player card */}
      <div className="mb-5 rounded-2xl border-2 border-dashed border-line bg-mist/60 p-5 text-center">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={speaking ? stopAudio : playSentence}
            className="learn-btn text-white"
            style={{ backgroundColor: color }}
          >
            {speaking ? <Square size={16} fill="#fff" /> : <Volume2 size={18} />}
            {speaking ? "Stop audio" : "Play sentence"}
          </button>

          <button
            type="button"
            onClick={() => setSlowMode((s) => !s)}
            className="learn-btn border-2 text-sm"
            style={{
              borderColor: slowMode ? color : "#e7e3f3",
              backgroundColor: slowMode ? `${color}12` : "#fff",
              color: slowMode ? color : "#5d5878",
            }}
          >
            🐢 {slowMode ? "Slow speed: ON" : "Slow speed"}
          </button>

          <button
            type="button"
            onClick={() => setShowTranscript((t) => !t)}
            className="learn-btn border-2 border-line bg-white text-sm text-muted"
          >
            <Eye size={16} /> {showTranscript ? "Hide text" : "Show text"}
          </button>
        </div>

        {!speechSupported && (
          <p className="mt-3 text-xs text-muted">
            Speech playback is unavailable in this browser — use &ldquo;Show text&rdquo; to read the sentence.
          </p>
        )}

        {(showTranscript || answered) && (
          <p className="mt-4 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-ink shadow-xs">
            &ldquo;{c.spokenText}&rdquo;
          </p>
        )}
      </div>

      {/* Answer input */}
      {c.kind === "picture" ? (
        <div className="mb-5 grid gap-3 sm:grid-cols-2">
          {c.options.map((opt) => {
            const picked = selected === opt.id;
            const showRight = answered && opt.id === c.correctAnswer;
            const showWrong = answered && picked && !isCorrect;
            return (
              <button
                key={opt.id}
                type="button"
                disabled={answered}
                onClick={() => setSelected(opt.id)}
                className="flex flex-col items-center gap-2 rounded-2xl border-2 p-4 transition-all"
                style={{
                  borderColor: showRight ? "#10b981" : showWrong ? "#e11d48" : picked ? color : "#e7e3f3",
                  backgroundColor: showRight ? "#ecfdf5" : showWrong ? "#fff1f2" : picked ? `${color}0f` : "#fff",
                }}
              >
                {opt.art}
                <span className="text-sm font-bold text-ink">
                  {showRight ? "✓ " : showWrong ? "✗ " : ""}
                  {opt.label}
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="mb-5">
          <input
            type="number"
            inputMode="numeric"
            value={selected}
            disabled={answered}
            onChange={(e) => setSelected(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && canCheck && !answered) check();
            }}
            placeholder={c.placeholder}
            className="w-full rounded-2xl border-2 px-5 py-4 text-center font-mono text-2xl font-bold focus:outline-none"
            style={{
              borderColor: answered ? (isCorrect ? "#10b981" : "#fb7185") : "#e7e3f3",
            }}
          />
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
          <>
            The sentence said: <strong>&ldquo;{c.spokenText}&rdquo;</strong>. {c.successMessage}
          </>
        }
      />
    </div>
  );
}
