'use client';

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, ArrowRight, CheckCircle2, Lightbulb } from "lucide-react";
import ReadAloud from "../ReadAloud";

interface Props {
  onComplete: () => void;
  color: string;
}

interface Challenge {
  type: "number-pattern" | "shape-pattern" | "odd-one-out" | "logic-puzzle";
  instruction: string;
  hint: string;
  successMessage: string;
  correctAnswer: string;
  options: string[];
  display: string[];
  displayType: "numbers" | "shapes";
}

type ShapeType = "circle" | "triangle" | "square" | "star";
const shapeColors: Record<ShapeType, string> = {
  circle: "#db2777",
  triangle: "#0f766e",
  square: "#6a3cf0",
  star: "#c2740f",
};

const challenges: Challenge[] = [
  { type: "number-pattern", instruction: "What number comes next? Look at how the numbers change.", hint: "Each number goes up by the same amount. How much is added?", successMessage: "The pattern adds 3 each time: 2, 5, 8, 11, 14!", correctAnswer: "14", options: ["12", "13", "14", "15"], display: ["2", "5", "8", "11", "?"], displayType: "numbers" },
  { type: "shape-pattern", instruction: "Which shape comes next in the pattern?", hint: "The pattern repeats: circle, triangle, square, over and over.", successMessage: "The pattern ⭕🔺⬜ repeats, so a circle comes next!", correctAnswer: "Circle", options: ["Circle", "Triangle", "Square", "Star"], display: ["circle", "triangle", "square", "circle", "triangle", "square", "?"], displayType: "shapes" },
  { type: "odd-one-out", instruction: "Which number does NOT belong in this pattern?", hint: "The pattern counts down by 2. Which number breaks the rule?", successMessage: "Counting down by 2 gives 20, 18, 16, 14, 12, 10 — so 15 doesn't fit!", correctAnswer: "15", options: ["18", "15", "14", "10"], display: ["20", "18", "16", "15", "14", "12", "10"], displayType: "numbers" },
  { type: "number-pattern", instruction: "Study the pattern. What number comes next?", hint: "The jump grows: +1, then +2, then +3, then +4…", successMessage: "The jumps grow by 1 each time, so after 7 comes 11!", correctAnswer: "11", options: ["9", "10", "11", "12"], display: ["1", "2", "4", "7", "?"], displayType: "numbers" },
  { type: "logic-puzzle", instruction: "Emma is 3. Anna is 6. Peter is older than Emma but younger than Anna. How old could Peter be?", hint: "Peter must be more than 3 but less than 6.", successMessage: "Peter is between 3 and 6, so he could be 4 (or 5). The answer is 4!", correctAnswer: "4 years old", options: ["2 years old", "3 years old", "4 years old", "6 years old"], display: ["Emma: 3", "Anna: 6", "Peter: ?"], displayType: "numbers" },
];

function ShapeIcon({ shape, size, x, y }: { shape: string; size: number; x: number; y: number }) {
  const half = size / 2;
  const color = shapeColors[shape as ShapeType] || "#8a85a3";
  switch (shape) {
    case "circle": return <circle cx={x + half} cy={y + half} r={half * 0.85} fill={color} stroke="#fff" strokeWidth={2} />;
    case "triangle": return <polygon points={`${x + half},${y + 3} ${x + 3},${y + size - 3} ${x + size - 3},${y + size - 3}`} fill={color} stroke="#fff" strokeWidth={2} />;
    case "square": return <rect x={x + 4} y={y + 4} width={size - 8} height={size - 8} fill={color} stroke="#fff" strokeWidth={2} rx={2} />;
    case "star": {
      const pts = Array.from({ length: 10 }, (_, i) => {
        const angle = (i * 36 - 90) * (Math.PI / 180);
        const r = i % 2 === 0 ? half * 0.85 : half * 0.4;
        return `${x + half + r * Math.cos(angle)},${y + half + r * Math.sin(angle)}`;
      }).join(" ");
      return <polygon points={pts} fill={color} stroke="#fff" strokeWidth={2} />;
    }
    default: return <circle cx={x + half} cy={y + half} r={half * 0.85} fill="#ccc" />;
  }
}

export default function PatternsSim({ onComplete, color }: Props) {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState("");
  const [answered, setAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [completed, setCompleted] = useState(false);

  const c = challenges[idx];
  const isCorrect = selected === c.correctAnswer;

  const reset = useCallback(() => { setSelected(""); setAnswered(false); setShowHint(false); }, []);
  const check = useCallback(() => { if (selected) setAnswered(true); }, [selected]);
  const next = useCallback(() => {
    if (idx < challenges.length - 1) { setIdx(idx + 1); reset(); }
    else { setCompleted(true); onComplete(); }
  }, [idx, reset, onComplete]);

  if (completed) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-10 text-center">
        <div className="mb-4 text-6xl">🎉</div>
        <h3 className="mb-2 text-2xl font-extrabold text-ink">All challenges complete!</h3>
        <p className="text-muted">You&apos;re a pattern and logic detective. Time for the quiz!</p>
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

      {/* Pattern display */}
      <div className="mb-4 rounded-2xl border-2 border-dashed border-line p-4">
        <div className="overflow-x-auto">
          {c.displayType === "shapes" ? (
            <svg viewBox="0 0 500 80" className="mx-auto w-full max-w-[500px]" style={{ minHeight: 80 }}>
              {c.display.map((item, i) => {
                const x = 15 + i * 68;
                if (item === "?") {
                  return (
                    <g key={i}>
                      <rect x={x} y={10} width={55} height={55} rx={12} fill="#f6f4fc" stroke="#d9d3ee" strokeWidth={2} strokeDasharray="6 3" />
                      <text x={x + 27.5} y={45} textAnchor="middle" fill="#8a85a3" fontSize="24" fontWeight="bold">?</text>
                    </g>
                  );
                }
                return (
                  <motion.g key={i} initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: i * 0.1 }}>
                    <ShapeIcon shape={item} size={55} x={x} y={10} />
                  </motion.g>
                );
              })}
            </svg>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-2 py-4">
              {c.display.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex h-[52px] min-w-[52px] items-center justify-center rounded-xl px-3 text-xl font-bold"
                  style={
                    item === "?"
                      ? { backgroundColor: "#f6f4fc", border: "2px dashed #d9d3ee", color: "#8a85a3" }
                      : c.type === "odd-one-out" && answered && item === c.correctAnswer
                      ? { backgroundColor: "#fff1f2", border: "2px solid #fb7185", color: "#be123c" }
                      : { backgroundColor: `${color}12`, border: `2px solid ${color}33`, color }
                  }
                >
                  {item}
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {c.type === "number-pattern" && !answered && (
          <div className="mt-2 flex items-center justify-center gap-6 text-xs">
            {c.display.slice(0, -1).map((_, i) => {
              if (i >= c.display.length - 2) return null;
              const a = parseInt(c.display[i]); const b = parseInt(c.display[i + 1]);
              if (isNaN(a) || isNaN(b)) return null;
              return <span key={i} className="rounded-full px-2 py-0.5 font-medium" style={{ backgroundColor: `${color}12`, color }}>+{b - a}</span>;
            })}
          </div>
        )}
      </div>

      {/* Options */}
      <div className="mb-4 grid grid-cols-2 gap-3">
        {c.options.map((opt) => {
          const picked = selected === opt;
          const showRight = answered && opt === c.correctAnswer;
          const showWrong = answered && picked && !isCorrect;
          return (
            <motion.button
              key={opt}
              whileTap={!answered ? { scale: 0.95 } : {}}
              onClick={() => { if (!answered) setSelected(opt); }}
              disabled={answered}
              className="learn-btn border-2 text-lg"
              style={{
                borderColor: showRight ? "#10b981" : showWrong ? "#e11d48" : picked ? color : "#e7e3f3",
                backgroundColor: showRight ? "#ecfdf5" : showWrong ? "#fff1f2" : picked ? `${color}0f` : "#fff",
                color: showRight ? "#047857" : showWrong ? "#be123c" : picked ? color : "#1b1238",
              }}
            >
              {showRight ? "✓ " : showWrong ? "✗ " : ""}{opt}
            </motion.button>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-3">
        <button onClick={reset} className="learn-btn border-2 border-line text-muted"><RotateCcw size={18} /> Reset</button>
        {!showHint && !answered && (
          <button onClick={() => setShowHint(true)} className="learn-btn border border-[#f0dfb8] bg-[#fdf6ea] text-[#6b4a1e]"><Lightbulb size={17} /> Hint</button>
        )}
        {!answered ? (
          <button onClick={check} disabled={!selected} className="learn-btn flex-1 text-white" style={{ backgroundColor: color }}><CheckCircle2 size={18} /> Check answer</button>
        ) : (
          <button onClick={next} className="learn-btn flex-1 bg-emerald-600 text-white"><ArrowRight size={18} /> {idx < challenges.length - 1 ? "Next challenge" : "Finish!"}</button>
        )}
      </div>

      <AnimatePresence>
        {showHint && !answered && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 rounded-xl border border-[#f0dfb8] bg-[#fdf6ea] p-4">
            <p className="text-sm text-[#6b4a1e]">💡 {c.hint}</p>
          </motion.div>
        )}
        {answered && isCorrect && (
          <motion.div initial={{ opacity: 0, y: 8, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-5">
            <p className="mb-1 text-lg font-bold text-emerald-800">🎉 Correct!</p>
            <p className="text-sm text-emerald-700">{c.successMessage}</p>
          </motion.div>
        )}
        {answered && !isCorrect && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-5">
            <p className="mb-1 text-lg font-bold text-rose-700">Let&apos;s look again</p>
            <p className="text-sm text-rose-700">The answer is <strong>{c.correctAnswer}</strong>. {c.successMessage}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
