"use client";
import { useSyncExternalStore } from "react";

// SSR-safe "has hydrated" flag without setState-in-effect.
const subscribe = () => () => {};
const getSnapshot = () => true; // after hydration on the client
const getServerSnapshot = () => false;

export function useIsHydrated(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
