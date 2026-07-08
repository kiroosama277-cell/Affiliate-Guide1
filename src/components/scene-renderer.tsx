"use client";
import type { Lang } from "@/lib/topics-data";
import { SceneCanvas, Caption } from "@/components/scene-primitives";
import {
  WithdrawScenes,
  GetPlayersScenes,
  CommissionScenes,
  RegisterScenes,
  ChangeEmailScenes,
  DemoScenes,
  SupportScenes,
  DashboardScenes,
} from "@/components/scenes";
import type { ComponentType } from "react";

interface Props {
  topicId: string;
  sceneId: string;
  topicColor: string;
  caption: string;
  lang: Lang;
}

const TOPIC_MAP: Record<string, Record<string, ComponentType<{ topicColor: string; lang: Lang }>>> = {
  withdraw: WithdrawScenes,
  "get-players": GetPlayersScenes,
  commission: CommissionScenes,
  register: RegisterScenes,
  "change-email": ChangeEmailScenes,
  "demo-account": DemoScenes,
  support: SupportScenes,
  dashboard: DashboardScenes,
};

export function SceneRenderer({ topicId, sceneId, topicColor, caption, lang }: Props) {
  const SceneComp = TOPIC_MAP[topicId]?.[sceneId];

  return (
    <SceneCanvas topicColor={topicColor}>
      <div className="flex-1 flex items-center justify-center">
        {SceneComp ? (
          <SceneComp topicColor={topicColor} lang={lang} />
        ) : (
          <div className="text-muted-foreground text-sm">
            Scene not found: {topicId}/{sceneId}
          </div>
        )}
      </div>
      <Caption text={caption} lang={lang} />
    </SceneCanvas>
  );
}
