type PortalEndpoint = "/api/portal/account" | "/api/portal/session" | "/api/portal/csrf";

type PortalBootstrap = {
  pathname: string;
  startedAt: number;
  sessionChange?: string | null;
  requests: Partial<Record<PortalEndpoint, Promise<Response | null>>>;
};

type PortalWindow = Window & { __portalBootstrap?: PortalBootstrap };
let postLoginSession: { startedAt: number; response: Promise<Response | null> } | undefined;

export const portalSessionTimeoutMs = 4_000;
export const portalBootstrapLifetimeMs = 30_000;
export const portalSessionChangeKey = "creative-universe:portal-session-change";
const postLoginSessionTimeoutMs = 8_000;

export function prepareSessionAfterLogin() {
  postLoginSession = {
    startedAt: Date.now(),
    response: fetch("/api/portal/session", {
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(postLoginSessionTimeoutMs),
    }).then(async response => {
      if (response.status >= 500) return null;
      if (!response.ok) return new Response(null, { status: response.status });
      return Response.json(await response.json());
    }).catch(() => null),
  };
}

export const portalBootstrapScript = `(() => {
  const { pathname } = location;
  const account = pathname === "/account";
  const login = pathname === "/login";
  if ((!login && !account && pathname !== "/" && pathname !== "/account/settings" && pathname !== "/notifications" && pathname !== "/messages") || window.__portalBootstrap) return;

  let sessionChange;
  try { sessionChange = localStorage.getItem(${JSON.stringify(portalSessionChangeKey)}); } catch {}
  const options = { headers: { Accept: "application/json" }, cache: "no-store" };
  const requests = {};
  if (login) {
    requests["/api/portal/csrf"] = fetch("/api/portal/csrf", options).catch(() => Response.error());
  } else {
    requests["/api/portal/session"] = fetch("/api/portal/session", {
      ...options,
      signal: AbortSignal.timeout(${portalSessionTimeoutMs}),
    }).catch(() => Response.error());
  }
  if (account) {
    requests["/api/portal/account"] = fetch("/api/portal/account", options).catch(() => null);
  }
  window.__portalBootstrap = { pathname, startedAt: Date.now(), requests, sessionChange };
})();`;

export function readBootstrappedSessionChange(): string | null | undefined {
  return (window as PortalWindow).__portalBootstrap?.sessionChange;
}

export function rememberBootstrappedSessionChange(change: string): void {
  const bootstrap = (window as PortalWindow).__portalBootstrap;
  if (bootstrap) bootstrap.sessionChange = change;
}

export async function readPortalBootstrap(endpoint: PortalEndpoint, signal?: AbortSignal | null) {
  const prepared = endpoint === "/api/portal/session" && window.location.pathname === "/" ? postLoginSession : undefined;
  if (prepared) {
    const response = await prepared.response;
    signal?.throwIfAborted();
    if (postLoginSession === prepared) postLoginSession = undefined;
    return Date.now() - prepared.startedAt <= portalBootstrapLifetimeMs ? response?.clone() ?? null : null;
  }

  const { __portalBootstrap: bootstrap } = window as PortalWindow;
  if (!bootstrap || window.location.pathname !== bootstrap.pathname) return null;
  const expired = Date.now() - bootstrap.startedAt > portalBootstrapLifetimeMs;
  if (expired && endpoint !== "/api/portal/csrf") return null;

  const request = bootstrap.requests[endpoint];
  if (!request) return null;
  const response = await request;
  signal?.throwIfAborted();
  delete bootstrap.requests[endpoint];
  // Let a previous CSRF response set its cookies before starting a replacement.
  return expired ? null : response?.clone() ?? null;
}
