'use client';

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { TrendingUp, Award, Star, Info, RotateCcw, Calculator, Languages } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import TopicCard from "@/components/learn/TopicCard";
import ProgressBar from "@/components/learn/ProgressBar";
import { topics, topicsBySubject, subjectMeta, type Subject } from "@/data/learn";
import { useProgress } from "@/hooks/useProgress";

const subjects: { key: Subject; icon: typeof Calculator }[] = [
  { key: "maths", icon: Calculator },
  { key: "english", icon: Languages },
];

/**
 * Reads the ?subject= URL param and sets the active tab accordingly.
 * Lives in its own component so it can be wrapped in a <Suspense>
 * boundary (useSearchParams requires one in app-router pages).
 */
function SubjectFromUrl({ onSubject }: { onSubject: (s: Subject) => void }) {
  const searchParams = useSearchParams();
  useEffect(() => {
    const s = searchParams.get("subject");
    if (s === "english" || s === "maths") onSubject(s);
  }, [searchParams, onSubject]);
  return null;
}

export default function LearnDashboard() {
  const [active, setActive] = useState<Subject>("maths");
  const {
    getTopicBestScore, getTopicAttempts, isSimulationComplete,
    getOverallProgress, resetProgress, progress,
  } = useProgress();

  const overall = getOverallProgress();
  const totalAttempts = topics.reduce((s, t) => s + getTopicAttempts(t.id), 0);
  const completed = topics.filter((t) => isSimulationComplete(t.id)).length;
  const hasProgress = progress.completedSimulations.length > 0 || progress.quizResults.length > 0;

  const activeTopics = topicsBySubject(active);
  const meta = subjectMeta[active];

  const stats = [
    { icon: TrendingUp, label: "Overall progress", value: `${overall}%`, bar: overall },
    { icon: Award, label: "Modules started", value: `${completed} / ${topics.length}` },
    { icon: Star, label: "Quizzes taken", value: `${totalAttempts}` },
  ];

  return (
    <div>
      <Suspense fallback={null}>
        <SubjectFromUrl onSubject={setActive} />
      </Suspense>
      <SectionHeading
        align="center"
        eyebrow="Interactive Practice"
        title="Primary 2 practice — learn by doing"
        description="Pick a subject, then explore interactive simulations and quizzes. Everything runs right here in your browser."
      />

      {/* Stats */}
      <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-3">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="learn-card p-5">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-lavender-soft text-royal">
                <s.icon size={20} />
              </span>
              <div>
                <p className="text-xs font-semibold text-muted">{s.label}</p>
                <p className="text-2xl font-extrabold text-ink">{s.value}</p>
              </div>
            </div>
            {s.bar !== undefined && <div className="mt-3"><ProgressBar value={s.bar} color="#6a3cf0" /></div>}
          </Reveal>
        ))}
      </div>

      {/* Subject tabs */}
      <div className="mt-14 flex flex-wrap items-center justify-between gap-4">
        <div role="tablist" aria-label="Choose a subject" className="inline-flex rounded-full border border-line bg-white p-1 shadow-card">
          {subjects.map((s) => {
            const label = subjectMeta[s.key].label;
            const isActive = active === s.key;
            return (
              <button
                key={s.key}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(s.key)}
                className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-bold transition-colors ${
                  isActive ? "text-white shadow-[0_8px_20px_-8px_rgba(106,60,240,0.6)]" : "text-muted hover:text-ink"
                }`}
                style={isActive ? { backgroundColor: subjectMeta[s.key].color } : {}}
              >
                <s.icon size={16} /> {label}
              </button>
            );
          })}
        </div>
        {hasProgress && (
          <button
            onClick={() => { if (confirm("Reset all saved progress on this browser?")) resetProgress(); }}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line px-3.5 text-sm font-semibold text-muted transition-colors hover:border-royal hover:text-royal"
          >
            <RotateCcw size={15} /> Reset progress
          </button>
        )}
      </div>

      {/* Active subject header */}
      <div className="mt-6 mb-6">
        <h3 className="text-xl font-extrabold text-ink">{meta.longLabel}</h3>
        <p className="text-sm text-muted">{meta.hint}</p>
      </div>

      {/* Modules grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {activeTopics.map((topic, i) => (
          <TopicCard
            key={topic.id}
            topic={topic}
            bestScore={getTopicBestScore(topic.id)}
            attempts={getTopicAttempts(topic.id)}
            simulationComplete={isSimulationComplete(topic.id)}
            index={i}
          />
        ))}
      </div>

      {/* Honest scope note */}
      <Reveal className="mx-auto mt-12 max-w-3xl">
        <div className="flex items-start gap-3 rounded-2xl border border-line bg-white p-5 text-[13px] leading-relaxed text-muted">
          <Info size={18} className="mt-0.5 shrink-0 text-royal" />
          <p>
            <strong className="text-ink">About this practice area.</strong> These modules cover
            selected Primary 2 Mathematics and English topics for practice — not complete syllabuses,
            and not an official AEIS examination product. The AEIS Primary admissions test assesses
            the level immediately below the one being applied for, so families should confirm the
            right level with official MOE and SEAB guidance.
          </p>
        </div>
      </Reveal>
    </div>
  );
}
