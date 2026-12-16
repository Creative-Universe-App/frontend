export async function portalCsrfToken(): Promise<string> {
  const response = await fetch("/api/portal/csrf", {
    headers: { Accept: "application/json" },
    cache: "no-store",
  });
  const prefix = "XSRF-TOKEN=";
  const cookie = document.cookie.split("; ").find((value) => value.startsWith(prefix));
  if (response.status !== 204 || !cookie) {
    throw new Error("Portal CSRF bootstrap failed");
  }
  return decodeURIComponent(cookie.slice(prefix.length));
}
