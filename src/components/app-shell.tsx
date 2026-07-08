"use client";
import { useEffect, useState, useRef } from "react";
import { useAppStore } from "@/lib/store";
import { t } from "@/lib/i18n";
import { TopBar } from "@/components/top-bar";
import { Sidebar } from "@/components/sidebar";
import { StageView } from "@/components/stage-view";
import { SearchDialog } from "@/components/search-dialog";
import { AdminDashboard } from "@/components/admin-dashboard";
import { Menu, GraduationCap } from "lucide-react";

export function AppShell() {
  const { lang, role, searchOpen, setSearchOpen, setCurrentStage, learnerName, setLearnerName } =
    useAppStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const nameAskedRef = useRef(false);

  // Sync <html dir> & <html lang> with the language
  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    html.setAttribute("lang", lang);
  }, [lang]);

  // Ask learner's name once per session (skip on admin role)
  useEffect(() => {
    if (nameAskedRef.current) return;
    if (role === "affiliate" && !learnerName) {
      nameAskedRef.current = true;
      const name = window.prompt(
        lang === "ar"
          ? "ما اسمك ليظهر على الشهادة؟ (يمكن تخطيه)"
          : "What's your name for the certificate? (can skip)",
        ""
      );
      if (name && name.trim()) setLearnerName(name.trim());
    }
  }, [role, learnerName, lang, setLearnerName]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <TopBar
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      <div className="flex flex-1 relative">
        {/* Mobile sidebar toggle */}
        <button
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden fixed bottom-5 z-30 w-12 h-12 rounded-full bg-primary text-primary-foreground shadow-xl grid place-items-center"
          style={{ insetInlineEnd: "1.25rem" }}
          aria-label="menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <main className="flex-1 min-w-0">
          <StageView lang={lang} onOpenSidebar={() => setSidebarOpen(true)} />
        </main>
      </div>

      <Footer lang={lang} />

      <SearchDialog
        lang={lang}
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onPickStage={(i) => setCurrentStage(i)}
      />

      <AdminDashboard
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        lang={lang}
      />
    </div>
  );
}

function Footer({ lang }: { lang: "ar" | "en" }) {
  return (
    <footer className="mt-auto border-t border-border bg-card/50 px-5 py-4">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-primary to-accent grid place-items-center">
            <GraduationCap className="w-3.5 h-3.5 text-primary-foreground" />
          </div>
          <span className="font-bold text-foreground">
            {t("brandName", lang)}
          </span>
          <span>· © 2026 · {t("allRightsReserved", lang)}</span>
        </div>
        <div className="flex items-center gap-3">
          <span>v1.0</span>
          <span className="opacity-50">|</span>
          <span>AR · EN</span>
          <span className="opacity-50">|</span>
          <span>15 {lang === "ar" ? "مرحلة" : "stages"}</span>
        </div>
      </div>
    </footer>
  );
}
