// Global app store: progress, language, theme role, learner identity.
// Persisted to localStorage manually (Zustand persist middleware).

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Lang } from "@/lib/i18n";

export type Role = "affiliate" | "admin";

interface AppState {
  // identity & prefs
  lang: Lang;
  role: Role;
  learnerName: string;
  // progress
  currentStage: number; // 0..14 (stage index)
  completedStages: number[]; // stage indices that were passed
  examScore: number | null; // 0..100 final exam score
  certified: boolean;
  // per-stage quiz scores
  quizScores: Record<number, number>; // stageIndex -> 0..100
  // search open
  searchOpen: boolean;
  // actions
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  setRole: (r: Role) => void;
  setLearnerName: (n: string) => void;
  setCurrentStage: (i: number) => void;
  passStage: (stageIndex: number, score: number) => void;
  setExamScore: (s: number) => void;
  setCertified: (v: boolean) => void;
  setSearchOpen: (v: boolean) => void;
  resetAll: () => void;
}

const TOTAL_STAGES = 15;

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      lang: "ar",
      role: "affiliate",
      learnerName: "",
      currentStage: 0,
      completedStages: [],
      examScore: null,
      certified: false,
      quizScores: {},
      searchOpen: false,

      setLang: (l) => set({ lang: l }),
      toggleLang: () => set((s) => ({ lang: s.lang === "ar" ? "en" : "ar" })),
      setRole: (r) => set({ role: r }),
      setLearnerName: (n) => set({ learnerName: n }),
      setCurrentStage: (i) =>
        set((s) => {
          const next = Math.max(0, Math.min(TOTAL_STAGES - 1, i));
          return { currentStage: next };
        }),
      passStage: (stageIndex, score) =>
        set((s) => {
          const completed = s.completedStages.includes(stageIndex)
            ? s.completedStages
            : [...s.completedStages, stageIndex];
          return {
            completedStages: completed,
            quizScores: { ...s.quizScores, [stageIndex]: score },
          };
        }),
      setExamScore: (s) => set({ examScore: s }),
      setCertified: (v) => set({ certified: v }),
      setSearchOpen: (v) => set({ searchOpen: v }),
      resetAll: () =>
        set({
          currentStage: 0,
          completedStages: [],
          examScore: null,
          certified: false,
          quizScores: {},
        }),
    }),
    {
      name: "aff-academy-store",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export const TOTAL = TOTAL_STAGES;
