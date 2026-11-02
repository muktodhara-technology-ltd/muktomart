/**
 * Browser-side calls to the ERP storefront API, through this site's
 * /api/store proxy (which adds domain_name and avoids CORS).
 */
export class StoreApiError extends Error {
  constructor(message, status, errors) {
    super(message);
    this.status = status;
    this.errors = errors ?? null;
  }
}

/** First readable message from a Laravel / ERP error payload. */
function errorMessage(json, status) {
  const fieldErrors = json?.errors && typeof json.errors === "object" ? Object.values(json.errors) : [];
  const first = fieldErrors.flat().find((m) => typeof m === "string");
  return first || json?.message || (status >= 500 ? "Server error. Please try again." : "Request failed.");
}

export async function storeApi(path, { method = "GET", body, token, params } = {}) {
  const query = params
    ? `?${new URLSearchParams(
        Object.entries(params).filter(([, v]) => v != null && v !== ""),
      )}`
    : "";
  const headers = { Accept: "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== undefined) headers["Content-Type"] = "application/json";

  let res;
  try {
    res = await fetch(`/api/store/${path.replace(/^\/+/, "")}${query}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new StoreApiError("Network error. Check your connection and try again.", 0);
  }
  const json = await res.json().catch(() => null);
  if (!res.ok || json?.success === false) {
    throw new StoreApiError(errorMessage(json, res.status), res.status, json?.errors);
  }
  return json?.data;
}
