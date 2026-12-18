// Only use shallow navigation when both views are already mounted under the Account layout.
export function navigateWithinAccount(href: string) {
  const { pathname, search, hash } = window.location;
  if (pathname !== "/account" && pathname !== "/account/settings") return false;
  if (href !== "/account" && href !== "/account/settings" && !href.startsWith("/account/settings?section=")) return false;
  if (pathname + search + hash !== href) window.history.pushState(null, "", href);
  return true;
}
