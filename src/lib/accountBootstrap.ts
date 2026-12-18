type AccountEndpoint = "/api/portal/account" | "/api/portal/session";

type AccountBootstrap = {
  startedAt: number;
  requests: Partial<Record<AccountEndpoint, Promise<Response | null>>>;
};

type AccountWindow = Window & { __accountBootstrap?: AccountBootstrap };

export const accountBootstrapScript = `(() => {
  if (location.pathname !== "/account" || window.__accountBootstrap) return;
  const requests = {};
  window.__accountBootstrap = { startedAt: Date.now(), requests };
  for (const endpoint of ["/api/portal/account", "/api/portal/session"]) {
    requests[endpoint] = fetch(endpoint, {
      headers: { Accept: "application/json" },
      cache: "no-store",
    }).catch(() => null);
  }
})();`;

export async function readAccountBootstrap(endpoint: AccountEndpoint, signal?: AbortSignal | null) {
  const { __accountBootstrap: bootstrap } = window as AccountWindow;
  if (!bootstrap || window.location.pathname !== "/account" || Date.now() - bootstrap.startedAt > 30_000) return null;

  const request = bootstrap.requests[endpoint];
  if (!request) return null;
  const response = await request;
  signal?.throwIfAborted();
  delete bootstrap.requests[endpoint];
  return response?.clone() ?? null;
}
