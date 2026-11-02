/**
 * Where the ERP API lives and which store this site is.
 *
 * Both are read on the server at request time (never baked into the browser
 * bundle), so the same build runs against local or live just by changing env:
 *
 *   local:  API_URL=http://localhost:8000      STORE_DOMAIN=<domain set in ERP>
 *   live:   API_URL=https://api.erp17.com      STORE_DOMAIN=<domain set in ERP>
 *
 * STORE_DOMAIN must match "Domain name" in ERP → Ecommerce settings; the API
 * uses it to find the store and its database.
 */
export function apiBaseUrl() {
  return (process.env.API_URL || "http://localhost:8000").replace(/\/+$/, "");
}

export function storeDomain() {
  return (process.env.STORE_DOMAIN || "muktomart.com").trim();
}
