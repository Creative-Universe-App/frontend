import type { Metadata } from "next";
import { headers } from "next/headers";
import ODCSWorkspace from "@/components/ODCS/ODCSWorkspace";

export const metadata: Metadata = { title: "ODCS" };

async function readInitialRole(): Promise<string | null> {
  if (process.env.NODE_ENV !== "development") return null;

  const staging = process.env.CU_PORTAL_STAGING === "1";
  const localOrigin = process.env.CU_LOCAL_LOGIN_ORIGIN;
  const gatewayToken = process.env.CU_STAGING_PORTAL_GATEWAY_TOKEN;
  if (staging ? !gatewayToken : !localOrigin || !/^http:\/\/127\.0\.0\.1:\d{1,5}$/.test(localOrigin)) return null;

  const cookie = (await headers()).get("cookie");
  if (!cookie) return null;

  const upstream = staging ? "https://creative.doran.id/stage" : localOrigin;
  const upstreamHeaders = new Headers({ Accept: "application/json", Cookie: cookie });
  if (staging && gatewayToken) upstreamHeaders.set("X-CU-Staging-Gateway", gatewayToken);

  try {
    const response = await fetch(`${upstream}/api/portal/session`, {
      headers: upstreamHeaders,
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(4_000),
    });
    if (!response.ok) return null;
    const payload: { state?: unknown; role?: unknown } = await response.json();
    return payload.state === "completed" && typeof payload.role === "string" ? payload.role : null;
  } catch {
    return null;
  }
}

export default async function ODCSPage() {
  return <ODCSWorkspace initialPortalRole={await readInitialRole()} />;
}
