'use client';

import { useState, useEffect, useRef, useCallback } from "react";
import { Mic, MicOff, Volume2, CheckCircle2 } from "lucide-react";
import {
  SimActions,
  SimComplete,
  SimFeedback,
  SimProgress,
  SimPrompt,
  type SimProps,
} from "./SimShared";

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

type SpeakingChallenge = {
  situation: string;
  instruction: string;
  modelSentence: string;
  keyWords: string[];
  hint: string;
  successMessage: string;
};

const challenges: SpeakingChallenge[] = [
  {
    situation: "Morning greeting",
    instruction: "Listen to the model greeting, then say it clearly out loud.",
    modelSentence: "Good morning, teacher. How are you today?",
    keyWords: ["good", "morning", "teacher", "how", "are", "you", "today"],
    hint: "Speak slowly and let your voice rise gently on 'today?'.",
    successMessage: "Warm and clear greeting!",
  },
  {
    situation: "Polite request",
    instruction: "Practise asking politely to borrow something in class.",
    modelSentence: "May I borrow your ruler, please?",
    keyWords: ["may", "borrow", "your", "ruler", "please"],
    hint: "Say every ending clearly: 'ruler' and 'please'.",
    successMessage: "Polite and easy to understand!",
  },
  {
    situation: "Sharing a favourite activity",
    instruction: "Say a full sentence about what you enjoy doing.",
    modelSentence: "I like reading animal stories with my friends.",
    keyWords: ["like", "reading", "animal", "stories", "friends"],
    hint: "Pronounce the -s endings on 'stories' and 'friends'.",
    successMessage: "Great full-sentence speaking!",
  },
];

const cleanWords = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .split(/\s+/)
    .filter(Boolean);

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export default function SpeakingSim({ onComplete, color }: SimProps) {
  const [idx, setIdx] = useState(0);
  const [ttsSupported, setTtsSupported] = useState(false);
  const [sttSupported, setSttSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [selfChecked, setSelfChecked] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [micError, setMicError] = useState(false);
  const [completed, setCompleted] = useState(false);

  const recRef = useRef<SpeechRecognitionInstance | null>(null);
  const c = challenges[idx];

  useEffect(() => {
    setTtsSupported(typeof window !== "undefined" && "speechSynthesis" in window);
    setSttSupported(Boolean(getSpeechRecognitionCtor()));
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      recRef.current?.stop();
    };
  }, []);

  const playModel = () => {
    if (!ttsSupported) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(c.modelSentence);
    u.rate = 0.88;
    u.pitch = 1.05;
    window.speechSynthesis.speak(u);
  };

  const stopListening = useCallback(() => {
    recRef.current?.stop();
    setListening(false);
  }, []);

  const startListening = () => {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) return;
    setMicError(false);
    const rec = new Ctor();
    rec.lang = "en-SG";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = (e) => {
      const spoken = e.results[0]?.[0]?.transcript ?? "";
      setTranscript(spoken);
      setListening(false);
    };
    rec.onerror = () => {
      setMicError(true);
      setListening(false);
    };
    rec.onend = () => setListening(false);
    recRef.current = rec;
    setListening(true);
    try {
      rec.start();
    } catch {
      setMicError(true);
      setListening(false);
    }
  };

  const reset = useCallback(() => {
    stopListening();
    setTranscript("");
    setSelfChecked(false);
    setAnswered(false);
    setShowHint(false);
    setMicError(false);
  }, [stopListening]);

  const spokenWords = cleanWords(transcript);
  const matchedCount = c.keyWords.filter((w) => spokenWords.includes(w)).length;
  const speechMatched = matchedCount >= Math.ceil(c.keyWords.length * 0.6);
  const isCorrect = selfChecked || speechMatched;
  const canCheck = selfChecked || transcript.trim().length > 0;

  const check = useCallback(() => {
    if (canCheck) setAnswered(true);
  }, [canCheck]);

  const next = useCallback(() => {
    stopListening();
    if (idx < challenges.length - 1) {
      setIdx((i) => i + 1);
      setTranscript("");
      setSelfChecked(false);
      setAnswered(false);
      setShowHint(false);
      setMicError(false);
    } else {
      setCompleted(true);
      onComplete();
    }
  }, [idx, onComplete, stopListening]);

  if (completed) {
    return (
      <SimComplete
        title="Speaking Corner complete!"
        message="You practised clear, polite sentences out loud. Time for the quiz!"
      />
    );
  }

  return (
    <div>
      <SimProgress total={challenges.length} current={idx} color={color} />
      <SimPrompt index={idx} total={challenges.length} instruction={c.instruction} color={color} />

      {/* Model sentence card */}
      <div className="mb-5 rounded-2xl border-2 border-dashed border-line bg-mist/60 p-6 text-center">
        <span className="inline-block rounded-full px-3 py-1 text-xs font-bold" style={{ backgroundColor: `${color}15`, color }}>
          {c.situation}
        </span>
        <p className="mt-3 text-2xl font-extrabold leading-snug text-ink">&ldquo;{c.modelSentence}&rdquo;</p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          {ttsSupported && (
            <button
              type="button"
              onClick={playModel}
              className="learn-btn border-2 bg-white text-sm"
              style={{ borderColor: color, color }}
            >
              <Volume2 size={17} /> Hear model
            </button>
          )}

          {sttSupported && (
            <button
              type="button"
              disabled={answered}
              onClick={listening ? stopListening : startListening}
              className="learn-btn text-white"
              style={{ backgroundColor: listening ? "#e11d48" : color }}
            >
              {listening ? <MicOff size={17} /> : <Mic size={17} />}
              {listening ? "Listening… tap to stop" : "Speak into mic"}
            </button>
          )}

          <button
            type="button"
            disabled={answered}
            onClick={() => setSelfChecked((s) => !s)}
            className="learn-btn border-2 text-sm"
            style={{
              borderColor: selfChecked ? "#10b981" : "#e7e3f3",
              backgroundColor: selfChecked ? "#ecfdf5" : "#fff",
              color: selfChecked ? "#047857" : "#5d5878",
            }}
          >
            <CheckCircle2 size={16} /> I said it aloud clearly
          </button>
        </div>

        {transcript && (
          <div className="mt-4 rounded-xl bg-white p-3 text-sm">
            <span className="text-muted">We heard: </span>
            <strong className="text-ink">&ldquo;{transcript}&rdquo;</strong>
          </div>
        )}

        {(!sttSupported || micError) && (
          <p className="mt-3 text-xs text-muted">
            {micError
              ? "Could not access microphone — read the sentence aloud and tap 'I said it aloud clearly'."
              : "Voice recognition is not available in this browser — read aloud and tap 'I said it aloud clearly'."}
          </p>
        )}
      </div>

      <SimActions
        canCheck={canCheck}
        answered={answered}
        isLast={idx === challenges.length - 1}
        showHint={showHint}
        color={color}
        onReset={reset}
        onHint={() => setShowHint(true)}
        onCheck={check}
        onNext={next}
      />

      <SimFeedback
        showHint={showHint}
        answered={answered}
        isCorrect={isCorrect}
        hint={c.hint}
        successMessage={c.successMessage}
        retryMessage={
          <>
            Try reading each word slowly: <strong>&ldquo;{c.modelSentence}&rdquo;</strong>, or tap &ldquo;I said it aloud clearly&rdquo; after practising.
          </>
        }
      />
    </div>
  );
}
