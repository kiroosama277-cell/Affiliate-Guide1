"use client";
import { forwardRef, useEffect, useRef } from "react";
import type { Lang } from "@/lib/i18n";
import { t } from "@/lib/i18n";

interface Props {
  name: string;
  score: number;
  date: string;
  lang: Lang;
  onClose?: () => void;
  onDownload?: () => void;
}

export const Certificate = forwardRef<HTMLDivElement, Props>(function Certificate(
  { name, score, date, lang, onClose, onDownload },
  ref
) {
  const isAr = lang === "ar";
  return (
    <div className="w-full grid place-items-center p-4">
      <div
        ref={ref}
        className="w-full max-w-2xl aspect-[1.414/1] rounded-2xl border-[6px] border-primary bg-card relative overflow-hidden shadow-2xl"
        dir={isAr ? "rtl" : "ltr"}
      >
        {/* Decorative corner badges */}
        <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-primary/30 to-transparent rounded-br-3xl" />
        <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-accent/30 to-transparent rounded-tl-3xl" />

        <div className="absolute inset-0 p-8 sm:p-10 flex flex-col">
          {/* Header */}
          <div className="text-center mb-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-widest mb-1">
              <span className="w-8 h-px bg-primary" />
              Affiliate Academy
              <span className="w-8 h-px bg-primary" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gradient-brand">
              {t("certificateTitle", lang)}
            </h2>
          </div>

          {/* Body */}
          <div className="flex-1 grid place-items-center text-center">
            <div>
              <div className="text-xs text-muted-foreground mb-2">
                {t("certificateAwardedTo", lang)}
              </div>
              <div className="text-2xl sm:text-3xl font-bold mb-3 px-6 py-2 border-y-2 border-primary/30 inline-block">
                {name || (isAr ? "—" : "—")}
              </div>
              <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
                {t("certificateBody", lang)}
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-end justify-between text-xs">
            <div>
              <div className="text-muted-foreground">
                {isAr ? "التاريخ" : "Date"}
              </div>
              <div className="font-bold">{date}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl mb-0.5">🏆</div>
              <div className="text-[10px] text-muted-foreground">
                {isAr ? `نتيجة الاختبار: ${score}%` : `Exam score: ${score}%`}
              </div>
            </div>
            <div className="text-end">
              <div className="font-script text-primary text-lg italic">
                Affiliate Academy
              </div>
              <div className="text-muted-foreground text-[10px]">
                {isAr ? "توقيع معتمد" : "Authorized signature"}
              </div>
            </div>
          </div>
        </div>
      </div>

      {(onDownload || onClose) && (
        <div className="mt-5 flex gap-2 justify-center">
          {onDownload && (
            <button
              onClick={onDownload}
              className="rounded-lg bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold hover:opacity-90"
            >
              {t("downloadCertificate", lang)}
            </button>
          )}
          {onClose && (
            <button
              onClick={onClose}
              className="rounded-lg border border-border px-4 py-2 text-sm font-semibold hover:bg-muted/60"
            >
              {t("close", lang)}
            </button>
          )}
        </div>
      )}
    </div>
  );
});
