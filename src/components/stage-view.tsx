"use client";
import { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { stages, buildFinalExam } from "@/lib/curriculum";
import { t } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { StageIllustration } from "@/components/stage-illustrations";
import { Quiz } from "@/components/quiz";
import { Certificate } from "@/components/certificate";
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Lightbulb,
  BookOpen,
  ListChecks,
  Sparkles,
  Award,
  Target,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  lang: Lang;
  onOpenSidebar: () => void;
}

export function StageView({ lang }: Props) {
  const {
    currentStage,
    setCurrentStage,
    completedStages,
    passStage,
    examScore,
    setExamScore,
    certified,
    setCertified,
    learnerName,
  } = useAppStore();

  const stage = stages[currentStage];
  const isFinal = stage.id === "final-exam";
  const isWelcome = stage.id === "welcome";
  const isAr = lang === "ar";
  const examQuestions = useMemo(() => (isFinal ? buildFinalExam() : []), [isFinal]);

  const canAdvance =
    isWelcome ||
    completedStages.includes(currentStage) ||
    currentStage === stages.length - 1;

  const renderPrev = () => {
    if (currentStage === 0) return null;
    return (
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setCurrentStage(currentStage - 1)}
        className="gap-1"
      >
        {isAr ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        {t("previousStage", lang)}
      </Button>
    );
  };

  const renderNext = () => {
    if (currentStage === stages.length - 1) return null;
    const nextUnlocked =
      completedStages.includes(currentStage) || isWelcome;
    return (
      <Button
        size="sm"
        onClick={() => setCurrentStage(currentStage + 1)}
        disabled={!nextUnlocked}
        className="gap-1"
      >
        {t("nextStage", lang)}
        {isAr ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
      </Button>
    );
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-4xl mx-auto w-full">
      <AnimatePresence mode="wait">
        <motion.div
          key={stage.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
        >
          {/* Header */}
          <div className="mb-5">
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
              <span className="bg-primary/15 text-primary px-2 py-0.5 rounded-full font-bold">
                {t("stage", lang)} {stage.index + 1} / {stages.length}
              </span>
              {completedStages.includes(currentStage) && (
                <span className="text-emerald-500 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  {t("stageDone", lang)}
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold leading-tight">
              {stage.title[lang]}
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              {stage.subtitle[lang]}
            </p>
          </div>

          {/* Illustration */}
          <div className="rounded-2xl border border-border bg-gradient-to-br from-muted/30 to-background p-4 sm:p-6 mb-6 min-h-[240px] grid place-items-center overflow-hidden">
            <StageIllustration kind={stage.illustration} lang={lang} />
          </div>

          {/* Objectives */}
          {stage.objectives.length > 0 && (
            <Section
              icon={<Target className="w-4 h-4" />}
              title={t("objectives", lang)}
            >
              <div className="grid sm:grid-cols-2 gap-2">
                {stage.objectives.map((o, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2 text-sm rounded-lg bg-muted/40 px-3 py-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>{o[lang]}</span>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Body sections */}
          {stage.sections.map((sec, i) => (
            <Section
              key={i}
              icon={<BookOpen className="w-4 h-4" />}
              title={sec.heading[lang]}
            >
              <div className="space-y-3">
                {sec.body.map((p, j) => (
                  <p key={j} className="text-sm leading-relaxed text-muted-foreground">
                    {p[lang]}
                  </p>
                ))}
              </div>
            </Section>
          ))}

          {/* Glossary */}
          {stage.glossary && stage.glossary.length > 0 && (
            <Section
              icon={<Sparkles className="w-4 h-4" />}
              title={t("glossary", lang)}
            >
              <div className="grid sm:grid-cols-2 gap-2">
                {stage.glossary.map((g, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-border bg-card/60 p-3"
                  >
                    <div className="font-bold text-primary text-sm mb-0.5">
                      {g.term[lang]}
                    </div>
                    <div className="text-xs text-muted-foreground leading-relaxed">
                      {g.def[lang]}
                    </div>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Steps */}
          {stage.steps.length > 0 && (
            <Section
              icon={<ListChecks className="w-4 h-4" />}
              title={t("steps", lang)}
            >
              <ol className="space-y-2">
                {stage.steps.map((s, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 rounded-lg border border-border bg-card/60 p-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground grid place-items-center text-xs font-bold shrink-0">
                      {i + 1}
                    </div>
                    <span className="text-sm leading-relaxed pt-0.5">{s[lang]}</span>
                  </li>
                ))}
              </ol>
            </Section>
          )}

          {/* Quiz or Final exam */}
          {isFinal ? (
            <div className="space-y-5">
              <Section
                icon={<Award className="w-4 h-4" />}
                title={t("finalExamTitle", lang)}
              >
                <p className="text-sm text-muted-foreground mb-3">
                  {t("finalExamDesc", lang)}
                </p>
              </Section>
              {!certified ? (
                <Quiz
                  variant="final"
                  questions={examQuestions}
                  lang={lang}
                  passScore={70}
                  onPass={(s) => {
                    setExamScore(s);
                    setCertified(true);
                    passStage(currentStage, s);
                  }}
                />
              ) : (
                <CertificateView
                  name={learnerName}
                  score={examScore ?? 0}
                  lang={lang}
                  onRetake={() => {
                    setCertified(false);
                    setExamScore(null);
                  }}
                />
              )}
            </div>
          ) : (
            stage.quiz.length > 0 &&
            !completedStages.includes(currentStage) && (
              <div className="mt-6">
                <Quiz
                  questions={stage.quiz}
                  lang={lang}
                  passScore={70}
                  onPass={(s) => passStage(currentStage, s)}
                />
              </div>
            )
          )}

          {/* Nav footer */}
          <div className="mt-8 pt-5 border-t border-border flex items-center justify-between gap-2">
            {renderPrev()}
            {isWelcome && (
              <Button
                size="sm"
                onClick={() => setCurrentStage(1)}
                className="gap-1"
              >
                <Sparkles className="w-3.5 h-3.5" />
                {t("startLearning", lang)}
              </Button>
            )}
            {renderNext()}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function Section({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-6">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-7 h-7 rounded-lg bg-primary/15 text-primary grid place-items-center">
          {icon}
        </div>
        <h2 className="font-bold text-base">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function CertificateView({
  name,
  score,
  lang,
  onRetake,
}: {
  name: string;
  score: number;
  lang: Lang;
  onRetake: () => void;
}) {
  const today = new Date().toLocaleDateString(lang === "ar" ? "ar-EG" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const handleDownload = () => {
    // Simple print-to-PDF via browser
    window.print();
  };
  return (
    <div className="print:cursor-default">
      <Certificate
        name={name || (lang === "ar" ? "خريج الأكاديمية" : "Academy Graduate")}
        score={score}
        date={today}
        lang={lang}
        onDownload={handleDownload}
      />
      <div className="mt-4 flex justify-center gap-2 print:hidden">
        <Button variant="outline" size="sm" onClick={onRetake}>
          {t("retakeExam", lang)}
        </Button>
      </div>
    </div>
  );
}
