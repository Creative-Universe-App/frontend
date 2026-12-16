"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { HomeRole } from "@/components/Home";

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
  const pathname = usePathname();
  const router = useRouter();
  const [result, setResult] = useState<{
    pathname: string;
    status: Exclude<SessionStatus, "checking">;
    role: HomeRole | null;
  } | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [previousPathname, setPreviousPathname] = useState(pathname);
  if (pathname !== previousPathname) {
    setPreviousPathname(pathname);
    setResult(null);
  }

  useEffect(() => {
    if (pathname === "/login" || pathname === "/onboarding" || pathname.startsWith("/onboarding/") ||
        pathname === "/playground" || pathname.startsWith("/playground/")) return;

    const controller = new AbortController();

    async function checkSession() {
      try {
        const response = await fetch("/api/portal/session", {
          headers: { Accept: "application/json" },
          cache: "no-store",
          signal: controller.signal,
        });
        if (controller.signal.aborted) return;

        if (response.status === 401 || response.status === 403) {
          if (pathname === "/") router.replace("/login");
          return;
        }
        if (!response.ok) throw new Error("Session check failed");

        const session: { state?: unknown; role?: unknown } = await response.json();
        if (controller.signal.aborted) return;
        if (session.state === "onboarding_required" || session.state === "pending") {
          if (pathname === "/") {
            router.replace(session.state === "pending" ? "/onboarding/status" : "/onboarding");
          }
          return;
        }

        const role = typeof session.role === "string" ? homeRoles.get(session.role) : undefined;
        if (session.state !== "completed" || !role) throw new Error("Unexpected session");
        setResult({ pathname, status: "authenticated", role });
      } catch {
        if (!controller.signal.aborted) setResult({ pathname, status: "unavailable", role: null });
      }
    }

    void checkSession();
    return () => controller.abort();
  }, [pathname, router, attempt]);

  function retrySession() {
    setResult(null);
    setAttempt(value => value + 1);
  }

  return (
    <PrototypeRoleContext.Provider value={{
      role: result?.pathname === pathname ? result.role : null,
      sessionStatus: result?.pathname === pathname ? result.status : "checking",
      retrySession,
    }}>
      {children}
    </PrototypeRoleContext.Provider>
  );
}
