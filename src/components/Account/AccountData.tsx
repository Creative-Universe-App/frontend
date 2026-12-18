"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@react-spectrum/s2/Button";
import { portalCsrfToken, type OnboardingDepartment } from "@/lib/portalSession";
import type { PrototypeAccount } from "@/providers/prototypeAccount";
import type { SettingsSectionId } from "./Settings/settings.config";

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

type AccountSection = SettingsSectionId | "overview";
type PanelData = {
  departments?: Data["departments"];
  devices?: PrototypeAccount["devices"];
  history?: Data["history"];
  preferences?: Data["preferences"];
};

async function loadProfile(signal?: AbortSignal) {
  const profile = await accountRequest<Profile>("", { signal });
  return { profile, avatarSrc: accountPhotoSrc(profile.photo_url) };
}

async function loadPanel(section: AccountSection, profile: Profile, signal?: AbortSignal): Promise<PanelData> {
  switch (section) {
    case "profile":
      return profile.role === "member" && profile.provider === "doran"
        ? accountRequest<{ departments: OnboardingDepartment[] }>("/departments", { signal })
        : {};
    case "security": {
      const [security, history] = await Promise.all([
        accountRequest<{ current_device_id: number; devices: Device[] }>("/devices", { signal }),
        accountRequest<{ data: History[] }>("/history?type=sign-in", { signal }),
      ]);
      return {
        devices: security.devices.map(device => ({
          id: String(device.id),
          device: device.device_label ?? "Unknown device",
          browser: "",
          kind: /mobile|iphone|android/i.test(device.device_label ?? "") ? "mobile" : "desktop",
          activeAt: utcDate(device.last_activity_at),
          current: device.id === security.current_device_id,
        })),
        history: history.data.map(event => ({ ...event, created_at: utcDate(event.created_at) })),
      };
    }
    case "preferences":
      return { preferences: await accountRequest<Data["preferences"]>("/preferences", { signal }) };
    case "overview":
      return {};
  }
}

export default function AccountData({ section = "overview", children, loadingFallback }: {
  section?: AccountSection;
  children: ReactNode;
  loadingFallback: ReactNode;
}) {
  const router = useRouter();
  const [shared, setShared] = useState<Awaited<ReturnType<typeof loadProfile>>>();
  const [panels, setPanels] = useState<Partial<Record<AccountSection, PanelData>>>({});
  const [profileFailed, setProfileFailed] = useState(false);
  const [failedPanel, setFailedPanel] = useState<AccountSection>();
  const [expired, setExpired] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const panel = panels[section];

  const redirectExpired = useCallback((error: unknown) => {
    if (!(error instanceof AccountSessionExpired)) return false;
    setExpired(true);
    router.replace(error.destination);
    return true;
  }, [router]);

  useEffect(() => {
    if (shared || expired) return;
    const controller = new AbortController();
    loadProfile(controller.signal).then(result => {
      if (!controller.signal.aborted) setShared(result);
    }).catch(error => {
      if (!controller.signal.aborted && !redirectExpired(error)) setProfileFailed(true);
    });
    return () => controller.abort();
  }, [attempt, expired, redirectExpired, shared]);

  useEffect(() => {
    if (!shared || panel || expired) return;
    const controller = new AbortController();
    loadPanel(section, shared.profile, controller.signal).then(result => {
      if (!controller.signal.aborted) {
        setPanels(current => ({ ...current, [section]: result }));
        setFailedPanel(current => current === section ? undefined : current);
      }
    }).catch(error => {
      if (!controller.signal.aborted && !redirectExpired(error)) setFailedPanel(section);
    });
    return () => controller.abort();
  }, [attempt, expired, panel, redirectExpired, section, shared]);

  async function request<T>(path?: string, init?: RequestInit) {
    try {
      return await accountRequest<T>(path, init);
    } catch (error) {
      redirectExpired(error);
      throw error;
    }
  }

  if (expired) return loadingFallback;

  if (!shared || !panel) return profileFailed || failedPanel === section ? (
    <div className="flex flex-col items-start gap-4 py-8">
      <p role="alert">Account details could not be loaded.</p>
      <Button onPress={() => {
        setProfileFailed(false);
        setFailedPanel(undefined);
        setAttempt(value => value + 1);
      }}>Try again</Button>
    </div>
  ) : loadingFallback;

  const { profile, avatarSrc } = shared;
  const data: Data = {
    profile,
    departments: panel.departments ?? [],
    history: panel.history ?? [],
    preferences: panel.preferences,
    account: {
      name: profile.name ?? profile.username,
      avatarSrc,
      username: profile.username,
      email: profile.email,
      whatsapp: profile.whatsapp_number,
      division: profile.department_name ?? profile.department_code ?? "—",
      roleLabel: profile.role.split("_").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" "),
      source: profile.provider === "doran" ? "Doran" : "Lokal",
      devices: panel.devices ?? [],
    },
  };

  async function refresh() {
    try {
      const reloadProfile = section === "profile" || section === "overview";
      const latest = reloadProfile ? await loadProfile() : { profile, avatarSrc };
      const result = await loadPanel(section, latest.profile);
      if (reloadProfile) setShared(latest);
      setPanels(current => ({ ...current, [section]: result }));
    } catch (error) {
      redirectExpired(error);
      throw error;
    }
  }

  return <AccountContext.Provider value={{ ...data, request, refresh }}>{children}</AccountContext.Provider>;
}
