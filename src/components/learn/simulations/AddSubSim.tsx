'use client';

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, ArrowRight, CheckCircle2, Lightbulb, Plus, Minus } from "lucide-react";
import ReadAloud from "../ReadAloud";

interface Props {
  onComplete: () => void;
  color: string;
}

interface Challenge {
  num1: number;
  num2: number;
  operation: "add" | "subtract";
  instruction: string;
  explanation: string;
  hint: string;
}

const challenges: Challenge[] = [
  { num1: 34, num2: 25, operation: "add", instruction: "Let's add 34 + 25. No regrouping needed!", hint: "Add the ones first, then the tens.", explanation: "34 + 25 — Ones: 4 + 5 = 9. Tens: 3 + 2 = 5. Answer: 59!" },
  { num1: 43, num2: 28, operation: "add", instruction: "Now try 43 + 28. Watch the ones carefully!", hint: "3 + 8 is more than 10 — you'll carry a ten.", explanation: "43 + 28 — Ones: 3 + 8 = 11, keep 1 carry 1 ten. Tens: 4 + 2 + 1 = 7. Answer: 71!" },
  { num1: 67, num2: 24, operation: "subtract", instruction: "Let's subtract 67 − 24. Take blocks away!", hint: "Take away the ones first, then the tens.", explanation: "67 − 24 — Ones: 7 − 4 = 3. Tens: 6 − 2 = 4. Answer: 43!" },
  { num1: 52, num2: 27, operation: "subtract", instruction: "Try 52 − 27. You'll need to borrow!", hint: "2 is smaller than 7 — borrow a ten to make 12.", explanation: "52 − 27 — Ones: 2 − 7 can't be done, borrow: 12 − 7 = 5. Tens: 4 − 2 = 2. Answer: 25!" },
];

const C1 = "#3647d4"; // number 1 tint (blue)
const C2 = "#6a3cf0"; // number 2 tint (violet)

export default function AddSubSim({ onComplete, color }: Props) {
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [result, setResult] = useState<"correct" | "incorrect" | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [linePos, setLinePos] = useState(0);
  const [showLine, setShowLine] = useState(false);

  const challenge = challenges[challengeIndex];
  const correct = challenge.operation === "add" ? challenge.num1 + challenge.num2 : challenge.num1 - challenge.num2;

  const n1t = Math.floor(challenge.num1 / 10), n1o = challenge.num1 % 10;
  const n2t = Math.floor(challenge.num2 / 10), n2o = challenge.num2 % 10;

  const check = useCallback(() => {
    setResult(parseInt(userAnswer) === correct ? "correct" : "incorrect");
  }, [userAnswer, correct]);

  const next = useCallback(() => {
    if (challengeIndex < challenges.length - 1) {
      setChallengeIndex(challengeIndex + 1);
      setUserAnswer(""); setResult(null); setShowHint(false); setShowLine(false); setLinePos(0);
    } else { setCompleted(true); onComplete(); }
  }, [challengeIndex, onComplete]);

  const reset = useCallback(() => { setUserAnswer(""); setResult(null); setShowHint(false); setLinePos(0); }, []);

  if (completed) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-10 text-center">
        <div className="mb-4 text-6xl">🎉</div>
        <h3 className="mb-2 text-2xl font-extrabold text-ink">All challenges complete!</h3>
        <p className="text-muted">You can add and subtract with regrouping. Time for the quiz!</p>
      </motion.div>
    );
  }

  return (
    <div>
      <div className="mb-4 flex items-center gap-2">
        {challenges.map((_, i) => (
          <div key={i} className="h-2 flex-1 rounded-full" style={{ backgroundColor: i < challengeIndex ? color : i === challengeIndex ? `${color}66` : "#e7e3f3" }} />
        ))}
      </div>

      <div className="mb-6 rounded-2xl p-5" style={{ backgroundColor: `${color}10` }}>
        <div className="flex items-start gap-3">
          <Lightbulb size={22} className="mt-0.5 shrink-0" style={{ color }} />
          <div className="flex-1">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-bold" style={{ color }}>Challenge {challengeIndex + 1} of {challenges.length}</p>
              <ReadAloud text={challenge.instruction} color={color} />
            </div>
            <p className="mt-1 font-semibold text-ink">{challenge.instruction}</p>
          </div>
        </div>
      </div>

      <div className="mb-5 rounded-2xl border-2 border-dashed border-line p-5">
        <div className="mb-6 text-center font-mono text-4xl font-extrabold tracking-wide text-ink">
          {challenge.num1} {challenge.operation === "add" ? "+" : "−"} {challenge.num2} = ?
        </div>

        <div className="mb-6 grid grid-cols-2 gap-4">
          {[
            { n: challenge.num1, t: n1t, o: n1o, c: C1, delay: 0 },
            { n: challenge.num2, t: n2t, o: n2o, c: C2, delay: 0.3 },
          ].map((grp, gi) => (
            <div key={gi} className="rounded-xl p-4" style={{ backgroundColor: `${grp.c}10` }}>
              <p className="mb-2 text-center text-sm font-bold" style={{ color: grp.c }}>{grp.n}</p>
              <div className="flex justify-center gap-3">
                <div>
                  <div className="mb-1 flex gap-0.5">
                    {Array.from({ length: grp.t }).map((_, i) => (
                      <motion.div key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: grp.delay + i * 0.05 }} className="h-10 w-3 rounded" style={{ backgroundColor: grp.c }} />
                    ))}
                  </div>
                  <p className="text-center text-[10px]" style={{ color: grp.c }}>{grp.t} tens</p>
                </div>
                <div>
                  <div className="mb-1 flex max-w-[60px] flex-wrap gap-0.5">
                    {Array.from({ length: grp.o }).map((_, i) => (
                      <motion.div key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: grp.delay + 0.2 + i * 0.05 }} className="h-3 w-3 rounded" style={{ backgroundColor: `${grp.c}99` }} />
                    ))}
                  </div>
                  <p className="text-center text-[10px]" style={{ color: grp.c }}>{grp.o} ones</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-mist p-4 text-sm">
          <p className="mb-2 font-bold text-ink">Step by step:</p>
          <p className="text-muted">
            <span className="font-mono font-bold">Ones:</span>{" "}
            {challenge.operation === "add"
              ? `${n1o} + ${n2o} = ${n1o + n2o}${n1o + n2o >= 10 ? " → regroup!" : ""}`
              : `${n1o} − ${n2o}${n1o < n2o ? " → need to borrow!" : ` = ${n1o - n2o}`}`}
          </p>
          <p className="text-muted">
            <span className="font-mono font-bold">Tens:</span>{" "}
            {challenge.operation === "add"
              ? `${n1t} + ${n2t}${n1o + n2o >= 10 ? " + 1 (carry)" : ""} = ?`
              : `${n1t}${n1o < n2o ? " − 1 (borrow)" : ""} − ${n2t} = ?`}
          </p>
        </div>
      </div>

      <button onClick={() => setShowLine(!showLine)} className="mb-4 text-sm font-semibold hover:underline" style={{ color }}>
        {showLine ? "Hide" : "Show"} number line helper
      </button>

      <AnimatePresence>
        {showLine && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="mb-4 overflow-hidden">
            <div className="rounded-xl border border-line bg-white p-4">
              <p className="mb-2 text-xs text-muted">Hop the frog along the line to help you count:</p>
              <svg viewBox="0 0 500 60" className="w-full">
                <line x1="20" y1="40" x2="480" y2="40" stroke="#d9d3ee" strokeWidth="2" />
                {Array.from({ length: 11 }).map((_, i) => {
                  const base = Math.max(0, challenge.num1 - 20);
                  const val = Math.round((base + i * ((challenge.num2 + 20) / 10)) / 5) * 5;
                  return (
                    <g key={i}>
                      <line x1={20 + i * 46} y1="35" x2={20 + i * 46} y2="45" stroke="#b9b2d6" strokeWidth="1.5" />
                      <text x={20 + i * 46} y="56" textAnchor="middle" fill="#8a85a3" fontSize="9">{val}</text>
                    </g>
                  );
                })}
                <motion.g animate={{ x: linePos * 46 }} transition={{ type: "spring" }}>
                  <text x="20" y="28" textAnchor="middle" fontSize="20">🐸</text>
                </motion.g>
              </svg>
              <div className="mt-2 flex justify-center gap-3">
                <button onClick={() => setLinePos(Math.max(0, linePos - 1))} className="grid size-10 place-items-center rounded-lg bg-rose-50 text-rose-500 hover:bg-rose-100"><Minus size={16} /></button>
                <span className="px-3 py-2 font-mono text-sm text-muted">Hop: {linePos}</span>
                <button onClick={() => setLinePos(Math.min(10, linePos + 1))} className="grid size-10 place-items-center rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100"><Plus size={16} /></button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <input
        type="number" inputMode="numeric" value={userAnswer}
        onChange={(e) => { setUserAnswer(e.target.value); setResult(null); }}
        placeholder="Type your answer…"
        className="mb-4 w-full rounded-xl border-2 border-line px-5 py-3 text-center font-mono text-2xl font-bold focus:outline-none"
        style={{ borderColor: result === "correct" ? "#10b981" : undefined }}
        onKeyDown={(e) => { if (e.key === "Enter") check(); }}
      />

      <div className="flex flex-wrap gap-3">
        <button onClick={reset} className="learn-btn border-2 border-line text-muted"><RotateCcw size={18} /> Reset</button>
        {!showHint && result !== "correct" && (
          <button onClick={() => setShowHint(true)} className="learn-btn border border-[#f0dfb8] bg-[#fdf6ea] text-[#6b4a1e]"><Lightbulb size={17} /> Hint</button>
        )}
        {result !== "correct" ? (
          <button onClick={check} disabled={!userAnswer} className="learn-btn flex-1 text-white" style={{ backgroundColor: color }}><CheckCircle2 size={18} /> Check</button>
        ) : (
          <button onClick={next} className="learn-btn flex-1 bg-emerald-600 text-white"><ArrowRight size={18} /> {challengeIndex < challenges.length - 1 ? "Next" : "Finish!"}</button>
        )}
      </div>

      <AnimatePresence>
        {showHint && result !== "correct" && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 rounded-xl border border-[#f0dfb8] bg-[#fdf6ea] p-4">
            <p className="text-sm text-[#6b4a1e]">💡 {challenge.hint}</p>
          </motion.div>
        )}
        {result === "incorrect" && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-4">
            <p className="text-sm text-rose-700">Not quite — take another look at the blocks, then try again. Tap <strong>Hint</strong> if you&apos;d like a clue.</p>
          </motion.div>
        )}
        {result === "correct" && (
          <motion.div initial={{ opacity: 0, y: 8, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-5">
            <p className="mb-1 text-lg font-bold text-emerald-800">🎉 Correct!</p>
            <p className="text-sm text-emerald-700">{challenge.explanation}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
