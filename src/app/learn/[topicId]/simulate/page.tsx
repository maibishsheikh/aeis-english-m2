'use client';

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { topics } from "@/data/learn";
import { useProgress } from "@/hooks/useProgress";
import PlaceValueSim from "@/components/learn/simulations/PlaceValueSim";
import AddSubSim from "@/components/learn/simulations/AddSubSim";
import MulDivSim from "@/components/learn/simulations/MulDivSim";
import GeometrySim from "@/components/learn/simulations/GeometrySim";
import PatternsSim from "@/components/learn/simulations/PatternsSim";
import ReadingSim from "@/components/learn/simulations/english/ReadingSim";
import VocabularySim from "@/components/learn/simulations/english/VocabularySim";
import GrammarSim from "@/components/learn/simulations/english/GrammarSim";
import WritingSim from "@/components/learn/simulations/english/WritingSim";
import ListeningSim from "@/components/learn/simulations/english/ListeningSim";
import SpeakingSim from "@/components/learn/simulations/english/SpeakingSim";

const emoji: Record<string, string> = {
  "place-value": "🧱", "addition-subtraction": "➕", "multiplication-division": "✖️",
  "shapes-geometry": "🔷", "patterns-logic": "🧩",
  "reading-comprehension": "📖", "vocabulary": "💬", "grammar": "🌿",
  "writing": "✍️", "listening": "👂", "speaking": "🎤",
};

export default function SimulatePage() {
  const params = useParams<{ topicId: string }>();
  const { markSimulationComplete, isSimulationComplete } = useProgress();
  const topic = topics.find((t) => t.id === params.topicId);
  const [justFinished, setJustFinished] = useState(false);

  if (!topic) {
    return (
      <div className="py-20 text-center">
        <p className="text-lg text-muted">Module not found.</p>
        <Link href="/learn" className="mt-4 inline-block rounded-full bg-royal px-6 py-2.5 font-semibold text-white">Back to all modules</Link>
      </div>
    );
  }

  const done = isSimulationComplete(topic.id) || justFinished;
  const onComplete = () => { markSimulationComplete(topic.id); setJustFinished(true); };
  const simProps = { onComplete, color: topic.color };

  return (
    <div className="mx-auto max-w-3xl">
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="mb-6 flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-xl text-xl" style={{ backgroundColor: `${topic.color}15` }}>{emoji[topic.id] ?? "✨"}</span>
        <div>
          <h1 className="text-2xl font-extrabold text-ink">{topic.title}</h1>
          <p className="text-sm text-muted">Interactive simulation</p>
        </div>
      </motion.div>

      <div className="learn-card p-6 sm:p-7">
        {topic.id === "place-value" && <PlaceValueSim {...simProps} />}
        {topic.id === "addition-subtraction" && <AddSubSim {...simProps} />}
        {topic.id === "multiplication-division" && <MulDivSim {...simProps} />}
        {topic.id === "shapes-geometry" && <GeometrySim {...simProps} />}
        {topic.id === "patterns-logic" && <PatternsSim {...simProps} />}
        {topic.id === "reading-comprehension" && <ReadingSim {...simProps} />}
        {topic.id === "vocabulary" && <VocabularySim {...simProps} />}
        {topic.id === "grammar" && <GrammarSim {...simProps} />}
        {topic.id === "writing" && <WritingSim {...simProps} />}
        {topic.id === "listening" && <ListeningSim {...simProps} />}
        {topic.id === "speaking" && <SpeakingSim {...simProps} />}
      </div>

      {done && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link href={`/learn/${topic.id}/quiz`} className="learn-btn flex-1 text-white" style={{ backgroundColor: topic.color }}>📝 Take the quiz</Link>
          <Link href={`/learn/${topic.id}`} className="learn-btn border-2 border-line text-muted">Back to module</Link>
        </motion.div>
      )}
    </div>
  );
}
