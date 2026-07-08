import topicsJson from "@/content/topics.json";
import settingsJson from "@/content/settings.json";

export type Lang = "ar" | "en";
export type Localized = { ar: string; en: string };

export interface Scene {
  id: string;
  caption: Localized;
}

export interface Topic {
  id: string;
  icon: string;
  title: Localized;
  subtitle: Localized;
  color: string;
  colorSoft: string;
  scenes: Scene[];
}

export interface TopicsData {
  meta: {
    brand: string;
    tagline: Localized;
    description: Localized;
  };
  ui: Record<string, Localized>;
  topics: Topic[];
}

export interface Settings {
  supportEmail: string;
  affiliateManager: {
    telegram: string;
    whatsapp: string;
  };
  registrationUrl: string;
  socialProof: {
    telegramChannel: string;
  };
}

export const data: TopicsData = topicsJson as unknown as TopicsData;
export const settings: Settings = settingsJson as unknown as Settings;

export function ui(key: string, lang: Lang): string {
  const entry = data.ui[key];
  if (!entry) return key;
  return entry[lang];
}

export function L(loc: Localized, lang: Lang): string {
  return loc[lang];
}

export function getTopic(id: string): Topic | undefined {
  return data.topics.find((t) => t.id === id);
}
