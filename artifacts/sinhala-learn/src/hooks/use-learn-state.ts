import { useState, useEffect } from "react";

export type LearnState = {
  learnedVowels: string[];
  learnedConsonants: string[];
  learnedPhrases: string[];
  learnedNumbers: string[];
  quizScores: { date: string; score: number; total: number }[];
  streak: number;
  lastActiveDate: string | null;
};

const DEFAULT_STATE: LearnState = {
  learnedVowels: [],
  learnedConsonants: [],
  learnedPhrases: [],
  learnedNumbers: [],
  quizScores: [],
  streak: 0,
  lastActiveDate: null,
};

export function useLearnState() {
  const [state, setState] = useState<LearnState>(() => {
    try {
      const stored = localStorage.getItem("sinhala-learn-state");
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error("Failed to parse learn state", e);
    }
    return DEFAULT_STATE;
  });

  useEffect(() => {
    localStorage.setItem("sinhala-learn-state", JSON.stringify(state));
  }, [state]);

  // Update streak on mount
  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    setState((prev) => {
      if (prev.lastActiveDate === today) return prev;
      
      const prevDate = new Date(prev.lastActiveDate || 0);
      const currDate = new Date(today);
      const diffTime = Math.abs(currDate.getTime() - prevDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      let newStreak = prev.streak;
      if (diffDays === 1) {
        newStreak += 1;
      } else if (diffDays > 1) {
        newStreak = 1;
      } else if (!prev.lastActiveDate) {
        newStreak = 1;
      }

      return {
        ...prev,
        streak: newStreak,
        lastActiveDate: today,
      };
    });
  }, []);

  const toggleLearned = (type: keyof Omit<LearnState, 'quizScores' | 'streak' | 'lastActiveDate'>, id: string) => {
    setState((prev) => {
      const list = prev[type] as string[];
      if (list.includes(id)) {
        return { ...prev, [type]: list.filter((i) => i !== id) };
      }
      return { ...prev, [type]: [...list, id] };
    });
  };

  const addQuizScore = (score: number, total: number) => {
    setState((prev) => ({
      ...prev,
      quizScores: [
        ...prev.quizScores,
        { date: new Date().toISOString(), score, total },
      ],
    }));
  };

  return { state, toggleLearned, addQuizScore };
}
