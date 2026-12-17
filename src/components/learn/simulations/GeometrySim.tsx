'use client';

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, ArrowRight, CheckCircle2, Lightbulb } from "lucide-react";
import ReadAloud from "../ReadAloud";

interface Props {
  onComplete: () => void;
  color: string;
}

type Kind = "pick-2d" | "pick-solid" | "count";

interface Challenge {
  kind: Kind;
  instruction: string;
  hint: string;
  explanation: string;
  correct: string;
  /** For pick challenges: the shape keys shown as tappable tiles. */
  shapes?: string[];
  /** For count challenges: the option buttons. */
  options?: string[];
}

const challenges: Challenge[] = [
  { kind: "pick-2d", instruction: "Tap the shape that has exactly 3 sides.", hint: "A 3-sided shape is called a triangle.", explanation: "A triangle has 3 straight sides and 3 corners.", correct: "triangle", shapes: ["square", "triangle", "circle", "hexagon"] },
  { kind: "count", instruction: "How many sides does this hexagon have?", hint: "Count each straight edge around the shape.", explanation: "A hexagon has 6 sides. 'Hex' means six!", correct: "6", options: ["5", "6", "7", "8"] },
  { kind: "count", instruction: "How many triangles can you find in this figure?", hint: "Count the small ones, then look for the big one they make together.", explanation: "4 small triangles + 1 big triangle = 5 triangles altogether.", correct: "5", options: ["3", "4", "5", "6"] },
  { kind: "pick-2d", instruction: "Tap the shape that has NO corners.", hint: "A round shape has no straight sides and no corners.", explanation: "A circle is perfectly round — no sides and no corners.", correct: "circle", shapes: ["triangle", "square", "circle", "pentagon"] },
  { kind: "pick-solid", instruction: "Tap the solid shape that is like a ball (a sphere).", hint: "A sphere is round all over, like a football.", explanation: "A sphere is round everywhere — no flat faces, no edges, no corners.", correct: "sphere", shapes: ["cube", "cone", "cylinder", "sphere"] },
  { kind: "pick-solid", instruction: "Tap the cube.", hint: "A cube is a box with 6 square faces, like a dice.", explanation: "A cube has 6 flat square faces, 12 edges and 8 corners.", correct: "cube", shapes: ["sphere", "cube", "cone", "cylinder"] },
];

/* ---- 2D shapes (viewBox 0 0 60 60) ---- */
function Shape2D({ shape, fill }: { shape: string; fill: string }) {
  switch (shape) {
    case "circle": return <circle cx={30} cy={30} r={24} fill={fill} />;
    case "triangle": return <polygon points="30,6 54,52 6,52" fill={fill} />;
    case "square": return <rect x={8} y={8} width={44} height={44} rx={3} fill={fill} />;
    case "rectangle": return <rect x={4} y={16} width={52} height={28} rx={3} fill={fill} />;
    case "pentagon": return <polygon points="30,5 55,24 45,54 15,54 5,24" fill={fill} />;
    case "hexagon": return <polygon points="16,8 44,8 56,30 44,52 16,52 4,30" fill={fill} />;
    default: return <circle cx={30} cy={30} r={22} fill={fill} />;
  }
}

/* ---- Solid shapes (schematic, viewBox 0 0 60 60) ---- */
function Solid({ shape, fill }: { shape: string; fill: string }) {
  const dark = fill;
  const light = `${fill}cc`;
  const lighter = `${fill}99`;
  switch (shape) {
    case "cube":
      return (
        <g>
          <polygon points="12,18 30,8 48,18 30,28" fill={lighter} />
          <polygon points="12,18 30,28 30,50 12,40" fill={dark} />
          <polygon points="48,18 30,28 30,50 48,40" fill={light} />
        </g>
      );
    case "cuboid":
      return (
        <g>
          <polygon points="8,20 28,12 52,20 32,28" fill={lighter} />
          <polygon points="8,20 32,28 32,48 8,40" fill={dark} />
          <polygon points="52,20 32,28 32,48 52,40" fill={light} />
        </g>
      );
    case "cone":
      return (
        <g>
          <polygon points="30,6 46,46 14,46" fill={light} />
          <ellipse cx={30} cy={46} rx={16} ry={6} fill={dark} />
        </g>
      );
    case "cylinder":
      return (
        <g>
          <rect x={16} y={14} width={28} height={32} fill={light} />
          <ellipse cx={30} cy={46} rx={14} ry={5} fill={dark} />
          <ellipse cx={30} cy={14} rx={14} ry={5} fill={lighter} />
        </g>
      );
    case "sphere":
      return (
        <g>
          <circle cx={30} cy={30} r={22} fill={dark} />
          <circle cx={23} cy={23} r={7} fill="#ffffff" opacity={0.45} />
        </g>
      );
    default:
      return <circle cx={30} cy={30} r={22} fill={fill} />;
  }
}

/* Big triangle split into 4 small triangles (5 total) */
function TriangleFigure({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 120 110" className="mx-auto h-28">
      {/* small triangles */}
      <polygon points="60,10 35,55 85,55" fill={`${color}cc`} stroke="#fff" strokeWidth={1.5} />
      <polygon points="35,55 10,100 60,100" fill={`${color}99`} stroke="#fff" strokeWidth={1.5} />
      <polygon points="85,55 60,100 110,100" fill={`${color}99`} stroke="#fff" strokeWidth={1.5} />
      <polygon points="35,55 85,55 60,100" fill={`${color}66`} stroke="#fff" strokeWidth={1.5} />
    </svg>
  );
}

export default function GeometrySim({ onComplete, color }: Props) {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string>("");
  const [answered, setAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [completed, setCompleted] = useState(false);

  const c = challenges[idx];
  const isCorrect = selected === c.correct;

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
        <p className="text-muted">You can name shapes, count sides and spot solids. Time for the quiz!</p>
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

      {/* Stage */}
      <div className="mb-5 rounded-2xl border-2 border-dashed border-line p-5">
        {c.kind === "count" && c.correct === "5" ? (
          <TriangleFigure color={color} />
        ) : c.kind === "count" ? (
          <svg viewBox="0 0 60 60" className="mx-auto h-28"><Shape2D shape="hexagon" fill={color} /></svg>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {c.shapes!.map((shape) => {
              const picked = selected === shape;
              const showRight = answered && shape === c.correct;
              const showWrong = answered && picked && !isCorrect;
              return (
                <motion.button
                  key={shape}
                  whileTap={!answered ? { scale: 0.95 } : {}}
                  onClick={() => { if (!answered) setSelected(shape); }}
                  disabled={answered}
                  aria-label={shape}
                  className="grid aspect-square place-items-center rounded-2xl border-2 bg-white transition-colors"
                  style={{
                    borderColor: showRight ? "#10b981" : showWrong ? "#e11d48" : picked ? color : "#e7e3f3",
                    backgroundColor: showRight ? "#ecfdf5" : showWrong ? "#fff1f2" : picked ? `${color}0f` : "#fff",
                  }}
                >
                  <svg viewBox="0 0 60 60" className="h-16 w-16">
                    {c.kind === "pick-solid" ? <Solid shape={shape} fill={color} /> : <Shape2D shape={shape} fill={color} />}
                  </svg>
                </motion.button>
              );
            })}
          </div>
        )}
      </div>

      {/* Options for count challenges */}
      {c.kind === "count" && (
        <div className="mb-4 grid grid-cols-4 gap-3">
          {c.options!.map((opt) => {
            const picked = selected === opt;
            const showRight = answered && opt === c.correct;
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
                {opt}
              </motion.button>
            );
          })}
        </div>
      )}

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
            <p className="text-sm text-emerald-700">{c.explanation}</p>
          </motion.div>
        )}
        {answered && !isCorrect && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-5">
            <p className="mb-1 text-lg font-bold text-rose-700">Let&apos;s look again</p>
            <p className="text-sm text-rose-700">{c.explanation}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
