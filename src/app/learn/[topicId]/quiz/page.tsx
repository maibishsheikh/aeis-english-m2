'use client';

import { useState, useCallback } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, CheckCircle2, XCircle, Lightbulb, RefreshCw } from "lucide-react";
import { topics, questions as allQuestions, type QuizResult } from "@/data/learn";
import { useProgress } from "@/hooks/useProgress";
import ProgressBar from "@/components/learn/ProgressBar";
import ReadAloud from "@/components/learn/ReadAloud";

const norm = (s: string) => s.trim().toLowerCase();

export default function QuizPage() {
  const params = useParams<{ topicId: string }>();
  const { saveQuizResult } = useProgress();
  const topic = topics.find((t) => t.id === params.topicId);
  const qs = allQuestions.filter((q) => q.topicId === params.topicId);

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState("");
  const [wrongOnce, setWrongOnce] = useState(false);
  const [wrongPicks, setWrongPicks] = useState<string[]>([]);
  const [revealed, setRevealed] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [results, setResults] = useState<QuizResult["results"]>([]);
  const [finished, setFinished] = useState(false);

  const restart = () => {
    setIndex(0); setSelected(""); setWrongOnce(false); setWrongPicks([]);
    setRevealed(false); setShowHint(false); setResults([]); setFinished(false);
  };

  const question = qs[index];
  const isCorrect = question ? norm(selected) === norm(question.correctAnswer) : false;

  const check = useCallback(() => {
    if (!selected || revealed) return;
    if (norm(selected) === norm(question.correctAnswer)) {
      setResults((prev) => [...prev, {
        questionId: question.id, isCorrect: !wrongOnce, solvedOnRetry: wrongOnce,
        correctAnswer: question.correctAnswer, explanation: question.explanation, studentAnswer: selected,
      }]);
      setRevealed(true);
    } else {
      setWrongPicks((p) => (p.includes(selected) ? p : [...p, selected]));
      if (!wrongOnce) {
        setWrongOnce(true);
        setShowHint(true);
      } else {
        setResults((prev) => [...prev, {
          questionId: question.id, isCorrect: false, solvedOnRetry: false,
          correctAnswer: question.correctAnswer, explanation: question.explanation, studentAnswer: selected,
        }]);
        setRevealed(true);
      }
    }
  }, [selected, revealed, question, wrongOnce]);

  const next = useCallback(() => {
    if (index < qs.length - 1) {
      setIndex(index + 1); setSelected(""); setWrongOnce(false); setWrongPicks([]); setRevealed(false); setShowHint(false);
    } else {
      const correct = results.filter((r) => r.isCorrect).length;
      const total = results.length;
      saveQuizResult({
        topicId: params.topicId, correct, total,
        percentage: Math.round((correct / total) * 100),
        date: new Date().toISOString(), results,
      });
      setFinished(true);
    }
  }, [index, qs.length, results, saveQuizResult, params.topicId]);

  if (!topic || qs.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="text-lg text-muted">Quiz not found.</p>
        <Link href="/learn" className="mt-4 inline-block rounded-full bg-royal px-6 py-2.5 font-semibold text-white">Back to all modules</Link>
      </div>
    );
  }

  /* ---------- Results screen ---------- */
  if (finished) {
    const correct = results.filter((r) => r.isCorrect).length;
    const retried = results.filter((r) => r.solvedOnRetry).length;
    const total = results.length;
    const pct = Math.round((correct / total) * 100);
    const grade =
      pct >= 80 ? { emoji: "🌟", text: "Excellent!", color: "#10b981" } :
      pct >= 60 ? { emoji: "👍", text: "Good job!", color: "#e9a23b" } :
      pct >= 40 ? { emoji: "💪", text: "Keep practising!", color: "#f97316" } :
      { emoji: "📚", text: "Let's review together", color: "#ef4444" };

    return (
      <div className="mx-auto max-w-2xl">
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="learn-card p-8 text-center">
          <div className="mb-3 text-6xl">{grade.emoji}</div>
          <h1 className="mb-1 text-3xl font-extrabold text-ink">{grade.text}</h1>
          <p className="mb-6 text-muted">You finished the {topic.title} quiz</p>

          <div className="relative mx-auto mb-6 size-32">
            <svg viewBox="0 0 100 100" className="size-full -rotate-90">
              <circle cx="50" cy="50" r="42" fill="none" stroke="#efe9ff" strokeWidth="8" />
              <motion.circle cx="50" cy="50" r="42" fill="none" stroke={grade.color} strokeWidth="8" strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 42}
                initial={{ strokeDashoffset: 2 * Math.PI * 42 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 42 * (1 - pct / 100) }}
                transition={{ duration: 1.3, ease: "easeOut" }} />
            </svg>
            <div className="absolute inset-0 grid place-items-center">
              <span className="text-3xl font-extrabold" style={{ color: grade.color }}>{pct}%</span>
            </div>
          </div>

          <div className="mb-6 grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-emerald-50 p-3"><p className="text-2xl font-extrabold text-emerald-600">{correct}</p><p className="text-xs text-emerald-500">First try</p></div>
            <div className="rounded-xl bg-amber-50 p-3"><p className="text-2xl font-extrabold text-amber-600">{retried}</p><p className="text-xs text-amber-500">On retry</p></div>
            <div className="rounded-xl bg-lavender-soft p-3"><p className="text-2xl font-extrabold text-royal">{total}</p><p className="text-xs text-royal/70">Questions</p></div>
          </div>

          <div className="mb-6 text-left">
            <h2 className="mb-3 text-lg font-bold text-ink">Question review</h2>
            <div className="space-y-3">
              {results.map((r, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
                  className={`rounded-xl border p-4 ${r.isCorrect ? "border-emerald-200 bg-emerald-50" : r.solvedOnRetry ? "border-amber-200 bg-amber-50" : "border-rose-200 bg-rose-50"}`}>
                  <div className="flex items-start gap-2">
                    {r.isCorrect || r.solvedOnRetry
                      ? <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-500" />
                      : <XCircle size={18} className="mt-0.5 shrink-0 text-rose-500" />}
                    <div>
                      <p className="text-sm font-bold text-ink">Q{i + 1}: {qs[i]?.question}</p>
                      {!r.isCorrect && !r.solvedOnRetry && (
                        <p className="mt-1 text-xs text-rose-600">Your answer: {r.studentAnswer} — Correct: {r.correctAnswer}</p>
                      )}
                      {r.solvedOnRetry && <p className="mt-1 text-xs text-amber-600">Solved on a second try — nice persistence!</p>}
                      <p className="mt-1 text-xs text-muted">{r.explanation}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button onClick={restart} className="learn-btn flex-1 border-2" style={{ borderColor: topic.color, color: topic.color }}><RefreshCw size={17} /> Retry quiz</button>
            <Link href="/learn" className="learn-btn flex-1 text-white" style={{ backgroundColor: topic.color }}>All modules</Link>
          </div>
        </motion.div>
      </div>
    );
  }

  /* ---------- Question screen ---------- */
  const isChoice = question.type === "multiple-choice" || question.type === "fill-in-blank";

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-4">
        <div className="mb-2 flex items-center justify-between">
          <h1 className="text-xl font-extrabold text-ink">{topic.title} quiz</h1>
          <span className="text-sm font-semibold text-muted">{index + 1} / {qs.length}</span>
        </div>
        <ProgressBar value={index + (revealed ? 1 : 0)} max={qs.length} color={topic.color} height={6} />
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={index} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} className="learn-card mb-4 p-6">
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className={`rounded-full px-3 py-1 text-xs font-bold ${
              question.difficulty === "easy" ? "bg-emerald-100 text-emerald-700" :
              question.difficulty === "medium" ? "bg-amber-100 text-amber-700" : "bg-rose-100 text-rose-700"}`}>
              {question.difficulty[0].toUpperCase() + question.difficulty.slice(1)}
            </span>
            <ReadAloud text={question.question} color={topic.color} />
          </div>

          <h2 className="mb-6 text-lg font-bold text-ink">{question.question}</h2>

          {isChoice ? (
            <div className="space-y-3">
              {question.options?.map((opt, i) => {
                const picked = selected === opt;
                const isWrongPick = wrongPicks.includes(opt);
                const showAsCorrect = revealed && opt === question.correctAnswer;
                const disabled = revealed || isWrongPick;
                return (
                  <motion.button
                    key={opt}
                    whileTap={!disabled ? { scale: 0.98 } : {}}
                    onClick={() => { if (!disabled) setSelected(opt); }}
                    disabled={disabled}
                    className="flex w-full items-center gap-3 rounded-xl border-2 p-4 text-left font-medium transition-colors"
                    style={{
                      borderColor: showAsCorrect ? "#10b981" : isWrongPick ? "#fb7185" : picked ? topic.color : "#e7e3f3",
                      backgroundColor: showAsCorrect ? "#ecfdf5" : isWrongPick ? "#fff1f2" : picked ? `${topic.color}0f` : "#fff",
                      color: showAsCorrect ? "#047857" : isWrongPick ? "#be123c" : picked ? topic.color : "#1b1238",
                      opacity: isWrongPick && !revealed ? 0.6 : 1,
                    }}
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-full border-2 text-sm font-bold"
                      style={{
                        borderColor: showAsCorrect ? "#10b981" : isWrongPick ? "#fb7185" : picked ? topic.color : "#d9d3ee",
                        backgroundColor: showAsCorrect ? "#10b981" : isWrongPick ? "#fb7185" : picked ? topic.color : "transparent",
                        color: showAsCorrect || isWrongPick || picked ? "#fff" : "#8a85a3",
                      }}>
                      {showAsCorrect ? "✓" : isWrongPick ? "✗" : String.fromCharCode(65 + i)}
                    </span>
                    {opt}
                  </motion.button>
                );
              })}
            </div>
          ) : (
            <div>
              <input
                type="number" inputMode="numeric" value={selected}
                onChange={(e) => { if (!revealed) setSelected(e.target.value); }}
                disabled={revealed}
                placeholder="Type your answer…"
                className="w-full rounded-xl border-2 px-5 py-4 text-center font-mono text-2xl font-bold focus:outline-none"
                style={{ borderColor: revealed ? (isCorrect ? "#10b981" : "#fb7185") : "#e7e3f3" }}
                onKeyDown={(e) => { if (e.key === "Enter") check(); }}
              />
              {revealed && !isCorrect && (
                <p className="mt-2 text-center text-sm text-rose-600">Correct answer: <span className="font-bold">{question.correctAnswer}</span></p>
              )}
            </div>
          )}

          <AnimatePresence>
            {revealed && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                className={`mt-5 rounded-xl border p-4 ${isCorrect ? "border-emerald-200 bg-emerald-50" : "border-amber-200 bg-amber-50"}`}>
                <p className={`mb-1 text-sm font-bold ${isCorrect ? "text-emerald-700" : "text-amber-700"}`}>
                  {isCorrect ? (wrongOnce ? "🎉 Got it on the retry!" : "🎉 Correct!") : "💡 Here's how it works:"}
                </p>
                <p className={`text-sm ${isCorrect ? "text-emerald-600" : "text-amber-700"}`}>{question.explanation}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <div className="flex flex-wrap gap-3">
        {!revealed && question.hint && !showHint && (
          <button onClick={() => setShowHint(true)} className="learn-btn border border-[#f0dfb8] bg-[#fdf6ea] text-[#6b4a1e]"><Lightbulb size={17} /> Hint</button>
        )}
        {!revealed ? (
          <button onClick={check} disabled={!selected} className="learn-btn flex-1 text-white" style={{ backgroundColor: topic.color }}>
            <CheckCircle2 size={18} /> {wrongOnce ? "Try again" : "Check answer"}
          </button>
        ) : (
          <button onClick={next} className="learn-btn flex-1 text-white" style={{ backgroundColor: topic.color }}>
            {index < qs.length - 1 ? <>Next question <ChevronRight size={18} /></> : <>See results 🏆</>}
          </button>
        )}
      </div>

      <AnimatePresence>
        {showHint && !revealed && question.hint && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="mt-4 rounded-xl border border-[#f0dfb8] bg-[#fdf6ea] p-4">
            <p className="text-sm text-[#6b4a1e]">
              {wrongOnce && <span className="font-bold">Not quite — try once more. </span>}💡 {question.hint}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
