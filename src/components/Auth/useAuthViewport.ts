"use client";

import { useSyncExternalStore } from "react";

const desktopQuery = "(min-width: 1024px)";
function subscribe(onChange: () => void) {
  const media = window.matchMedia(desktopQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export function useAuthViewport() {
  const isDesktop = useSyncExternalStore(subscribe, () => window.matchMedia(desktopQuery).matches, () => false);
  return { isDesktop, fieldSize: isDesktop ? "L" as const : "M" as const, buttonSize: isDesktop ? "M" as const : "L" as const };
}
