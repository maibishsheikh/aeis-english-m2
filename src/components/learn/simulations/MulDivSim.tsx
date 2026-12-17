'use client';

import { useState, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, ArrowRight, CheckCircle2, Lightbulb } from "lucide-react";
import ReadAloud from "../ReadAloud";

interface Props {
  onComplete: () => void;
  color: string;
}

type Mode = "multiply" | "share" | "group";

interface Challenge {
  mode: Mode;
  a: number; // groups / total / total
  b: number; // per-group / friends / group-size
  answer: number;
  instruction: string;
  hint: string;
  explanation: string;
}

const challenges: Challenge[] = [
  { mode: "multiply", a: 3, b: 4, answer: 12, instruction: "3 groups with 4 stars in each. How many stars altogether?", hint: "Count in fours: 4, 8, 12 … or add 4 three times.", explanation: "3 groups of 4 is 4 + 4 + 4 = 12, the same as 3 × 4 = 12." },
  { mode: "multiply", a: 5, b: 2, answer: 10, instruction: "5 groups with 2 dots in each. How many dots altogether?", hint: "Count in twos, five times.", explanation: "5 groups of 2 is 5 × 2 = 10." },
  { mode: "share", a: 12, b: 3, answer: 4, instruction: "Share 12 cookies equally among 3 plates. How many on each plate?", hint: "Deal them out one at a time, like cards, until they're gone.", explanation: "12 shared among 3 is 12 ÷ 3 = 4 on each plate." },
  { mode: "share", a: 15, b: 5, answer: 3, instruction: "Share 15 sweets equally among 5 friends. How many does each get?", hint: "Deal one to each friend, then go round again.", explanation: "15 shared among 5 is 15 ÷ 5 = 3 each." },
  { mode: "group", a: 12, b: 4, answer: 3, instruction: "Put 12 apples into bags of 4. How many bags can you fill?", hint: "How many fours fit into 12?", explanation: "12 in groups of 4 is 12 ÷ 4 = 3 bags." },
  { mode: "group", a: 20, b: 5, answer: 4, instruction: "Put 20 pencils into boxes of 5. How many boxes can you fill?", hint: "How many fives fit into 20?", explanation: "20 in groups of 5 is 20 ÷ 5 = 4 boxes." },
];

const modeLabel: Record<Mode, string> = { multiply: "Make equal groups", share: "Share equally", group: "Make groups of…" };
const dotEmoji: Record<Mode, string> = { multiply: "⭐", share: "🍪", group: "🍎" };

/** Build the grouped layout of items for the current challenge. */
function layout(c: Challenge): number[] {
  if (c.mode === "multiply") return Array.from({ length: c.a }, () => c.b); // a groups of b
  if (c.mode === "group") return Array.from({ length: Math.ceil(c.a / c.b) }, (_, i) => Math.min(c.b, c.a - i * c.b)); // groups of b
  // share: a items round-robin into b trays
  const trays = Array.from({ length: c.b }, () => 0);
  for (let i = 0; i < c.a; i++) trays[i % c.b]++;
  return trays;
}

export default function MulDivSim({ onComplete, color }: Props) {
  const [idx, setIdx] = useState(0);
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState<"correct" | "incorrect" | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [completed, setCompleted] = useState(false);

  const c = challenges[idx];
  const groups = useMemo(() => layout(c), [c]);
  const emoji = dotEmoji[c.mode];

  const check = useCallback(() => {
    setResult(parseInt(answer) === c.answer ? "correct" : "incorrect");
  }, [answer, c.answer]);

  const next = useCallback(() => {
    if (idx < challenges.length - 1) { setIdx(idx + 1); setAnswer(""); setResult(null); setShowHint(false); }
    else { setCompleted(true); onComplete(); }
  }, [idx, onComplete]);

  const reset = useCallback(() => { setAnswer(""); setResult(null); setShowHint(false); }, []);

  if (completed) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-10 text-center">
        <div className="mb-4 text-6xl">🎉</div>
        <h3 className="mb-2 text-2xl font-extrabold text-ink">All challenges complete!</h3>
        <p className="text-muted">You can multiply, share and group. Time for the quiz!</p>
      </motion.div>
    );
  }

  return (
    <div>
      <div className="mb-4 flex items-center gap-2">
        {challenges.map((_, i) => (
          <div key={i} className="h-2 flex-1 rounded-full" style={{ backgroundColor: i < idx ? color : i === idx ? `${color}66` : "#e7e3f3" }} />
        ))}
      </div>

      {/* Mode badge */}
      <div className="mb-3 flex items-center gap-2">
        <span className="rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-white" style={{ backgroundColor: color }}>
          {modeLabel[c.mode]}
        </span>
        <span className="text-xs font-semibold text-muted">
          {c.mode === "multiply" ? "Multiplication" : "Division"}
        </span>
      </div>

      <div className="mb-6 rounded-2xl p-5" style={{ backgroundColor: `${color}10` }}>
        <div className="flex items-start gap-3">
          <Lightbulb size={22} className="mt-0.5 shrink-0" style={{ color }} />
          <div className="flex-1">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-bold" style={{ color }}>Challenge {idx + 1} of {challenges.length}</p>
              <ReadAloud text={c.instruction} color={color} />
            </div>
            <p className="mt-1 font-semibold text-ink">{c.instruction}</p>
          </div>
        </div>
      </div>

      {/* Visual: groups of dots */}
      <div className="mb-5 rounded-2xl border-2 border-dashed border-line p-5">
        <p className="mb-3 text-center text-xs font-semibold uppercase tracking-wider text-muted">
          {c.mode === "share" ? `${c.a} ${emoji} shared between ${c.b}` : c.mode === "group" ? `${c.a} ${emoji} in groups of ${c.b}` : `${c.a} groups of ${c.b}`}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {groups.map((count, gi) => (
            <motion.div
              key={gi}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: gi * 0.08, type: "spring", stiffness: 260 }}
              className="rounded-2xl border-2 p-3"
              style={{ borderColor: `${color}35`, backgroundColor: `${color}0a` }}
            >
              <div className="grid grid-cols-3 gap-1" style={{ minWidth: 72 }}>
                {Array.from({ length: count }).map((_, di) => (
                  <motion.span key={di} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: gi * 0.08 + 0.1 + di * 0.03 }} className="text-center text-lg leading-none">
                    {emoji}
                  </motion.span>
                ))}
              </div>
              {(c.mode === "share" || c.mode === "group") && (
                <p className="mt-1.5 text-center text-[11px] font-bold" style={{ color }}>
                  {c.mode === "share" ? `${count}` : `${count}`}
                </p>
              )}
            </motion.div>
          ))}
        </div>
        <p className="mt-4 text-center text-sm text-muted">
          {c.mode === "multiply" && `${c.a} × ${c.b} = ?`}
          {c.mode === "share" && `${c.a} ÷ ${c.b} = ? on each`}
          {c.mode === "group" && `${c.a} ÷ ${c.b} = ? groups`}
        </p>
      </div>

      <input
        type="number" inputMode="numeric" value={answer}
        onChange={(e) => { setAnswer(e.target.value); setResult(null); }}
        placeholder={c.mode === "multiply" ? "How many altogether?" : c.mode === "share" ? "How many on each?" : "How many groups?"}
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
          <button onClick={check} disabled={!answer} className="learn-btn flex-1 text-white" style={{ backgroundColor: color }}><CheckCircle2 size={18} /> Check</button>
        ) : (
          <button onClick={next} className="learn-btn flex-1 bg-emerald-600 text-white"><ArrowRight size={18} /> {idx < challenges.length - 1 ? "Next" : "Finish!"}</button>
        )}
      </div>

      <AnimatePresence>
        {showHint && result !== "correct" && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 rounded-xl border border-[#f0dfb8] bg-[#fdf6ea] p-4">
            <p className="text-sm text-[#6b4a1e]">💡 {c.hint}</p>
          </motion.div>
        )}
        {result === "incorrect" && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-4">
            <p className="text-sm text-rose-700">Not quite — count the groups above again, then try once more. Tap <strong>Hint</strong> for a clue.</p>
          </motion.div>
        )}
        {result === "correct" && (
          <motion.div initial={{ opacity: 0, y: 8, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-5">
            <p className="mb-1 text-lg font-bold text-emerald-800">🎉 Correct!</p>
            <p className="text-sm text-emerald-700">{c.explanation}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
