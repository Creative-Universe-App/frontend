import { portalSessionChangeKey, readPortalBootstrap, rememberBootstrappedSessionChange } from "@/lib/portalBootstrap";

export function readPortalSessionChange(): string | null {
  try {
    return window.localStorage.getItem(portalSessionChangeKey);
  } catch {
    return null;
  }
}

export function notifyPortalSessionChanged(): void {
  try {
    const change = `${Date.now()}:${Math.random()}`;
    window.localStorage.setItem(portalSessionChangeKey, change);
    rememberBootstrappedSessionChange(change);
  } catch {
    // Session commands still work when browser storage is unavailable.
  }
}

export function portalSessionScope(pathname: string): string {
  return pathname === "/odcs" || pathname === "/messages" || pathname === "/notifications" || pathname === "/account" || pathname.startsWith("/account/") ? "/" : pathname;
}

function requestPortalCsrf() {
  return fetch("/api/portal/csrf", {
    headers: { Accept: "application/json" },
    cache: "no-store",
  });
}

export async function preparePortalCsrf(): Promise<Response> {
  return await readPortalBootstrap("/api/portal/csrf") ?? requestPortalCsrf();
}

function readPortalCsrfCookie(): string | null {
  const prefix = "XSRF-TOKEN=";
  const cookie = document.cookie.split("; ").find((value) => value.startsWith(prefix));
  return cookie ? decodeURIComponent(cookie.slice(prefix.length)) : null;
}

export async function portalCsrfToken(prepared?: Response | null): Promise<string> {
  const preparedToken = prepared?.status === 204 ? readPortalCsrfCookie() : null;
  if (preparedToken) return preparedToken;

  const response = await requestPortalCsrf();
  const token = readPortalCsrfCookie();
  if (response.status !== 204 || !token) throw new Error("Portal CSRF bootstrap failed");
  return token;
}

export async function signOutOfPortal(): Promise<void> {
  const token = await portalCsrfToken();
  const response = await fetch("/api/portal/logout", {
    method: "POST",
    headers: { Accept: "application/json", "X-XSRF-TOKEN": token },
  });
  if (response.status !== 204 && response.status !== 401) {
    throw new Error("Portal sign-out failed");
  }
  notifyPortalSessionChanged();
}

export type OnboardingDepartment = { code: string; name: string };

type OnboardingStatus =
  | { state: "onboarding_required"; name: string | null; departments: OnboardingDepartment[] }
  | { state: "pending" | "completed" | "rejected" | "sign_in" };

export async function getOnboardingStatus(signal: AbortSignal): Promise<OnboardingStatus> {
  const response = await fetch("/api/portal/onboarding", {
    headers: { Accept: "application/json" },
    cache: "no-store",
    signal,
  });
  if (response.status === 401 || response.status === 403) return { state: "sign_in" };
  if (!response.ok) throw new Error("Could not load onboarding.");
  return response.json();
}
