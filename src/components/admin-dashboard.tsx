"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { stages } from "@/lib/curriculum";
import { t } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Users,
  Award,
  TrendingUp,
  Calendar,
  Send,
  Bell,
  BarChart3,
  GraduationCap,
  Shield,
} from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
  lang: Lang;
}

// Demo admin data
const demoUsers = [
  { id: 1, name: "Ahmed S.", stage: 14, certified: true, lastActive: "2h ago" },
  { id: 2, name: "Sara K.", stage: 8, certified: false, lastActive: "1d ago" },
  { id: 3, name: "Omar R.", stage: 12, certified: false, lastActive: "3h ago" },
  { id: 4, name: "Lina M.", stage: 14, certified: true, lastActive: "5h ago" },
  { id: 5, name: "Yousef A.", stage: 5, certified: false, lastActive: "30m ago" },
  { id: 6, name: "Hana T.", stage: 11, certified: false, lastActive: "1h ago" },
];

const demoTopQuestions = [
  { q_ar: "كيف أسحب؟", q_en: "How to withdraw?", count: 142 },
  { q_ar: "ما هو FTD؟", q_en: "What is FTD?", count: 98 },
  { q_ar: "كيف أغيّر البريد؟", q_en: "How to change email?", count: 76 },
  { q_ar: "متى تصل العمولة؟", q_en: "When does commission arrive?", count: 64 },
  { q_ar: "كيف أرفع نسبة العمولة؟", q_en: "How to raise commission rate?", count: 41 },
];

const recentNotifications = [
  { ar: "تم تحديث سياسة السحب — الحد الأدنى الآن $100", en: "Withdrawal policy updated — minimum now $100", time: "2h" },
  { ar: "درس جديد: استراتيجيات TikTok 2026", en: "New lesson: TikTok strategies 2026", time: "1d" },
  { ar: "صيانة مجدولة يوم السبت 2–4 صباحاً", en: "Scheduled maintenance Sat 2–4 AM", time: "3d" },
];

export function AdminDashboard({ open, onClose, lang }: Props) {
  const { completedStages } = useAppStore();
  const isAr = lang === "ar";
  const [notifTitle, setNotifTitle] = useState("");
  const [notifBody, setNotifBody] = useState("");
  const [sentList, setSentList] = useState<{ title: string; body: string }[]>([]);

  const certified = demoUsers.filter((u) => u.certified).length;
  const avg =
    Math.round(
      (demoUsers.reduce((a, u) => a + u.stage, 0) / demoUsers.length / 15) * 100
    ) || 0;
  const activeToday = demoUsers.filter((u) =>
    u.lastActive.includes("m") || u.lastActive.includes("h")
  ).length;

  const handleSend = () => {
    if (!notifTitle.trim()) return;
    setSentList((s) => [{ title: notifTitle, body: notifBody }, ...s]);
    setNotifTitle("");
    setNotifBody("");
  };

  return (
    <Sheet open={open} onOpenChange={(v) => !v && onClose()}>
      <SheetContent
        side={isAr ? "right" : "left"}
        className="w-full sm:max-w-2xl p-0 overflow-y-auto"
      >
        <SheetHeader className="px-5 py-4 border-b border-border sticky top-0 bg-background z-10">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-accent grid place-items-center text-primary-foreground">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <SheetTitle>{t("adminTitle", lang)}</SheetTitle>
              <div className="text-xs text-muted-foreground">
                {t("adminSubtitle", lang)}
              </div>
            </div>
          </div>
        </SheetHeader>

        <div className="p-5 space-y-5">
          {/* KPI grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <KpiCard
              icon={<Users className="w-4 h-4" />}
              label={t("totalLearners", lang)}
              value={demoUsers.length.toString()}
              color="primary"
            />
            <KpiCard
              icon={<Award className="w-4 h-4" />}
              label={t("certifiedLearners", lang)}
              value={certified.toString()}
              color="emerald"
            />
            <KpiCard
              icon={<TrendingUp className="w-4 h-4" />}
              label={t("avgCompletion", lang)}
              value={`${avg}%`}
              color="accent"
            />
            <KpiCard
              icon={<Calendar className="w-4 h-4" />}
              label={t("activeToday", lang)}
              value={activeToday.toString()}
              color="amber"
            />
          </div>

          {/* Completion chart */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-primary" />
                {isAr ? "إكمال الدروس" : "Lesson completion"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {stages.slice(0, 8).map((s, i) => {
                const v = Math.round(80 - i * 8 + (i % 2) * 4);
                return (
                  <div key={s.id} className="flex items-center gap-2 text-xs">
                    <div className="w-32 truncate text-muted-foreground">
                      {s.title[lang]}
                    </div>
                    <Progress value={v} className="h-1.5 flex-1" />
                    <div className="w-8 text-end font-bold">{v}%</div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Top questions */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-accent" />
                {t("adminQuestions", lang)}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-1.5">
              {demoTopQuestions.map((q, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between text-xs rounded-md bg-muted/40 px-3 py-2"
                >
                  <span>{isAr ? q.q_ar : q.q_en}</span>
                  <Badge variant="secondary" className="font-bold">
                    {q.count}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Users table */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Users className="w-4 h-4 text-primary" />
                {t("adminUsers", lang)}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border border-border overflow-hidden">
                <div className="grid grid-cols-4 bg-muted/60 text-[10px] font-bold px-3 py-2">
                  <div>{isAr ? "الاسم" : "Name"}</div>
                  <div>{isAr ? "المرحلة" : "Stage"}</div>
                  <div>{isAr ? "الشهادة" : "Certified"}</div>
                  <div>{isAr ? "آخر نشاط" : "Last active"}</div>
                </div>
                {demoUsers.map((u) => (
                  <div
                    key={u.id}
                    className="grid grid-cols-4 px-3 py-2 text-xs border-t border-border/40"
                  >
                    <div className="font-semibold">{u.name}</div>
                    <div>
                      {u.stage + 1}/{stages.length}
                    </div>
                    <div>
                      {u.certified ? (
                        <Badge className="bg-emerald-500/15 text-emerald-600 border-0">
                          ✓
                        </Badge>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </div>
                    <div className="text-muted-foreground">{u.lastActive}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Publish notification */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Send className="w-4 h-4 text-accent" />
                {t("publishNotification", lang)}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Input
                value={notifTitle}
                onChange={(e) => setNotifTitle(e.target.value)}
                placeholder={t("notificationTitle", lang)}
                className="text-sm"
              />
              <Textarea
                value={notifBody}
                onChange={(e) => setNotifBody(e.target.value)}
                placeholder={t("notificationBody", lang)}
                rows={3}
                className="text-sm resize-none"
              />
              <Button
                onClick={handleSend}
                disabled={!notifTitle.trim()}
                size="sm"
                className="gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                {t("send", lang)}
              </Button>
              {sentList.length > 0 && (
                <div className="mt-3 space-y-2 border-t border-border pt-3">
                  <div className="text-[10px] font-bold text-muted-foreground uppercase">
                    {isAr ? "أحدث الإشعارات" : "Recent notifications"}
                  </div>
                  {sentList.map((n, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-lg bg-accent/10 border border-accent/20 px-3 py-2"
                    >
                      <div className="text-xs font-bold text-accent">
                        {n.title}
                      </div>
                      {n.body && (
                        <div className="text-[11px] text-muted-foreground mt-0.5">
                          {n.body}
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent notifications log */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Bell className="w-4 h-4 text-primary" />
                {isAr ? "آخر الإشعارات" : "Recent notifications"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {recentNotifications.map((n, i) => (
                <div
                  key={i}
                  className="flex items-start justify-between text-xs rounded-md bg-muted/40 px-3 py-2"
                >
                  <span className="flex-1">{isAr ? n.ar : n.en}</span>
                  <span className="text-muted-foreground ms-2 shrink-0">
                    {n.time}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function KpiCard({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: "primary" | "accent" | "emerald" | "amber";
}) {
  const cls = {
    primary: "bg-primary/15 text-primary",
    accent: "bg-accent/15 text-accent",
    emerald: "bg-emerald-500/15 text-emerald-600",
    amber: "bg-amber-500/15 text-amber-600",
  }[color];
  return (
    <div className="rounded-xl border border-border bg-card p-3">
      <div className={`w-7 h-7 rounded-lg grid place-items-center mb-2 ${cls}`}>
        {icon}
      </div>
      <div className="text-xl font-bold leading-tight">{value}</div>
      <div className="text-[10px] text-muted-foreground leading-tight mt-0.5">
        {label}
      </div>
    </div>
  );
}
