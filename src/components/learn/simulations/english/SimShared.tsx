'use client';

import type { ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, Lightbulb, RotateCcw } from "lucide-react";
import ReadAloud from "../../ReadAloud";

export interface SimProps {
  onComplete: () => void;
  color: string;
}

export function SimProgress({ total, current, color }: { total: number; current: number; color: string }) {
  return (
    <div className="mb-4 flex items-center gap-2">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className="h-2 flex-1 rounded-full transition-colors"
          style={{ backgroundColor: i < current ? color : i === current ? `${color}66` : "#e7e3f3" }}
        />
      ))}
    </div>
  );
}

export function SimPrompt({
  index,
  total,
  instruction,
  readText,
  color,
}: {
  index: number;
  total: number;
  instruction: string;
  readText?: string;
  color: string;
}) {
  return (
    <div className="mb-6 rounded-2xl p-5" style={{ backgroundColor: `${color}10` }}>
      <div className="flex items-start gap-3">
        <Lightbulb size={22} className="mt-0.5 shrink-0" style={{ color }} />
        <div className="flex-1">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-bold" style={{ color }}>
              Challenge {index + 1} of {total}
            </p>
            <ReadAloud text={readText ?? instruction} color={color} />
          </div>
          <p className="mt-1 font-semibold text-ink">{instruction}</p>
        </div>
      </div>
    </div>
  );
}

export function SimActions({
  canCheck,
  answered,
  isLast,
  showHint,
  hasHint = true,
  color,
  onReset,
  onHint,
  onCheck,
  onNext,
  checkLabel = "Check answer",
}: {
  canCheck: boolean;
  answered: boolean;
  isLast: boolean;
  showHint: boolean;
  hasHint?: boolean;
  color: string;
  onReset: () => void;
  onHint: () => void;
  onCheck: () => void;
  onNext: () => void;
  checkLabel?: string;
}) {
  return (
    <div className="flex flex-wrap gap-3">
      <button type="button" onClick={onReset} className="learn-btn border-2 border-line text-muted">
        <RotateCcw size={18} /> Reset
      </button>
      {hasHint && !showHint && !answered && (
        <button
          type="button"
          onClick={onHint}
          className="learn-btn border border-[#f0dfb8] bg-[#fdf6ea] text-[#6b4a1e]"
        >
          <Lightbulb size={17} /> Hint
        </button>
      )}
      {!answered ? (
        <button
          type="button"
          onClick={onCheck}
          disabled={!canCheck}
          className="learn-btn flex-1 text-white"
          style={{ backgroundColor: color }}
        >
          <CheckCircle2 size={18} /> {checkLabel}
        </button>
      ) : (
        <button type="button" onClick={onNext} className="learn-btn flex-1 bg-emerald-600 text-white">
          <ArrowRight size={18} /> {isLast ? "Finish!" : "Next challenge"}
        </button>
      )}
    </div>
  );
}

export function SimFeedback({
  showHint,
  answered,
  isCorrect,
  hint,
  successMessage,
  retryMessage,
}: {
  showHint: boolean;
  answered: boolean;
  isCorrect: boolean;
  hint: string;
  successMessage: string;
  retryMessage: ReactNode;
}) {
  return (
    <AnimatePresence>
      {showHint && !answered && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mt-4 rounded-xl border border-[#f0dfb8] bg-[#fdf6ea] p-4"
        >
          <p className="text-sm text-[#6b4a1e]">💡 {hint}</p>
        </motion.div>
      )}
      {answered && isCorrect && (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0 }}
          className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-5"
        >
          <p className="mb-1 text-lg font-bold text-emerald-800">🎉 Well done!</p>
          <p className="text-sm text-emerald-700">{successMessage}</p>
        </motion.div>
      )}
      {answered && !isCorrect && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-5"
        >
          <p className="mb-1 text-lg font-bold text-rose-700">Let&apos;s look closely</p>
          <div className="text-sm text-rose-700">{retryMessage}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function SimComplete({ title, message }: { title: string; message: string }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-10 text-center">
      <div className="mb-4 text-6xl">🎉</div>
      <h3 className="mb-2 text-2xl font-extrabold text-ink">{title}</h3>
      <p className="text-muted">{message}</p>
    </motion.div>
  );
}
