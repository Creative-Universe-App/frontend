"use client";

import { portalSessionTimeoutMs, readPortalBootstrap } from "@/lib/portalBootstrap";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { HomeRole } from "@/components/Home";
import { portalSessionScope } from "@/lib/portalSession";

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

type SessionStatus = "checking" | "authenticated" | "unavailable";

const PrototypeRoleContext = createContext<{
  role: HomeRole | null;
  sessionStatus: SessionStatus;
  retrySession: () => void;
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
    status: Exclude<SessionStatus, "checking">;
    role: HomeRole | null;
  } | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [previousScope, setPreviousScope] = useState(scope);
  if (scope !== previousScope) {
    setPreviousScope(scope);
    setResult(null);
  }

  useEffect(() => {
    if (scope === "/login" || scope === "/onboarding" || scope.startsWith("/onboarding/") ||
        scope === "/playground" || scope.startsWith("/playground/")) return;

    let activeRequest: AbortController | null = null;
    let disposed = false;

    async function checkSession() {
      if (activeRequest) return;
      const controller = new AbortController();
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
          if (scope === "/") router.replace("/login");
          return;
        }
        if (!response.ok) throw new Error("Session check failed");

        const session: { state?: unknown; role?: unknown } = await response.json();
        controller.signal.throwIfAborted();
        if (session.state === "onboarding_required" || session.state === "pending") {
          if (scope === "/") {
            router.replace(session.state === "pending" ? "/onboarding/status" : "/onboarding");
          }
          return;
        }

        const role = typeof session.role === "string" ? homeRoles.get(session.role) : undefined;
        if (session.state !== "completed" || !role) throw new Error("Unexpected session");
        setResult({ scope, status: "authenticated", role });
      } catch {
        if (!disposed) setResult({ scope, status: "unavailable", role: null });
      } finally {
        clearTimeout(deadline);
        activeRequest = null;
      }
    }

    function checkOnReturn() {
      if (document.visibilityState === "visible") void checkSession();
    }

    void checkSession();
    document.addEventListener("visibilitychange", checkOnReturn);
    return () => {
      disposed = true;
      activeRequest?.abort();
      document.removeEventListener("visibilitychange", checkOnReturn);
    };
  }, [scope, router, attempt]);

  function retrySession() {
    setResult(null);
    setAttempt(value => value + 1);
  }

  return (
    <PrototypeRoleContext.Provider value={{
      role: result?.scope === scope ? result.role : null,
      sessionStatus: result?.scope === scope ? result.status : "checking",
      retrySession,
    }}>
      {children}
    </PrototypeRoleContext.Provider>
  );
}
