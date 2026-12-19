import type { NextRequest } from "next/server";

async function forwardPortalRequest(request: NextRequest) {
  if (process.env.NODE_ENV !== "development" || process.env.CU_PORTAL_STAGING !== "1") {
    return new Response(null, { status: 404 });
  }

  const upstream = new URL("https://creative.doran.id/stage");
  upstream.pathname += request.nextUrl.pathname;
  upstream.search = request.nextUrl.search;

  const gatewayToken = process.env.CU_STAGING_PORTAL_GATEWAY_TOKEN;
  if (!gatewayToken) {
    return Response.json({ message: "Laravel staging gateway is not configured." }, { status: 503 });
  }

  const headers = new Headers({ "X-CU-Staging-Gateway": gatewayToken });
  for (const name of ["accept", "authorization", "content-type", "cookie", "origin", "referer", "x-csrf-token", "x-xsrf-token"]) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }

  let response: Response;
  try {
    const init = {
      method: request.method,
      headers,
      body: request.body,
      duplex: "half",
      redirect: "manual",
      cache: "no-store",
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(30_000)]),
    } as const;
    response = await fetch(upstream, init);
  } catch {
    return Response.json({ message: "Laravel staging is unavailable." }, { status: 502 });
  }

  const responseHeaders = new Headers({ "cache-control": "no-store, private" });
  for (const name of ["content-type", "content-disposition", "retry-after"]) {
    const value = response.headers.get(name);
    if (value) responseHeaders.set(name, value);
  }
  for (const cookie of response.headers.getSetCookie()) {
    responseHeaders.append("set-cookie", cookie);
  }

  return new Response(response.body, { status: response.status, headers: responseHeaders });
}

export {
  forwardPortalRequest as GET,
  forwardPortalRequest as HEAD,
  forwardPortalRequest as POST,
  forwardPortalRequest as PUT,
  forwardPortalRequest as PATCH,
  forwardPortalRequest as DELETE,
};
