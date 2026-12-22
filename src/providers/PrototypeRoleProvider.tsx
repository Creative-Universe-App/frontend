"use client";

import { portalSessionTimeoutMs, readPortalBootstrap } from "@/lib/portalBootstrap";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { HomeRole } from "@/components/Home";
import { portalSessionScope, readPortalSessionChange, rememberPortalRoleHint } from "@/lib/portalSession";

const homeRoles = new Map<string, HomeRole>([
  ["admin", "admin"],
  ["member", "user"],
  ["creative_designer", "creative"],
  ["creative_video", "creative"],
  ["content_creator", "creative"],
  ["creative_video_analyst", "creative"],
  ["manager", "leader"],
  ["spv", "leader"],
]);

const PrototypeRoleContext = createContext<{
  role: HomeRole | null;
  portalRole: string | null;
  sessionStatus: "checking" | "authenticated" | "error";
} | null>(null);

export function usePrototypeRole() {
  const context = useContext(PrototypeRoleContext);
  if (!context) throw new Error("usePrototypeRole requires PrototypeRoleProvider");
  return context;
}

export function PrototypeRoleProvider({ children }: { children: ReactNode }) {
  const scope = portalSessionScope(usePathname());
  const router = useRouter();
  const [result, setResult] = useState<{
    scope: string;
    role: HomeRole;
    portalRole: string;
  } | null>(null);
  const [previousScope, setPreviousScope] = useState(scope);
  const [failedScope, setFailedScope] = useState<string | null>(null);
  if (scope !== previousScope) {
    setPreviousScope(scope);
    setResult(null);
    setFailedScope(null);
  }

  useEffect(() => {
    if (scope === "/login" || scope === "/onboarding" || scope.startsWith("/onboarding/") ||
        scope === "/playground" || scope.startsWith("/playground/")) return;

    let activeRequest: AbortController | null = null;
    let disposed = false;
    let retryDelay = 1_000;
    let retry: ReturnType<typeof setTimeout> | undefined;

    async function checkSession() {
      if (disposed || activeRequest || document.visibilityState !== "visible" || !navigator.onLine) return;
      clearTimeout(retry);
      const controller = new AbortController();
      const sessionChange = readPortalSessionChange();
      activeRequest = controller;
      let deadline: ReturnType<typeof setTimeout> | undefined;
      try {
        const initialResponse = await readPortalBootstrap("/api/portal/session", controller.signal);
        controller.signal.throwIfAborted();
        if (!initialResponse) deadline = setTimeout(() => controller.abort(), portalSessionTimeoutMs);
        const response = initialResponse ?? await fetch("/api/portal/session", {
          headers: { Accept: "application/json" },
          cache: "no-store",
          signal: controller.signal,
        });
        controller.signal.throwIfAborted();

        if (response.status === 401 || response.status === 403) {
          setFailedScope(null);
          rememberPortalRoleHint(null);
          setResult(null);
          if (scope === "/") router.replace("/login");
          return;
        }
        if (!response.ok) throw new Error("Session check failed");

        const session: { state?: unknown; role?: unknown } = await response.json();
        controller.signal.throwIfAborted();
        if (session.state === "onboarding_required" || session.state === "pending") {
          setFailedScope(null);
          rememberPortalRoleHint(null);
          setResult(null);
          if (scope === "/") {
            router.replace(session.state === "pending" ? "/onboarding/status" : "/onboarding");
          }
          return;
        }

        const portalRole = typeof session.role === "string" ? session.role : "";
        const role = homeRoles.get(portalRole);
        if (session.state !== "completed" || !role) throw new Error("Unexpected session");
        if (sessionChange === readPortalSessionChange()) rememberPortalRoleHint(portalRole);
        retryDelay = 1_000;
        setFailedScope(null);
        setResult({ scope, role, portalRole });
      } catch {
        if (!disposed) setFailedScope(scope);
        if (!disposed && navigator.onLine) {
          retry = setTimeout(() => void checkSession(), retryDelay);
          retryDelay = Math.min(retryDelay * 2, 15_000);
        }
      } finally {
        clearTimeout(deadline);
        activeRequest = null;
      }
    }

    void checkSession();
    document.addEventListener("visibilitychange", checkSession);
    window.addEventListener("online", checkSession);
    return () => {
      disposed = true;
      clearTimeout(retry);
      activeRequest?.abort();
      document.removeEventListener("visibilitychange", checkSession);
      window.removeEventListener("online", checkSession);
    };
  }, [scope, router]);

  const role = result?.scope === scope ? result.role : null;

  return (
    <PrototypeRoleContext.Provider value={{
      role,
      portalRole: result?.scope === scope ? result.portalRole : null,
      sessionStatus: role ? "authenticated" : failedScope === scope ? "error" : "checking",
    }}>
      {children}
    </PrototypeRoleContext.Provider>
  );
}
