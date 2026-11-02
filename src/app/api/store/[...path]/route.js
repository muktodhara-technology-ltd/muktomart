import { apiBaseUrl, storeDomain } from "@/lib/api/config";

/**
 * Browser → this site → ERP API. Same-origin for the browser (no CORS on the
 * ERP side), and the store's domain_name is added here so the client never
 * needs to know it. Only storefront (`ecommerce/...`) endpoints pass.
 */
async function forward(request, ctx) {
  const { path } = await ctx.params;
  const joined = (path ?? []).join("/");
  if (!/^ecommerce\/[a-z0-9\-/]+$/i.test(joined) || joined.includes("..")) {
    return Response.json({ success: false, message: "Not found", data: null }, { status: 404 });
  }

  const incoming = new URL(request.url);
  const target = new URL(`${apiBaseUrl()}/api/${joined}`);
  incoming.searchParams.forEach((value, key) => target.searchParams.set(key, value));
  target.searchParams.set("domain_name", storeDomain());

  const headers = { Accept: "application/json" };
  const auth = request.headers.get("authorization");
  if (auth) headers.Authorization = auth;

  let body;
  if (request.method !== "GET" && request.method !== "HEAD") {
    const json = await request.json().catch(() => ({}));
    body = JSON.stringify({ ...json, domain_name: storeDomain() });
    headers["Content-Type"] = "application/json";
  }

  let upstream;
  try {
    upstream = await fetch(target, {
      method: request.method,
      headers,
      body,
      cache: "no-store",
    });
  } catch {
    return Response.json(
      { success: false, message: "Store server is not reachable. Please try again.", data: null },
      { status: 502 },
    );
  }

  const text = await upstream.text();
  return new Response(text, {
    status: upstream.status,
    headers: { "Content-Type": upstream.headers.get("content-type") ?? "application/json" },
  });
}

export const GET = forward;
export const POST = forward;
export const PATCH = forward;
export const PUT = forward;
export const DELETE = forward;
