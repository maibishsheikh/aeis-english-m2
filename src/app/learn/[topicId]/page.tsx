'use client';

import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  CheckCircle2, Play, Trophy, Boxes, PencilRuler, Hand, ImageIcon,
  Blocks, PlusCircle, Grid3x3, Shapes, Puzzle, BookOpen,
  BookType, PenLine, Ear, Mic, type LucideIcon,
} from "lucide-react";
import { topics } from "@/data/learn";
import { useProgress } from "@/hooks/useProgress";
import ReadAloud from "@/components/learn/ReadAloud";

const icons: Record<string, LucideIcon> = {
  blocks: Blocks, "plus-minus": PlusCircle, grid: Grid3x3, shapes: Shapes, puzzle: Puzzle,
  "book-open": BookOpen, "book-type": BookType, "pencil-ruler": PencilRuler,
  "pen-line": PenLine, ear: Ear, mic: Mic,
};

const steps = [
  { icon: Boxes, label: "Explore with objects" },
  { icon: ImageIcon, label: "See the picture" },
  { icon: PencilRuler, label: "Write the number sentence" },
  { icon: Hand, label: "Try it yourself" },
];

export default function ModuleIntro() {
  const params = useParams<{ topicId: string }>();
  const { isSimulationComplete, getTopicBestScore } = useProgress();
  const topic = topics.find((t) => t.id === params.topicId);

  if (!topic) {
    return (
      <div className="py-20 text-center">
        <p className="text-lg text-muted">Module not found.</p>
        <Link href="/learn" className="mt-4 inline-block rounded-full bg-royal px-6 py-2.5 font-semibold text-white">Back to all modules</Link>
      </div>
    );
  }

  const Icon = icons[topic.icon] ?? BookOpen;
  const simComplete = isSimulationComplete(topic.id);
  const best = getTopicBestScore(topic.id);

  return (
    <div className="mx-auto max-w-2xl">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="learn-card overflow-hidden">
        {/* Header */}
        <div className="relative isolate overflow-hidden px-8 py-8 text-center text-white" style={{ backgroundColor: topic.color }}>
          <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-br from-white/15 to-black/20" />
          <motion.div
            initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200 }}
            className="mx-auto mb-4 grid size-20 place-items-center rounded-3xl bg-white/20 ring-1 ring-white/30 backdrop-blur"
          >
            <Icon size={40} strokeWidth={1.6} />
          </motion.div>
          <h1 className="text-3xl font-extrabold tracking-tight">{topic.title}</h1>
          <p className="mx-auto mt-2 max-w-md text-white/85">{topic.description}</p>
        </div>

        <div className="p-8">
          {/* Introduction */}
          <div className="mb-6">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-ink">What you&apos;ll learn</h2>
              <ReadAloud text={topic.introduction} color={topic.color} />
            </div>
            <p className="text-[15px] leading-relaxed text-muted">{topic.introduction}</p>
          </div>

          {/* Concrete → abstract strip */}
          <div className="mb-8">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-muted">How we learn it</p>
            <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s.label} className="flex flex-col items-center gap-2 rounded-2xl p-3 text-center" style={{ backgroundColor: `${topic.color}0d` }}>
                  <span className="grid size-9 place-items-center rounded-xl text-white" style={{ backgroundColor: topic.color }}>
                    <s.icon size={17} />
                  </span>
                  <span className="text-[11px] font-semibold leading-tight text-ink">
                    <span className="block text-muted">Step {i + 1}</span>{s.label}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Objectives */}
          <div className="mb-8">
            <h2 className="mb-3 text-lg font-bold text-ink">Learning objectives</h2>
            <div className="space-y-2">
              {topic.objectives.map((obj, i) => (
                <motion.div
                  key={obj} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}
                  className="flex items-start gap-3 rounded-xl p-3" style={{ backgroundColor: `${topic.color}0a` }}
                >
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0" style={{ color: topic.color }} />
                  <span className="text-sm text-ink">{obj}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Status badges */}
          {(simComplete || best !== null) && (
            <div className="mb-6 flex flex-wrap gap-3">
              {simComplete && <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-sm font-semibold text-emerald-700"><CheckCircle2 size={14} /> Simulation completed</span>}
              {best !== null && <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-sm font-semibold text-amber-700"><Trophy size={14} /> Best quiz score {best}%</span>}
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href={`/learn/${topic.id}/simulate`} className="learn-btn flex-1 text-white" style={{ backgroundColor: topic.color }}>
              <Play size={20} /> {simComplete ? "Replay simulation" : "Start simulation"}
            </Link>
            {simComplete && (
              <Link href={`/learn/${topic.id}/quiz`} className="learn-btn flex-1 border-2" style={{ borderColor: topic.color, color: topic.color }}>
                📝 Take quiz
              </Link>
            )}
          </div>
          {!simComplete && (
            <p className="mt-3 text-center text-xs text-muted">Finish the simulation to unlock the quiz.</p>
          )}
        </div>
      </motion.div>
    </div>
  );
}
