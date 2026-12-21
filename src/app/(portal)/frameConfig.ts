import type { SharedFrameConfig } from "@/components/Layout/AppShell";

export const profileFrame = { variant: "header-only" } as const satisfies SharedFrameConfig;
export const settingsFrame = {
  variant: "header-side",
  sideNav: { stateControl: "hamburger" },
} as const satisfies SharedFrameConfig;

const odcsFrame = {
  variant: "header-side",
  sideNav: { stateControl: "hamburger", minimizedStyle: "full" },
} as const satisfies SharedFrameConfig;

const initialFrames: Partial<Record<string, SharedFrameConfig>> = {
  "/odcs": odcsFrame,
  "/account": profileFrame,
  "/notifications": profileFrame,
  "/account/settings": settingsFrame,
};

export function getPortalFrame(pathname: string) {
  return initialFrames[pathname];
}
