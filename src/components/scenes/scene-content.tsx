"use client";
import { motion } from "framer-motion";
import type { Scene, Lang } from "@/lib/scenes-data";
import { L } from "@/lib/scenes-data";
import { WelcomeScene } from "@/components/scenes/scene-welcome";
import { AffiliateFlowScene } from "@/components/scenes/scene-affiliate-flow";
import { CreateAccountScene } from "@/components/scenes/scene-create-account";
import { DashboardScene } from "@/components/scenes/scene-dashboard";
import { PlanetsScene } from "@/components/scenes/scene-planets";
import { CommissionScene } from "@/components/scenes/scene-commission";
import { ReportsScene } from "@/components/scenes/scene-reports";
import { WithdrawScene } from "@/components/scenes/scene-withdraw";
import { SupportScene } from "@/components/scenes/scene-support";
import { MissionCompleteScene } from "@/components/scenes/scene-complete";

interface Props {
  scene: Scene;
  lang: Lang;
  isMobile: boolean;
}

export function SceneContent({ scene, lang, isMobile }: Props) {
  // Header
  const header = (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mb-6"
    >
      <div className="text-[10px] font-bold tracking-[0.25em] uppercase text-amber-300/80 mb-1.5">
        {L(scene.subtitle, lang)}
      </div>
      <h2 className="text-3xl sm:text-4xl font-black text-gradient-amber leading-tight">
        {L(scene.title, lang)}
      </h2>
    </motion.div>
  );

  switch (scene.id) {
    case "welcome":
      return (
        <div>
          {header}
          <WelcomeScene lang={lang} isMobile={isMobile} />
        </div>
      );
    case "what-is-affiliate":
      return (
        <div>
          {header}
          <AffiliateFlowScene items={scene.flow ?? []} lang={lang} isMobile={isMobile} />
        </div>
      );
    case "create-account":
      return (
        <div>
          {header}
          <CreateAccountScene fields={scene.fields ?? []} lang={lang} isMobile={isMobile} />
        </div>
      );
    case "dashboard":
      return (
        <div>
          {header}
          <DashboardScene tiles={scene.tiles ?? []} lang={lang} isMobile={isMobile} />
        </div>
      );
    case "marketing-planets":
      return (
        <div>
          {header}
          <PlanetsScene planets={scene.planets ?? []} lang={lang} isMobile={isMobile} />
        </div>
      );
    case "commission":
      return (
        <div>
          {header}
          <CommissionScene metrics={scene.metrics ?? []} lang={lang} isMobile={isMobile} />
        </div>
      );
    case "reports":
      return (
        <div>
          {header}
          <ReportsScene rows={scene.rows ?? []} lang={lang} isMobile={isMobile} />
        </div>
      );
    case "withdraw":
      return (
        <div>
          {header}
          <WithdrawScene
            methods={scene.methods ?? []}
            timeline={scene.timeline ?? []}
            lang={lang}
            isMobile={isMobile}
          />
        </div>
      );
    case "support":
      return (
        <div>
          {header}
          <SupportScene crew={scene.crew ?? []} lang={lang} isMobile={isMobile} />
        </div>
      );
    case "mission-complete":
      return (
        <div>
          {header}
          <MissionCompleteScene lang={lang} isMobile={isMobile} />
        </div>
      );
    default:
      return null;
  }
}
