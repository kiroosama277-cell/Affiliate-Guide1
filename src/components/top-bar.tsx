"use client";
import { useTheme } from "next-themes";
import { useAppStore } from "@/lib/store";
import { t } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Progress } from "@/components/ui/progress";
import {
  Search,
  Sun,
  Moon,
  Languages,
  GraduationCap,
  Shield,
  User2,
} from "lucide-react";
import { useIsHydrated } from "@/hooks/use-is-hydrated";

interface Props {
  onOpenSearch: () => void;
  onOpenAdmin: () => void;
}

export function TopBar({ onOpenSearch, onOpenAdmin }: Props) {
  const { theme, setTheme } = useTheme();
  const { lang, toggleLang, role, setRole, completedStages } = useAppStore();
  const mounted = useIsHydrated();

  const totalStages = 15;
  const pct = Math.round((completedStages.length / totalStages) * 100);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="flex items-center gap-2 sm:gap-4 px-3 sm:px-5 h-14">
        {/* Brand */}
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-accent grid place-items-center text-primary-foreground shrink-0 shadow-md">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div className="hidden sm:block min-w-0">
            <div className="text-sm font-bold leading-tight truncate">
              {t("brandName", lang)}
            </div>
            <div className="text-[10px] text-muted-foreground leading-tight truncate">
              {t("brandTagline", lang)}
            </div>
          </div>
        </div>

        {/* Search trigger */}
        <button
          onClick={onOpenSearch}
          className="flex-1 max-w-md mx-auto flex items-center gap-2 rounded-full border border-border bg-muted/40 px-3 py-1.5 text-xs text-muted-foreground hover:border-primary/40 hover:bg-muted/70 transition"
        >
          <Search className="w-3.5 h-3.5" />
          <span className="truncate">{t("searchPlaceholder", lang)}</span>
        </button>

        {/* Progress (desktop) */}
        <div className="hidden md:flex items-center gap-2 min-w-[140px]">
          <div className="flex-1">
            <div className="text-[10px] text-muted-foreground mb-0.5 flex justify-between">
              <span>{t("progress", lang)}</span>
              <span className="font-bold text-foreground">{pct}%</span>
            </div>
            <Progress value={pct} className="h-1.5" />
          </div>
        </div>

        {/* Theme */}
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="w-9 h-9 rounded-full grid place-items-center hover:bg-muted/70 transition shrink-0"
          aria-label={theme === "dark" ? t("lightMode", lang) : t("darkMode", lang)}
        >
          {mounted && theme === "dark" ? (
            <Sun className="w-4 h-4" />
          ) : (
            <Moon className="w-4 h-4" />
          )}
        </button>

        {/* Language */}
        <button
          onClick={toggleLang}
          className="w-9 h-9 rounded-full grid place-items-center hover:bg-muted/70 transition shrink-0"
          aria-label="language"
        >
          <Languages className="w-4 h-4" />
        </button>

        {/* Role switch */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="px-2 gap-1.5 h-9">
              {role === "admin" ? (
                <Shield className="w-4 h-4 text-primary" />
              ) : (
                <User2 className="w-4 h-4 text-muted-foreground" />
              )}
              <span className="hidden sm:inline text-xs">
                {role === "admin" ? t("roleAdmin", lang) : t("roleAffiliate", lang)}
              </span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuItem
              onClick={() => setRole("affiliate")}
              className="gap-2"
            >
              <User2 className="w-4 h-4" /> {t("roleAffiliate", lang)}
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => {
                setRole("admin");
                onOpenAdmin();
              }}
              className="gap-2"
            >
              <Shield className="w-4 h-4" /> {t("roleAdmin", lang)}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
