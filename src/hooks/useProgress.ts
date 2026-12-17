'use client';

import { useState, useEffect, useCallback } from "react";
import { topics, type QuizResult, type StudentProgress } from "@/data/learn";

const STORAGE_KEY = "intellia360-p2-progress";

const defaultProgress: StudentProgress = {
  completedSimulations: [],
  quizResults: [],
};

export function useProgress() {
  const [progress, setProgress] = useState<StudentProgress>(defaultProgress);
  const [hydrated, setHydrated] = useState(false);

  // Read from localStorage after mount (avoids SSR/client mismatch in Next.js).
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setProgress(JSON.parse(stored));
    } catch {
      /* ignore malformed storage */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      /* storage may be unavailable (private mode, etc.) */
    }
  }, [progress, hydrated]);

  const markSimulationComplete = useCallback((topicId: string) => {
    setProgress((prev) =>
      prev.completedSimulations.includes(topicId)
        ? prev
        : { ...prev, completedSimulations: [...prev.completedSimulations, topicId] }
    );
  }, []);

  const saveQuizResult = useCallback((result: QuizResult) => {
    setProgress((prev) => ({ ...prev, quizResults: [...prev.quizResults, result] }));
  }, []);

  const getTopicBestScore = useCallback(
    (topicId: string): number | null => {
      const r = progress.quizResults.filter((q) => q.topicId === topicId);
      return r.length ? Math.max(...r.map((q) => q.percentage)) : null;
    },
    [progress.quizResults]
  );

  const getTopicAttempts = useCallback(
    (topicId: string): number => progress.quizResults.filter((q) => q.topicId === topicId).length,
    [progress.quizResults]
  );

  const isSimulationComplete = useCallback(
    (topicId: string): boolean => progress.completedSimulations.includes(topicId),
    [progress.completedSimulations]
  );

  const getOverallProgress = useCallback((): number => {
    const totalModules = topics.length || 1;
    const completedModules = progress.completedSimulations.length;
    const quizzedModules = new Set(progress.quizResults.map((r) => r.topicId)).size;
    // 50% weight on completing a simulation, 50% on attempting its quiz.
    return Math.round(
      (completedModules / totalModules) * 50 + (quizzedModules / totalModules) * 50
    );
  }, [progress]);

  const resetProgress = useCallback(() => {
    setProgress(defaultProgress);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  return {
    progress,
    hydrated,
    markSimulationComplete,
    saveQuizResult,
    getTopicBestScore,
    getTopicAttempts,
    isSimulationComplete,
    getOverallProgress,
    resetProgress,
  };
}
