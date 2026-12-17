'use client';

import { useEffect, useState } from "react";
import { Volume2, Square } from "lucide-react";

type Props = {
  /** The text to read aloud. */
  text: string;
  /** Accent colour for the button. */
  color?: string;
  className?: string;
};

/**
 * A small "read this to me" button for early readers (ages 7–8).
 * Uses the browser's built-in Speech Synthesis API — no network, no audio
 * files. If the browser doesn't support it, the button simply doesn't render.
 */
export default function ReadAloud({ text, color = "#6a3cf0", className = "" }: Props) {
  const [supported, setSupported] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    setSupported(typeof window !== "undefined" && "speechSynthesis" in window);
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Stop speaking if the text changes (e.g. next question).
  useEffect(() => {
    if (supported) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
    }
  }, [text, supported]);

  if (!supported) return null;

  const speak = () => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.92; // a little slower for young listeners
    utterance.pitch = 1.05;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const stop = () => {
    window.speechSynthesis.cancel();
    setSpeaking(false);
  };

  return (
    <button
      type="button"
      onClick={speaking ? stop : speak}
      aria-label={speaking ? "Stop reading" : "Read this out loud"}
      className={`inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${className}`}
      style={{ borderColor: `${color}55`, color }}
    >
      {speaking ? <Square size={13} fill={color} /> : <Volume2 size={14} />}
      {speaking ? "Stop" : "Read aloud"}
    </button>
  );
}
