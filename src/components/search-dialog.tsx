"use client";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { stages } from "@/lib/curriculum";
import type { Lang } from "@/lib/i18n";
import { t } from "@/lib/i18n";
import { Search, X, CornerDownRight } from "lucide-react";

interface Props {
  lang: Lang;
  open: boolean;
  onClose: () => void;
  onPickStage: (i: number) => void;
}

interface Hit {
  stageIndex: number;
  stageTitle: string;
  snippet: string;
  matchField: string;
}

export function SearchDialog({ lang, open, onClose, onPickStage }: Props) {
  const [q, setQ] = useState("");
  const isAr = lang === "ar";

  const hits = useMemo<Hit[]>(() => {
    const query = q.trim().toLowerCase();
    if (query.length < 2) return [];
    const out: Hit[] = [];
    for (const s of stages) {
      const stageTitle = s.title[lang];
      // title match
      if (s.title[lang].toLowerCase().includes(query) || s.title.en.toLowerCase().includes(query) || s.title.ar.toLowerCase().includes(query)) {
        out.push({
          stageIndex: s.index,
          stageTitle,
          snippet: s.subtitle[lang],
          matchField: isAr ? "العنوان" : "Title",
        });
        continue;
      }
      // glossary
      for (const g of s.glossary ?? []) {
        if (
          g.term[lang].toLowerCase().includes(query) ||
          g.def[lang].toLowerCase().includes(query)
        ) {
          out.push({
            stageIndex: s.index,
            stageTitle,
            snippet: `${g.term[lang]} — ${g.def[lang]}`,
            matchField: isAr ? "مصطلح" : "Glossary",
          });
          break;
        }
      }
      // sections
      for (const sec of s.sections) {
        const inHeading = sec.heading[lang].toLowerCase().includes(query);
        const inBody = sec.body.some((b) => b[lang].toLowerCase().includes(query));
        if (inHeading || inBody) {
          const body = sec.body.find((b) =>
            b[lang].toLowerCase().includes(query)
          )?.[lang] ?? sec.body[0][lang];
          out.push({
            stageIndex: s.index,
            stageTitle,
            snippet: body.slice(0, 140) + (body.length > 140 ? "…" : ""),
            matchField: sec.heading[lang],
          });
          break;
        }
      }
      // steps
      for (const st of s.steps) {
        if (st[lang].toLowerCase().includes(query)) {
          out.push({
            stageIndex: s.index,
            stageTitle,
            snippet: st[lang],
            matchField: isAr ? "خطوة" : "Step",
          });
          break;
        }
      }
    }
    return out.slice(0, 20);
  }, [q, lang, isAr]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm grid place-items-start pt-[12vh] px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="w-full max-w-xl rounded-2xl border border-border bg-card shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 border-b border-border px-4">
              <Search className="w-4 h-4 text-muted-foreground shrink-0" />
              <input
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={t("searchPlaceholder", lang)}
                className="flex-1 bg-transparent py-3.5 text-sm outline-none"
              />
              <button
                onClick={onClose}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="max-h-[55vh] overflow-y-auto">
              {q.trim().length < 2 ? (
                <div className="p-6 text-xs text-muted-foreground text-center">
                  {isAr
                    ? "اكتب حرفين على الأقل للبحث"
                    : "Type at least 2 characters to search"}
                </div>
              ) : hits.length === 0 ? (
                <div className="p-6 text-xs text-muted-foreground text-center">
                  {t("searchEmpty", lang)}
                </div>
              ) : (
                <ul className="divide-y divide-border">
                  {hits.map((h, i) => (
                    <li key={i}>
                      <button
                        onClick={() => {
                          onPickStage(h.stageIndex);
                          onClose();
                        }}
                        className="w-full text-start px-4 py-3 hover:bg-muted/50 transition flex flex-col gap-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-primary">
                            {h.stageTitle}
                          </span>
                          <span className="text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                            {h.matchField}
                          </span>
                        </div>
                        <span className="text-xs text-muted-foreground line-clamp-2">
                          {h.snippet}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="border-t border-border px-4 py-2 text-[10px] text-muted-foreground flex items-center gap-1.5">
              <CornerDownRight className="w-3 h-3" />
              {isAr
                ? "اضغط على أي نتيجة للانتقال للمرحلة"
                : "Click a result to jump to the stage"}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
