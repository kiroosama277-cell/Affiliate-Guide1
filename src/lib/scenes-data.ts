import scenesJson from "@/content/scenes.json";

export type Lang = "ar" | "en";
export type Localized = { ar: string; en: string };

export interface FlowItem {
  label: Localized;
  icon: string;
  color: string;
}
export interface FieldItem {
  name: Localized;
  hint: Localized;
}
export interface TileItem {
  name: string;
  color: string;
  desc: Localized;
}
export interface PlanetItem {
  name: string;
  color: string;
  icon: string;
}
export interface MetricItem {
  label: Localized;
  value: number;
  prefix?: string;
  color: string;
}
export interface ReportRow {
  date: string;
  players: number;
  ftd: number;
  comm: string;
}
export interface MethodItem {
  name: Localized;
  color: string;
  desc: Localized;
}
export interface CrewItem {
  name: Localized;
  color: string;
  emoji: string;
}

export interface Scene {
  id: string;
  title: Localized;
  subtitle: Localized;
  robotLine: Localized;
  cta?: "startJourney" | "exploreDashboard";
  flow?: FlowItem[];
  fields?: FieldItem[];
  tiles?: TileItem[];
  planets?: PlanetItem[];
  metrics?: MetricItem[];
  rows?: ReportRow[];
  methods?: MethodItem[];
  timeline?: Localized[];
  crew?: CrewItem[];
}

export interface ScenesData {
  meta: {
    brand: Localized;
    tagline: Localized;
    robotName: Localized;
    totalScenes: number;
  };
  ui: Record<string, Localized>;
  scenes: Scene[];
}

export const data: ScenesData = scenesJson as unknown as ScenesData;

export function ui(key: string, lang: Lang): string {
  const entry = data.ui[key];
  if (!entry) return key;
  return entry[lang];
}

export function L(localized: Localized, lang: Lang): string {
  return localized[lang];
}
