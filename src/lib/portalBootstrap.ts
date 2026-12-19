type PortalEndpoint = "/api/portal/account" | "/api/portal/session";

type PortalBootstrap = {
  pathname: string;
  startedAt: number;
  requests: Partial<Record<PortalEndpoint, Promise<Response | null>>>;
};

type PortalWindow = Window & { __portalBootstrap?: PortalBootstrap };

export const portalSessionTimeoutMs = 4_000;

export const portalBootstrapScript = `(() => {
  const { pathname } = location;
  const account = pathname === "/account";
  if ((!account && pathname !== "/" && pathname !== "/account/settings") || window.__portalBootstrap) return;

  const options = { headers: { Accept: "application/json" }, cache: "no-store" };
  const requests = {
    "/api/portal/session": fetch("/api/portal/session", {
      ...options,
      signal: AbortSignal.timeout(${portalSessionTimeoutMs}),
    }).catch(() => Response.error()),
  };
  if (account) {
    requests["/api/portal/account"] = fetch("/api/portal/account", options).catch(() => null);
  }
  window.__portalBootstrap = { pathname, startedAt: Date.now(), requests };
})();`;

export async function readPortalBootstrap(endpoint: PortalEndpoint, signal?: AbortSignal | null) {
  const { __portalBootstrap: bootstrap } = window as PortalWindow;
  if (!bootstrap || window.location.pathname !== bootstrap.pathname || Date.now() - bootstrap.startedAt > 30_000) return null;

  const request = bootstrap.requests[endpoint];
  if (!request) return null;
  const response = await request;
  signal?.throwIfAborted();
  delete bootstrap.requests[endpoint];
  return response?.clone() ?? null;
}
