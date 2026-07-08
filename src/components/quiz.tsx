"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { QuizQuestion } from "@/lib/curriculum";
import type { Lang } from "@/lib/i18n";
import { t } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, XCircle, RotateCcw } from "lucide-react";

interface Props {
  questions: QuizQuestion[];
  lang: Lang;
  passScore?: number; // percent
  onPass: (scorePercent: number) => void;
  variant?: "stage" | "final";
}

export function Quiz({
  questions,
  lang,
  passScore = 70,
  onPass,
  variant = "stage",
}: Props) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = (() => {
    if (!submitted) return 0;
    const correct = questions.reduce(
      (acc, q, i) => acc + (answers[i] === q.correct ? 1 : 0),
      0
    );
    return Math.round((correct / questions.length) * 100);
  })();

  const passed = submitted && score >= passScore;

  const handleSubmit = () => {
    if (Object.keys(answers).length < questions.length) return;
    setSubmitted(true);
    const correct = questions.reduce(
      (acc, q, i) => acc + (answers[i] === q.correct ? 1 : 0),
      0
    );
    const s = Math.round((correct / questions.length) * 100);
    if (s >= passScore) onPass(s);
  };

  const handleRetry = () => {
    setAnswers({});
    setSubmitted(false);
  };

  const isAr = lang === "ar";

  return (
    <div className="rounded-2xl border border-border bg-card/80 p-5 sm:p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-1">
        <div className="w-8 h-8 rounded-lg bg-primary/15 text-primary grid place-items-center">
          <CheckCircle2 className="w-4 h-4" />
        </div>
        <h3 className="font-bold">
          {variant === "final"
            ? t("finalExamTitle", lang)
            : t("quiz", lang)}
        </h3>
      </div>
      <p className="text-xs text-muted-foreground mb-4 ms-10">
        {t("quizIntro", lang)} · {questions.length}{" "}
        {isAr ? "سؤال" : "questions"} · {passScore}% {isAr ? "للنجاح" : "to pass"}
      </p>

      <div className="space-y-5">
        {questions.map((q, i) => (
          <div key={i}>
            <div className="text-sm font-semibold mb-2">
              {i + 1}. {q.q[lang]}
            </div>
            <div className="grid gap-2">
              {q.options.map((opt, j) => {
                const selected = answers[i] === j;
                const isCorrect = j === q.correct;
                const showState = submitted && (selected || isCorrect);
                return (
                  <button
                    key={j}
                    type="button"
                    disabled={submitted}
                    onClick={() => setAnswers((a) => ({ ...a, [i]: j }))}
                    className={`text-start text-sm rounded-lg border px-3 py-2.5 transition flex items-center gap-2 ${
                      selected
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50 hover:bg-muted/60"
                    } ${submitted && isCorrect ? "border-emerald-500 bg-emerald-500/10" : ""} ${
                      submitted && selected && !isCorrect
                        ? "border-destructive bg-destructive/10"
                        : ""
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full border grid place-items-center text-[10px] shrink-0 ${
                        selected
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border"
                      }`}
                    >
                      {String.fromCharCode(65 + j)}
                    </span>
                    <span className="flex-1">{opt[lang]}</span>
                    {showState && isCorrect && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    )}
                    {showState && selected && !isCorrect && (
                      <XCircle className="w-4 h-4 text-destructive" />
                    )}
                  </button>
                );
              })}
            </div>
            {submitted && (
              <div className="mt-2 text-xs text-muted-foreground ms-1">
                <span className="font-semibold">
                  {isAr ? "التفسير: " : "Explanation: "}
                </span>
                {q.explain[lang]}
              </div>
            )}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.div
            key="submit"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-6 flex justify-end"
          >
            <Button
              onClick={handleSubmit}
              disabled={Object.keys(answers).length < questions.length}
              size="sm"
            >
              {t("submitQuiz", lang)}
            </Button>
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-6"
          >
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-semibold">
                  {t("quizScore", lang)}
                </div>
                <div
                  className={`text-2xl font-bold ${
                    passed ? "text-emerald-500" : "text-destructive"
                  }`}
                >
                  {score}%
                </div>
              </div>
              <Progress
                value={score}
                className={`h-2 ${
                  passed ? "[&>div]:bg-emerald-500" : "[&>div]:bg-destructive"
                }`}
              />
              <div className="mt-3 text-sm">
                {passed ? (
                  <span className="text-emerald-600 font-semibold">
                    ✓ {t("quizPassed", lang)}
                  </span>
                ) : (
                  <span className="text-destructive font-semibold">
                    {t("quizFailed", lang)}
                  </span>
                )}
              </div>
              {!passed && (
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-3"
                  onClick={handleRetry}
                >
                  <RotateCcw className="w-3.5 h-3.5 me-1.5" />
                  {t("quizRetry", lang)}
                </Button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
