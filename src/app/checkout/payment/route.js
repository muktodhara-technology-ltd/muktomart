/**
 * SSLCOMMERZ sends the shopper back here (it POSTs, browsers may GET) after
 * paying. The ERP confirms the payment itself; this only moves the shopper
 * on to their order with the outcome in the URL.
 */
function backToOrder(request) {
  const url = new URL(request.url);
  const status = ["success", "fail", "cancel"].includes(url.searchParams.get("status"))
    ? url.searchParams.get("status")
    : "fail";
  const target = new URL("/track-order", url.origin);
  target.searchParams.set("payment", status);
  const order = url.searchParams.get("order");
  if (order) target.searchParams.set("order", order);
  return Response.redirect(target, 303);
}

export const GET = backToOrder;
export const POST = backToOrder;
