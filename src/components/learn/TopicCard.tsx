'use client';

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight, CheckCircle2, Trophy,
  Blocks, PlusCircle, Grid3x3, Shapes, Puzzle, BookOpen,
  BookType, PencilRuler, PenLine, Ear, Mic, type LucideIcon,
} from "lucide-react";
import type { Topic } from "@/data/learn";
import ProgressBar from "./ProgressBar";

const icons: Record<string, LucideIcon> = {
  blocks: Blocks,
  "plus-minus": PlusCircle,
  grid: Grid3x3,
  shapes: Shapes,
  puzzle: Puzzle,
  "book-open": BookOpen,
  "book-type": BookType,
  "pencil-ruler": PencilRuler,
  "pen-line": PenLine,
  ear: Ear,
  mic: Mic,
};

type Props = {
  topic: Topic;
  bestScore: number | null;
  attempts: number;
  simulationComplete: boolean;
  index: number;
};

export default function TopicCard({ topic, bestScore, attempts, simulationComplete, index }: Props) {
  const reduce = useReducedMotion();
  const Icon = icons[topic.icon] ?? BookOpen;
  const started = simulationComplete || attempts > 0;

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: reduce ? 0 : index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <Link
        href={`/learn/${topic.id}`}
        aria-label={`Open ${topic.title}`}
        className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-lift motion-reduce:hover:translate-y-0"
      >
        {/* Coloured header band */}
        <div className="relative isolate overflow-hidden px-6 pb-6 pt-6 text-white" style={{ backgroundColor: topic.color }}>
          <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-br from-white/15 to-black/20" />
          <Icon
            aria-hidden
            strokeWidth={1}
            className="absolute -bottom-5 -right-3 -z-10 size-28 text-white/15 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
          />
          <div className="flex items-center justify-between">
            <span className="grid size-12 place-items-center rounded-2xl bg-white/20 ring-1 ring-white/25 backdrop-blur">
              <Icon aria-hidden size={24} strokeWidth={1.9} />
            </span>
            {simulationComplete && (
              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-1 text-xs font-bold ring-1 ring-white/25">
                <CheckCircle2 size={13} /> Done
              </span>
            )}
          </div>
          <h3 className="mt-5 text-xl font-extrabold tracking-tight">{topic.title}</h3>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-6">
          <p className="text-[15px] leading-relaxed text-muted">{topic.description}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {topic.objectives.slice(0, 3).map((obj) => (
              <span
                key={obj}
                className="rounded-full px-2.5 py-1 text-xs font-semibold"
                style={{ backgroundColor: `${topic.color}14`, color: topic.color }}
              >
                {obj}
              </span>
            ))}
            {topic.objectives.length > 3 && (
              <span className="rounded-full bg-mist px-2.5 py-1 text-xs font-semibold text-muted">
                +{topic.objectives.length - 3} more
              </span>
            )}
          </div>

          {bestScore !== null && (
            <div className="mt-5">
              <div className="mb-1.5 flex items-center gap-2 text-sm">
                <Trophy size={15} style={{ color: topic.color }} />
                <span className="font-semibold text-ink">Best score {bestScore}%</span>
                <span className="text-xs text-muted">
                  ({attempts} {attempts === 1 ? "try" : "tries"})
                </span>
              </div>
              <ProgressBar value={bestScore} color={topic.color} height={8} />
            </div>
          )}

          <span
            className="learn-btn mt-6 w-full text-white"
            style={{ backgroundColor: topic.color }}
          >
            {started ? "Continue learning" : "Start learning"}
            <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
