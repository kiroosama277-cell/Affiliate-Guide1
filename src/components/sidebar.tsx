"use client";
import { useAppStore } from "@/lib/store";
import { stages } from "@/lib/curriculum";
import { t } from "@/lib/i18n";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Check, Lock, Play } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import * as LucideIcons from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: Props) {
  const { lang, currentStage, setCurrentStage, completedStages } = useAppStore();

  const handlePick = (i: number, unlocked: boolean) => {
    if (!unlocked) return;
    setCurrentStage(i);
    onClose();
  };

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="lg:hidden fixed inset-0 z-30 bg-background/70 backdrop-blur-sm"
          onClick={onClose}
        />
      )}
      <aside
        className={cn(
          "z-40 fixed lg:sticky top-14 lg:top-14 h-[calc(100vh-3.5rem)] w-72 shrink-0 border-e border-border bg-sidebar/95 backdrop-blur-md transition-transform duration-300",
          open ? "translate-x-0" : "rtl:translate-x-full ltr:-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="px-4 py-3 border-b border-sidebar-border">
          <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            {t("learningPath", lang)}
          </div>
          <div className="text-sm font-bold mt-0.5">
            {completedStages.length} / {stages.length} {t("stageDone", lang)}
          </div>
        </div>
        <ScrollArea className="h-[calc(100%-5rem)]">
          <nav className="px-2 py-2 space-y-0.5">
            {stages.map((s) => {
              const completed = completedStages.includes(s.index);
              const unlocked = completed || s.index === 0 || completedStages.includes(s.index - 1);
              const isCurrent = currentStage === s.index;
              const Icon = (LucideIcons as Record<string, LucideIcons.LucideIcon>)[s.icon] ?? LucideIcons.Circle;

              return (
                <button
                  key={s.id}
                  onClick={() => handlePick(s.index, unlocked)}
                  disabled={!unlocked}
                  className={cn(
                    "w-full text-start rounded-lg px-2.5 py-2 flex items-center gap-2.5 transition group",
                    isCurrent && "bg-sidebar-primary/15",
                    !isCurrent && unlocked && "hover:bg-sidebar-accent",
                    !unlocked && "opacity-50 cursor-not-allowed"
                  )}
                >
                  <div
                    className={cn(
                      "w-7 h-7 rounded-lg grid place-items-center shrink-0 transition",
                      completed
                        ? "bg-emerald-500 text-white"
                        : isCurrent
                          ? "bg-primary text-primary-foreground"
                          : unlocked
                            ? "bg-muted text-foreground"
                            : "bg-muted text-muted-foreground"
                    )}
                  >
                    {completed ? (
                      <Check className="w-4 h-4" />
                    ) : !unlocked ? (
                      <Lock className="w-3.5 h-3.5" />
                    ) : isCurrent ? (
                      <Play className="w-3.5 h-3.5" />
                    ) : (
                      <Icon className="w-3.5 h-3.5" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] text-muted-foreground">
                      {t("stage", lang)} {s.index + 1}
                    </div>
                    <div
                      className={cn(
                        "text-xs font-semibold truncate",
                        isCurrent && "text-primary"
                      )}
                    >
                      {s.title[lang]}
                    </div>
                  </div>
                  {completed && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="text-[10px] text-emerald-500 font-bold"
                    >
                      ✓
                    </motion.span>
                  )}
                </button>
              );
            })}
          </nav>
        </ScrollArea>
      </aside>
    </>
  );
}
