"use client";

import { readPortalBootstrap } from "@/lib/portalBootstrap";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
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

function accountPhotoSrc(photoUrl: string | null) {
  return photoUrl ? `/api/portal/account/photo?v=${Date.now()}` : null;
}

async function accountRequest<T>(path = "", init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");
  if (init.method && init.method !== "GET") {
    headers.set("X-XSRF-TOKEN", await portalCsrfToken());
    if (typeof init.body === "string") headers.set("Content-Type", "application/json");
  }
  const initialResponse = !path && !init.method
    ? await readPortalBootstrap("/api/portal/account", init.signal)
    : null;
  const response = initialResponse ?? await fetch(`/api/portal/account${path}`, { ...init, headers, cache: "no-store" });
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

function needsDepartments(profile: Profile) {
  return profile.role === "member" && profile.provider === "doran";
}

async function loadPanel(section: AccountSection, profile: Profile): Promise<PanelData> {
  switch (section) {
    case "profile":
      return needsDepartments(profile)
        ? accountRequest<{ departments: OnboardingDepartment[] }>("/departments")
        : {};
    case "security": {
      const [security, history] = await Promise.all([
        accountRequest<{ current_device_id: number; devices: Device[] }>("/devices"),
        accountRequest<{ data: History[] }>("/history?type=sign-in"),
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
      return { preferences: await accountRequest<Data["preferences"]>("/preferences") };
    case "overview":
      return {};
  }
}

type SharedProfile = Awaited<ReturnType<typeof loadProfile>>;
const emptyPanel: PanelData = {};
type Panels = Partial<Record<AccountSection, PanelData>>;

const PortalAccountContext = createContext<{
  shared?: SharedProfile;
  setShared: (value: SharedProfile) => void;
  panels: Panels;
  setPanels: (update: (current: Panels) => Panels) => void;
  readPanel: (section: SettingsSectionId, profile: Profile) => Promise<PanelData>;
  profileFailed: boolean;
  retryProfile: () => void;
  expired: boolean;
  redirectExpired: (error: unknown) => boolean;
} | null>(null);

export function usePortalProfile() {
  return useContext(PortalAccountContext)?.shared;
}

export function PortalAccountProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [shared, setShared] = useState<SharedProfile>();
  const [panels, setPanels] = useState<Panels>({});
  const pendingPanels = useRef(new Map<SettingsSectionId, { profile: Profile; request: Promise<PanelData> }>());
  const [profileFailed, setProfileFailed] = useState(false);
  const [expired, setExpired] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const readPanel = useCallback((section: SettingsSectionId, profile: Profile) => {
    const existing = pendingPanels.current.get(section);
    if (existing?.profile === profile) return existing.request;

    // A remount can subscribe to the same request before it finishes.
    const request = loadPanel(section, profile).finally(() => {
      if (pendingPanels.current.get(section)?.request === request) {
        pendingPanels.current.delete(section);
      }
    });
    pendingPanels.current.set(section, { profile, request });
    return request;
  }, []);

  const redirectExpired = useCallback((error: unknown) => {
    if (!(error instanceof AccountSessionExpired)) return false;
    setExpired(true);
    setShared(undefined);
    setPanels({});
    pendingPanels.current.clear();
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
    if (!shared || expired) return;
    const controller = new AbortController();
    const { id, role } = shared.profile;
    async function verifyAccount() {
      if (document.visibilityState !== "visible") return;
      try {
        const latest = await loadProfile(controller.signal);
        if (controller.signal.aborted) return;
        if (latest.profile.id !== id || latest.profile.role !== role) {
          window.location.reload();
          return;
        }
        setShared(latest);
      } catch (error) {
        if (!controller.signal.aborted) redirectExpired(error);
      }
    }
    document.addEventListener("visibilitychange", verifyAccount);
    return () => {
      controller.abort();
      document.removeEventListener("visibilitychange", verifyAccount);
    };
  }, [shared, expired, redirectExpired]);

  function retryProfile() {
    setProfileFailed(false);
    setAttempt(value => value + 1);
  }

  return (
    <PortalAccountContext.Provider value={{ shared, setShared, panels, setPanels, readPanel, profileFailed, retryProfile, expired, redirectExpired }}>
      {children}
    </PortalAccountContext.Provider>
  );
}

function useSettingsPanel(section: SettingsSectionId, enabled: boolean) {
  const cache = useContext(PortalAccountContext);
  if (!cache) throw new Error("PortalAccountProvider is required");
  const { shared, panels, setPanels, readPanel, expired, redirectExpired } = cache;
  const [failed, setFailed] = useState(false);
  const panel = panels[section];

  useEffect(() => {
    if (!enabled || !shared || panel || expired || failed) return;
    let subscribed = true;
    readPanel(section, shared.profile).then(result => {
      if (subscribed) setPanels(current => ({ ...current, [section]: result }));
    }).catch(error => {
      if (subscribed && !redirectExpired(error)) setFailed(true);
    });
    return () => { subscribed = false; };
  }, [enabled, expired, failed, panel, readPanel, redirectExpired, section, shared, setPanels]);

  return { failed, retry: () => setFailed(false) };
}

export default function AccountData({ section = "overview", children, loadingFallback }: {
  section?: AccountSection;
  children: ReactNode;
  loadingFallback: ReactNode;
}) {
  const cache = useContext(PortalAccountContext);
  if (!cache) throw new Error("PortalAccountProvider is required");
  const { shared, setShared, panels, setPanels, profileFailed, retryProfile, expired, redirectExpired } = cache;
  // Start each missing read on Settings entry. Switching panels never restarts it.
  const settings = section !== "overview";
  const departments = !!shared && needsDepartments(shared.profile);
  const loads = {
    profile: useSettingsPanel("profile", settings && departments),
    security: useSettingsPanel("security", settings),
    preferences: useSettingsPanel("preferences", settings),
  };
  const activeLoad = settings ? loads[section] : undefined;
  const panel = !settings || (section === "profile" && !departments) ? emptyPanel : panels[section];

  async function request<T>(path?: string, init?: RequestInit) {
    try {
      return await accountRequest<T>(path, init);
    } catch (error) {
      redirectExpired(error);
      throw error;
    }
  }

  if (expired) return loadingFallback;

  if (!shared || !panel) return profileFailed || activeLoad?.failed ? (
    <div className="flex flex-col items-start gap-4 py-8">
      <p role="alert">Account details could not be loaded.</p>
      <Button onPress={() => {
        if (profileFailed) retryProfile();
        activeLoad?.retry();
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
      if (reloadProfile) {
        if (latest.profile.id !== profile.id || latest.profile.role !== profile.role) {
          window.location.reload();
          return;
        }
        setShared(latest);
      }
      const result = await loadPanel(section, latest.profile);
      setPanels(current => ({ ...current, [section]: result }));
    } catch (error) {
      redirectExpired(error);
      throw error;
    }
  }

  return <AccountContext.Provider value={{ ...data, request, refresh }}>{children}</AccountContext.Provider>;
}
