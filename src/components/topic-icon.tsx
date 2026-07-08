"use client";
import {
  Wallet,
  Users,
  TrendingUp,
  UserPlus,
  Mail,
  Gamepad2,
  LifeBuoy,
  LayoutDashboard,
  type LucideIcon,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  wallet: Wallet,
  users: Users,
  "trending-up": TrendingUp,
  "user-plus": UserPlus,
  mail: Mail,
  "gamepad-2": Gamepad2,
  "life-buoy": LifeBuoy,
  "layout-dashboard": LayoutDashboard,
};

interface Props {
  name: string;
  className?: string;
  strokeWidth?: number;
}

/** Resolves a string icon name (from topics.json) to a Lucide vector icon. */
export function TopicIcon({ name, className, strokeWidth = 1.75 }: Props) {
  const Icon = ICON_MAP[name] ?? LayoutDashboard;
  return <Icon className={className} strokeWidth={strokeWidth} />;
}
