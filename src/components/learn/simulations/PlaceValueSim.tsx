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
  instruction: string;
  targetNumber: number;
  hint: string;
  successMessage: string;
}

const challenges: Challenge[] = [
  { instruction: "Can you build the number 243?", targetNumber: 243, hint: "You need 2 hundreds, 4 tens and 3 ones.", successMessage: "Fantastic! 243 = 2 hundreds + 4 tens + 3 ones." },
  { instruction: "Now build the number 150!", targetNumber: 150, hint: "You need 1 hundred and 5 tens. No ones needed!", successMessage: "Great job! 150 = 1 hundred + 5 tens + 0 ones." },
  { instruction: "Build the number 307. Notice something special?", targetNumber: 307, hint: "3 hundreds and 7 ones. The tens place is empty — 0 tens!", successMessage: "Well done! 307 has 0 in the tens place — that's perfectly fine." },
  { instruction: "Add one more ten to 290. What happens?", targetNumber: 300, hint: "290 + 10 = 300. Ten tens regroup into 1 hundred!", successMessage: "Amazing! 290 + 10 = 300. Ten tens became 1 more hundred." },
];

const COL = { h: "#6a3cf0", t: "#3647d4", o: "#c2740f" };

function HundredBlock({ x, y, onClick }: { x: number; y: number; onClick?: () => void }) {
  return (
    <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: "spring", stiffness: 300 }} onClick={onClick} style={{ cursor: onClick ? "pointer" : "default" }}>
      <rect x={x} y={y} width={50} height={50} rx={4} fill={COL.h} stroke="#5228d6" strokeWidth={1.5} />
      {[1,2,3,4,5,6,7,8,9].map((i) => <line key={`h${i}`} x1={x + i * 5} y1={y} x2={x + i * 5} y2={y + 50} stroke="#fff" strokeWidth={0.3} opacity={0.4} />)}
      {[1,2,3,4,5,6,7,8,9].map((i) => <line key={`v${i}`} x1={x} y1={y + i * 5} x2={x + 50} y2={y + i * 5} stroke="#fff" strokeWidth={0.3} opacity={0.4} />)}
      <text x={x + 25} y={y + 30} textAnchor="middle" fill="white" fontSize={14} fontWeight="bold">100</text>
    </motion.g>
  );
}
function TenBlock({ x, y, onClick }: { x: number; y: number; onClick?: () => void }) {
  return (
    <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: "spring", stiffness: 300 }} onClick={onClick} style={{ cursor: onClick ? "pointer" : "default" }}>
      <rect x={x} y={y} width={14} height={50} rx={3} fill={COL.t} stroke="#2a37b0" strokeWidth={1.5} />
      {[1,2,3,4,5,6,7,8,9].map((i) => <line key={i} x1={x} y1={y + i * 5} x2={x + 14} y2={y + i * 5} stroke="#fff" strokeWidth={0.3} opacity={0.4} />)}
      <text x={x + 7} y={y + 30} textAnchor="middle" fill="white" fontSize={8} fontWeight="bold">10</text>
    </motion.g>
  );
}
function OneBlock({ x, y, onClick }: { x: number; y: number; onClick?: () => void }) {
  return (
    <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: "spring", stiffness: 300 }} onClick={onClick} style={{ cursor: onClick ? "pointer" : "default" }}>
      <rect x={x} y={y} width={14} height={14} rx={3} fill={COL.o} stroke="#9a5c0b" strokeWidth={1.5} />
      <text x={x + 7} y={y + 11} textAnchor="middle" fill="white" fontSize={7} fontWeight="bold">1</text>
    </motion.g>
  );
}

export default function PlaceValueSim({ onComplete, color }: Props) {
  const [hundreds, setHundreds] = useState(0);
  const [tens, setTens] = useState(0);
  const [ones, setOnes] = useState(0);
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [completed, setCompleted] = useState(false);

  const totalValue = hundreds * 100 + tens * 10 + ones;
  const challenge = challenges[challengeIndex];

  const reset = useCallback(() => {
    setHundreds(0); setTens(0); setOnes(0); setShowHint(false); setShowSuccess(false);
  }, []);

  const checkAnswer = useCallback(() => {
    if (totalValue === challenge.targetNumber) setShowSuccess(true);
  }, [totalValue, challenge]);

  const nextChallenge = useCallback(() => {
    if (challengeIndex < challenges.length - 1) { setChallengeIndex(challengeIndex + 1); reset(); }
    else { setCompleted(true); onComplete(); }
  }, [challengeIndex, reset, onComplete]);

  const addOne = () => { if (ones < 9) setOnes(ones + 1); else { setOnes(0); if (tens < 9) setTens(tens + 1); else { setTens(0); setHundreds(hundreds + 1); } } };
  const addTen = () => { if (tens < 9) setTens(tens + 1); else { setTens(0); setHundreds(hundreds + 1); } };
  const addHundred = () => { if (hundreds < 9) setHundreds(hundreds + 1); };
  const removeOne = () => { if (ones > 0) setOnes(ones - 1); };
  const removeTen = () => { if (tens > 0) setTens(tens - 1); };
  const removeHundred = () => { if (hundreds > 0) setHundreds(hundreds - 1); };

  if (completed) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-10 text-center">
        <div className="mb-4 text-6xl">🎉</div>
        <h3 className="mb-2 text-2xl font-extrabold text-ink">All challenges complete!</h3>
        <p className="text-muted">You&apos;ve mastered hundreds, tens and ones. Time for the quiz!</p>
      </motion.div>
    );
  }

  return (
    <div>
      {/* Progress dots */}
      <div className="mb-4 flex items-center gap-2">
        {challenges.map((_, i) => (
          <div key={i} className="h-2 flex-1 rounded-full" style={{ backgroundColor: i < challengeIndex ? color : i === challengeIndex ? `${color}66` : "#e7e3f3" }} />
        ))}
      </div>

      {/* Instruction */}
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

      {/* Workspace */}
      <div className="mb-4 rounded-2xl border-2 border-dashed border-line p-4">
        <div className="mb-4 text-center">
          <motion.div key={totalValue} initial={{ scale: 1.15 }} animate={{ scale: 1 }} className="inline-block">
            <span className="text-5xl font-extrabold tracking-wider">
              <span style={{ color: COL.h }}>{hundreds}</span>
              <span style={{ color: COL.t }}>{tens}</span>
              <span style={{ color: COL.o }}>{ones}</span>
            </span>
          </motion.div>
          <div className="mt-1 flex justify-center gap-6 text-xs text-muted"><span>Hundreds</span><span>Tens</span><span>Ones</span></div>
        </div>

        <div className="overflow-x-auto">
          <svg viewBox="0 0 500 140" className="mx-auto w-full max-w-[500px]" style={{ minHeight: 140 }}>
            <text x="80" y="15" textAnchor="middle" fill={COL.h} fontSize="12" fontWeight="bold">Hundreds</text>
            <text x="250" y="15" textAnchor="middle" fill={COL.t} fontSize="12" fontWeight="bold">Tens</text>
            <text x="420" y="15" textAnchor="middle" fill={COL.o} fontSize="12" fontWeight="bold">Ones</text>
            <line x1="165" y1="5" x2="165" y2="135" stroke="#e7e3f3" strokeWidth="1" strokeDasharray="4" />
            <line x1="335" y1="5" x2="335" y2="135" stroke="#e7e3f3" strokeWidth="1" strokeDasharray="4" />
            <AnimatePresence>
              {Array.from({ length: hundreds }).map((_, i) => <HundredBlock key={`h-${i}`} x={10 + (i % 3) * 55} y={25 + Math.floor(i / 3) * 55} onClick={removeHundred} />)}
              {Array.from({ length: tens }).map((_, i) => <TenBlock key={`t-${i}`} x={175 + (i % 9) * 17} y={25 + Math.floor(i / 9) * 55} onClick={removeTen} />)}
              {Array.from({ length: ones }).map((_, i) => <OneBlock key={`o-${i}`} x={345 + (i % 5) * 17} y={25 + Math.floor(i / 5) * 17} onClick={removeOne} />)}
            </AnimatePresence>
          </svg>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-sm">
          <span className="rounded-lg px-3 py-1 font-mono font-bold" style={{ backgroundColor: `${COL.h}14`, color: COL.h }}>{hundreds}×100={hundreds * 100}</span>
          <span className="text-line">+</span>
          <span className="rounded-lg px-3 py-1 font-mono font-bold" style={{ backgroundColor: `${COL.t}14`, color: COL.t }}>{tens}×10={tens * 10}</span>
          <span className="text-line">+</span>
          <span className="rounded-lg px-3 py-1 font-mono font-bold" style={{ backgroundColor: `${COL.o}14`, color: COL.o }}>{ones}×1={ones}</span>
          <span className="text-line">=</span>
          <span className="rounded-lg bg-mist px-3 py-1 font-mono font-bold text-ink">{totalValue}</span>
        </div>
      </div>

      {/* +/- controls */}
      <div className="mb-4 grid grid-cols-3 gap-3">
        {[
          { label: "Hundred", add: addHundred, remove: removeHundred, disabled: hundreds === 0, c: COL.h },
          { label: "Ten", add: addTen, remove: removeTen, disabled: tens === 0, c: COL.t },
          { label: "One", add: addOne, remove: removeOne, disabled: ones === 0, c: COL.o },
        ].map((ctl) => (
          <div key={ctl.label} className="flex flex-col gap-2">
            <button onClick={ctl.add} className="learn-btn text-white" style={{ backgroundColor: ctl.c }}>+ {ctl.label}</button>
            <button onClick={ctl.remove} disabled={ctl.disabled} className="learn-btn border-2" style={{ borderColor: `${ctl.c}40`, color: ctl.c }}>− {ctl.label}</button>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-3">
        <button onClick={reset} className="learn-btn border-2 border-line text-muted"><RotateCcw size={18} /> Reset</button>
        {!showHint && !showSuccess && (
          <button onClick={() => setShowHint(true)} className="learn-btn border border-[#f0dfb8] bg-[#fdf6ea] text-[#6b4a1e]"><Lightbulb size={17} /> Hint</button>
        )}
        {!showSuccess ? (
          <button onClick={checkAnswer} className="learn-btn flex-1 text-white" style={{ backgroundColor: color }}><CheckCircle2 size={18} /> Check answer</button>
        ) : (
          <button onClick={nextChallenge} className="learn-btn flex-1 bg-emerald-600 text-white"><ArrowRight size={18} /> {challengeIndex < challenges.length - 1 ? "Next challenge" : "Finish!"}</button>
        )}
      </div>

      <AnimatePresence>
        {showHint && !showSuccess && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 rounded-xl border border-[#f0dfb8] bg-[#fdf6ea] p-4">
            <p className="text-sm text-[#6b4a1e]">💡 {challenge.hint}</p>
          </motion.div>
        )}
        {showSuccess && (
          <motion.div initial={{ opacity: 0, y: 8, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-5">
            <p className="mb-1 text-lg font-bold text-emerald-800">🎉 Correct!</p>
            <p className="text-sm text-emerald-700">{challenge.successMessage}</p>
          </motion.div>
        )}
        {!showSuccess && totalValue > 0 && totalValue !== challenge.targetNumber && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 text-center text-sm text-muted">
            Your number: {totalValue} — Target: {challenge.targetNumber}{totalValue < challenge.targetNumber ? " (need more!)" : " (too many!)"}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
