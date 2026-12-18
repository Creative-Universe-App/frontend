"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@react-spectrum/s2/Button";
import { Skeleton } from "@react-spectrum/s2/Skeleton";
import { Text } from "@react-spectrum/s2/Text";
import { Avatar } from "@react-spectrum/s2/Avatar";
import { portalCsrfToken, type OnboardingDepartment } from "@/lib/portalSession";
import type { PrototypeAccount } from "@/providers/prototypeAccount";

type Profile = {
  id: number;
  name: string | null;
  username: string;
  email: string | null;
  whatsapp_number: string | null;
  department_code: string | null;
  department_name: string | null;
  role: string;
  provider: "local" | "doran";
  photo_url: string | null;
  can_change_password: boolean;
};

type Device = { id: number; device_label: string | null; last_activity_at: string };
type History = { id: number; reason_code: string; created_at: string };
type Theme = "auto" | "light" | "dark";

export const accountPhotoChanged = "portal-account-photo-changed";

export function accountPhotoSrc(photoUrl: string | null) {
  return photoUrl ? `/api/portal/account/photo?v=${Date.now()}` : null;
}

export async function accountRequest<T>(path = "", init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");
  if (init.method && init.method !== "GET") {
    headers.set("X-XSRF-TOKEN", await portalCsrfToken());
    if (typeof init.body === "string") headers.set("Content-Type", "application/json");
  }
  const response = await fetch(`/api/portal/account${path}`, { ...init, headers, cache: "no-store" });
  if (response.status === 401) throw new AccountSessionExpired();
  if (response.status === 403 && !path && !init.method) {
    const session = await fetch("/api/portal/session", { headers: { Accept: "application/json" }, cache: "no-store", signal: init.signal });
    if (session.status === 401) throw new AccountSessionExpired();
    if (session.ok) {
      const { state } = await session.json();
      if (state === "onboarding_required" || state === "pending") {
        throw new AccountSessionExpired(state === "pending" ? "/onboarding/status" : "/onboarding");
      }
    }
  }
  if (!response.ok) {
    if (path === "/photo") {
      switch (response.status) {
        case 403: throw new Error("Your account does not have permission to change this photo.");
        case 413: throw new Error("The photo is larger than the server allows. Choose a smaller file.");
        case 419: throw new Error("Your session expired. Refresh the page and try again.");
        case 422: {
          const validation = await response.json().catch(() => null);
          throw new Error(validation?.errors?.photo?.[0] ?? "The server could not read this photo. Choose a valid JPEG, PNG, or WebP.");
        }
        case 429: throw new Error("Too many photo requests. Wait a moment and try again.");
      }
      if (response.status >= 500) {
        throw new Error(`The server could not update your photo (HTTP ${response.status}). Try again shortly.`);
      }
    }
    const validation = response.status === 422 ? await response.json() : null;
    throw new Error(validation?.message ?? "The account request could not be completed.");
  }
  return response.status === 204 ? undefined as T : response.json();
}

class AccountSessionExpired extends Error {
  constructor(readonly destination = "/login") { super("The current session cannot access account settings."); }
}

function utcDate(date: string) {
  return date.includes("T") ? date : date.replace(" ", "T") + "Z";
}

type Data = {
  profile: Profile;
  account: PrototypeAccount;
  departments: OnboardingDepartment[];
  history: History[];
  preferences?: { theme: Theme; language_code: "id" };
};

const AccountContext = createContext<(Data & {
  refresh: () => Promise<void>;
  request: typeof accountRequest;
}) | null>(null);

export function useAccountData() {
  const data = useContext(AccountContext);
  if (!data) throw new Error("AccountData is required");
  return data;
}

async function loadAccount(section: string | undefined, signal?: AbortSignal): Promise<Data> {
  const profile = await accountRequest<Profile>("", { signal });
  const [departments, security, history, preferences] = await Promise.all([
    section === "profile" && profile.role === "member" && profile.provider === "doran"
      ? accountRequest<{ departments: OnboardingDepartment[] }>("/departments", { signal }) : null,
    section === "security"
      ? accountRequest<{ current_device_id: number; devices: Device[] }>("/devices", { signal }) : null,
    section === "security"
      ? accountRequest<{ data: History[] }>("/history?type=sign-in", { signal }) : null,
    section === "preferences"
      ? accountRequest<Data["preferences"]>("/preferences", { signal }) : undefined,
  ]);

  return {
    profile,
    departments: departments?.departments ?? [],
    history: (history?.data ?? []).map(event => ({ ...event, created_at: utcDate(event.created_at) })),
    preferences,
    account: {
      name: profile.name ?? profile.username,
      avatarSrc: accountPhotoSrc(profile.photo_url),
      username: profile.username,
      email: profile.email,
      whatsapp: profile.whatsapp_number,
      division: profile.department_name ?? profile.department_code ?? "—",
      roleLabel: profile.role.split("_").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" "),
      source: profile.provider === "doran" ? "Doran" : "Lokal",
      devices: (security?.devices ?? []).map(device => ({
        id: String(device.id),
        device: device.device_label ?? "Unknown device",
        browser: "",
        kind: /mobile|iphone|android/i.test(device.device_label ?? "") ? "mobile" : "desktop",
        activeAt: utcDate(device.last_activity_at),
        current: device.id === security?.current_device_id,
      })),
    },
  };
}

export default function AccountData({ section, children, loadingFallback }: {
  section?: string;
  children: ReactNode;
  loadingFallback?: ReactNode;
}) {
  const router = useRouter();
  const [data, setData] = useState<Data>();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    loadAccount(section, controller.signal).then(result => {
      if (!controller.signal.aborted) setData(result);
    }).catch(error => {
      if (controller.signal.aborted) return;
      if (error instanceof AccountSessionExpired) router.replace(error.destination);
      else setFailed(true);
    });
    return () => controller.abort();
  }, [attempt, router, section]);

  async function request<T>(path?: string, init?: RequestInit) {
    try {
      return await accountRequest<T>(path, init);
    } catch (error) {
      if (error instanceof AccountSessionExpired) router.replace(error.destination);
      throw error;
    }
  }

  if (!data) return failed ? (
    <div className="flex flex-col items-start gap-4 py-8">
      <p role="alert">Account details could not be loaded.</p>
      <Button onPress={() => { setFailed(false); setAttempt(value => value + 1); }}>Try again</Button>
    </div>
  ) : loadingFallback ?? (
    <div role="status" aria-label="Loading account" className="w-full px-4 py-8 md:px-6">
      <Skeleton isLoading>
      <div aria-hidden="true" className="mx-auto max-w-[1640px] space-y-8">
        <Text>Account overview</Text>
        <div className="grid gap-8 lg:grid-cols-[3fr_1fr]">
          <div className="flex flex-col items-start gap-6 p-6">
            <Text>Account details</Text>
            {[1, 2, 3, 4].map(item => <Text key={item}>Account information and details</Text>)}
          </div>
          <div className="flex flex-col items-center gap-4 p-6">
            <Avatar size={80} />
            <Text>Account name</Text>
            <Text>Account information</Text>
          </div>
        </div>
      </div>
      </Skeleton>
    </div>
  );

  return <AccountContext.Provider value={{ ...data, request, refresh: async () => setData(await loadAccount(section)) }}>{children}</AccountContext.Provider>;
}
