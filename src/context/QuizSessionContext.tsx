import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { sampleQuestions, type Difficulty, type Question } from "@/services/mockData";

export type AnswerRecord = {
  questionId: string;
  userAnswer: string | number | boolean | null;
  correct: boolean;
};

type QuizSessionState = {
  difficulty: Difficulty;
  setDifficulty: (d: Difficulty) => void;
  started: boolean;
  start: () => void;
  reset: () => void;
  questions: Question[];
  currentIndex: number;
  next: () => void;
  recordAnswer: (a: AnswerRecord) => void;
  answers: AnswerRecord[];
  finished: boolean;
};

const Ctx = createContext<QuizSessionState | null>(null);

export function QuizSessionProvider({ children }: { children: ReactNode }) {
  const [difficulty, setDifficulty] = useState<Difficulty>("medium");
  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);

  const questions = sampleQuestions;
  const finished = started && currentIndex >= questions.length;

  const value = useMemo<QuizSessionState>(
    () => ({
      difficulty,
      setDifficulty,
      started,
      start: () => {
        setStarted(true);
        setCurrentIndex(0);
        setAnswers([]);
      },
      reset: () => {
        setStarted(false);
        setCurrentIndex(0);
        setAnswers([]);
      },
      questions,
      currentIndex,
      next: () => setCurrentIndex((i) => i + 1),
      recordAnswer: (a) =>
        setAnswers((prev) => {
          const filtered = prev.filter((p) => p.questionId !== a.questionId);
          return [...filtered, a];
        }),
      answers,
      finished,
    }),
    [difficulty, started, currentIndex, answers, questions, finished],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useQuizSession() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useQuizSession must be used within QuizSessionProvider");
  return v;
}
