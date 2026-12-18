"use client";

import { readAccountBootstrap } from "@/lib/accountBootstrap";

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

    const controller = new AbortController();

    async function checkSession() {
      try {
        const initialResponse = await readAccountBootstrap("/api/portal/session", controller.signal);
        const response = initialResponse ?? await fetch("/api/portal/session", {
          headers: { Accept: "application/json" },
          cache: "no-store",
          signal: controller.signal,
        });
        if (controller.signal.aborted) return;

        if (response.status === 401 || response.status === 403) {
          if (scope === "/") router.replace("/login");
          return;
        }
        if (!response.ok) throw new Error("Session check failed");

        const session: { state?: unknown; role?: unknown } = await response.json();
        if (controller.signal.aborted) return;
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
        if (!controller.signal.aborted) setResult({ scope, status: "unavailable", role: null });
      }
    }

    function checkOnReturn() {
      if (document.visibilityState === "visible") void checkSession();
    }

    void checkSession();
    document.addEventListener("visibilitychange", checkOnReturn);
    return () => {
      controller.abort();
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
