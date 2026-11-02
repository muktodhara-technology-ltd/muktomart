"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  LuBike,
  LuPackage,
  LuCircleCheck,
  LuClipboardCheck,
  LuPackageCheck,
  LuPhone,
} from "react-icons/lu";
import { useAuth } from "@/contexts/auth-context";
import { useStore } from "@/contexts/store-context";
import { storeApi } from "@/lib/api/client";
import { formatPrice } from "@/lib/format";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";

const STEPS = [
  { id: "placed", label: "Order placed", icon: LuClipboardCheck },
  { id: "confirmed", label: "Confirmed", icon: LuCircleCheck },
  { id: "packed", label: "Packed", icon: LuPackage },
  { id: "on-the-way", label: "On the way", icon: LuBike },
  { id: "delivered", label: "Delivered", icon: LuPackageCheck },
];

const PAYMENT_MESSAGES = {
  success: { tone: "ok", text: "Payment received. Thank you! Your order is being processed." },
  fail: { tone: "error", text: "The payment did not go through. Your order is saved — you can try paying again or choose cash on delivery by calling us." },
  cancel: { tone: "error", text: "Payment was cancelled. Your order is saved but not paid yet." },
};

/** ERP order status + courier shipments → index into STEPS. */
function stepFor(order, shipments) {
  const courier = shipments
    .flatMap((s) => [s.status, s.provider_status])
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  if (order.status === "fulfilled" || /deliver/.test(courier)) return 4;
  if (/transit|picked|pick_up|out_for|shipped|in_review/.test(courier)) return 3;
  if (shipments.length > 0) return 2;
  if (order.status === "paid") return 1;
  return 0;
}

function formatWhen(value) {
  if (!value) return "";
  try {
    return new Date(value).toLocaleString("en-BD", {
      day: "numeric",
      month: "short",
      hour: "numeric",
      minute: "2-digit",
    });
  } catch {
    return "";
  }
}

export function TrackOrderForm() {
  const { ready, isAuthenticated, token } = useAuth();
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState("");
  const [selectedId, setSelectedId] = useState("");
  const [payment, setPayment] = useState(null);

  // ?payment=…&order=… after returning from the payment gateway.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    /* eslint-disable react-hooks/set-state-in-effect -- read once from the URL */
    setPayment(PAYMENT_MESSAGES[params.get("payment")] ?? null);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  useEffect(() => {
    if (!ready || !isAuthenticated) return undefined;
    let alive = true;
    storeApi("ecommerce/customer/orders", { token, params: { per_page: 20 } })
      .then((page) => {
        if (!alive) return;
        const list = Array.isArray(page?.data) ? page.data : [];
        const wanted = new URLSearchParams(window.location.search).get("order");
        const match = list.find((o) => o.reference_number === wanted || o.id === wanted);
        setOrders(list);
        setSelectedId((match ?? list[0])?.id ?? "");
      })
      .catch((e) => alive && setError(e.message));
    return () => {
      alive = false;
    };
  }, [ready, isAuthenticated, token]);

  const banner = payment ? (
    <p
      role="status"
      className={`mb-6 rounded-xl border px-4 py-3 text-sm ${
        payment.tone === "ok"
          ? "border-emerald-200 bg-emerald-50 text-emerald-800"
          : "border-red-200 bg-red-50 text-red-700"
      }`}
    >
      {payment.text}
    </p>
  ) : null;

  if (!ready) return <div className="h-40" aria-hidden />;

  if (!isAuthenticated) {
    return (
      <div>
        {banner}
        <h2 className="text-xl font-bold text-stone-900">Find your order</h2>
        <p className="mt-1 text-base text-stone-500">
          Log in with the account you ordered with to see your orders and their delivery status.
        </p>
        <Link
          href="/login?redirect=/track-order"
          className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[var(--primary)] px-6 py-3.5 text-sm font-semibold text-white sm:w-auto"
        >
          Log in to track
        </Link>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        {banner}
        <p className="text-base text-red-600">{error}</p>
      </div>
    );
  }

  if (orders === null) return <div className="h-40 animate-pulse rounded-2xl bg-stone-100" aria-hidden />;

  if (orders.length === 0) {
    return (
      <div className="text-center">
        {banner}
        <p className="text-lg font-bold text-stone-900">You have no orders yet</p>
        <Link href="/shop" className="mt-4 inline-flex font-semibold text-[var(--primary)]">
          Start shopping →
        </Link>
      </div>
    );
  }

  const selected = orders.find((o) => o.id === selectedId) ?? orders[0];

  return (
    <div>
      {banner}
      <label className="block">
        <span className="text-sm font-semibold text-stone-700">Your orders</span>
        <select
          value={selected.id}
          onChange={(event) => setSelectedId(event.target.value)}
          className="mt-1.5 w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-base text-stone-900 outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/15"
        >
          {orders.map((o) => (
            <option key={o.id} value={o.id}>
              #{o.reference_number || o.id.slice(0, 8)} · {formatWhen(o.created_at)} ·{" "}
              {formatPrice(Number(o.grand_total) || 0)}
            </option>
          ))}
        </select>
      </label>
      <OrderStatus key={selected.id} order={selected} token={token} />
    </div>
  );
}

function OrderStatus({ order, token }) {
  const { settings } = useStore();
  const [shipments, setShipments] = useState([]);

  useEffect(() => {
    let alive = true;
    storeApi(`ecommerce/customer/orders/${order.id}/tracking`, { token })
      .then((data) => alive && setShipments(Array.isArray(data?.shipments) ? data.shipments : []))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [order.id, token]);

  const cancelled = order.status === "cancelled";
  const step = stepFor(order, shipments);
  const delivered = step === STEPS.length - 1;
  const latest = shipments[0];
  const events = latest?.events ?? [];
  const address = order.delivery_address
    ? [order.delivery_address.line1, order.delivery_address.city].filter(Boolean).join(", ")
    : "";

  return (
    <div className="mt-8 border-t border-stone-200 pt-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-stone-500">
            Order #{order.reference_number || order.id.slice(0, 8)}
          </p>
          <p className="mt-0.5 text-2xl font-bold text-stone-900">
            {cancelled ? "Cancelled" : STEPS[step].label}
          </p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${
            cancelled
              ? "bg-stone-300 text-stone-800"
              : delivered
                ? "bg-emerald-500 text-white"
                : "bg-[var(--secondary)] text-stone-900"
          }`}
        >
          {order.payment_status ? `Payment: ${order.payment_status}` : order.status}
        </span>
      </div>

      {!cancelled ? (
        <ol className="mt-8 grid grid-cols-5 gap-1">
          {STEPS.map(({ id: stepId, label, icon: Icon }, i) => {
            const done = i <= step;
            const current = i === step && !delivered;
            return (
              <li key={stepId} className="relative flex flex-col items-center text-center">
                {i > 0 ? (
                  <span
                    className={`absolute right-1/2 top-5 h-1 w-full -translate-y-1/2 ${
                      i <= step ? "bg-[var(--primary)]" : "bg-stone-200"
                    }`}
                    aria-hidden
                  />
                ) : null}
                <span
                  className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full ${
                    done ? "bg-[var(--primary)] text-white" : "bg-stone-100 text-stone-400"
                  } ${current ? "ring-4 ring-[var(--primary)]/20" : ""}`}
                >
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span
                  className={`mt-2 text-[11px] font-semibold leading-tight sm:text-xs ${
                    done ? "text-stone-900" : "text-stone-400"
                  }`}
                >
                  {label}
                </span>
                {i === 0 ? (
                  <span className="mt-0.5 text-[11px] text-stone-400">{formatWhen(order.created_at)}</span>
                ) : null}
              </li>
            );
          })}
        </ol>
      ) : null}

      <div className="mt-8 grid gap-8 border-t border-stone-200 pt-8 sm:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">Courier</p>
          {latest ? (
            <>
              <p className="mt-2 text-sm font-bold text-stone-900">
                {latest.courier}
                {latest.tracking_code ? ` · ${latest.tracking_code}` : ""}
              </p>
              {latest.tracking_url ? (
                <a
                  href={latest.tracking_url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-flex text-sm font-semibold text-[var(--primary)]"
                >
                  Open courier tracking →
                </a>
              ) : null}
              {events.length > 0 ? (
                <ul className="mt-3 space-y-2 text-sm">
                  {events.slice(0, 6).map((e, i) => (
                    <li key={`${e.occurred_at}-${i}`} className="text-stone-700">
                      <span className="text-stone-400">{formatWhen(e.occurred_at)}</span>{" "}
                      {e.message || e.provider_status || e.status}
                      {e.location ? ` · ${e.location}` : ""}
                    </li>
                  ))}
                </ul>
              ) : null}
            </>
          ) : (
            <p className="mt-2 text-sm text-stone-600">Not handed to a courier yet.</p>
          )}
          {address ? (
            <>
              <p className="mt-3 text-xs text-stone-500">Delivering to</p>
              <p className="text-sm text-stone-800">{address}</p>
            </>
          ) : null}
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
            Order summary
          </p>
          <ul className="mt-2 space-y-2.5">
            {(order.items ?? []).map((item) => (
              <li key={item.id} className="flex items-center gap-3">
                <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-stone-200">
                  <ImageWithFallback
                    src={item.product_snapshot?.image}
                    alt=""
                    useNative
                    fallbackLabel=""
                    imageClassName="object-cover"
                  />
                </span>
                <span className="min-w-0 flex-1 truncate text-base text-stone-800">
                  {item.product_name}{" "}
                  <span className="text-stone-400">× {Number(item.quantity)}</span>
                </span>
                <span className="text-sm font-semibold text-stone-900">
                  {formatPrice(Number(item.line_total) || 0, settings.currency)}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex justify-between border-t border-stone-200 pt-3 text-sm">
            <span className="text-stone-600">Total</span>
            <span className="font-bold text-[var(--primary)]">
              {formatPrice(Number(order.grand_total) || 0, settings.currency)}
            </span>
          </div>
          {settings.phone ? (
            <a
              href={settings.phoneHref}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)]"
            >
              <LuPhone className="h-4 w-4" aria-hidden />
              Questions? Call {settings.phone}
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}
