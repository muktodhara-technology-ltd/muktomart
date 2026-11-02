"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { storeApi } from "@/lib/api/client";

// ERP storefront customer session: { token, expiresAt, customer }.
const STORAGE_KEY = "mukto-auth";

const AuthContext = createContext(null);

function toUser(customer) {
  if (!customer) return null;
  return {
    id: customer.id,
    clientId: customer.client_id ?? null,
    name: customer.full_name ?? "",
    email: customer.email ?? null,
    phone: customer.phone ?? null,
    defaultAddress: customer.default_address ?? null,
  };
}

function readSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const session = JSON.parse(raw);
    if (!session?.token) return null;
    if (session.expiresAt && new Date(session.expiresAt) < new Date()) return null;
    return session;
  } catch {
    return null;
  }
}

function writeSession(session) {
  try {
    if (session) localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* storage unavailable */
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [ready, setReady] = useState(false);

  const save = useCallback((next) => {
    writeSession(next);
    setSession(next);
  }, []);

  useEffect(() => {
    const stored = readSession();
    /* eslint-disable react-hooks/set-state-in-effect -- one-time rehydrate */
    setSession(stored);
    setReady(true);
    /* eslint-enable react-hooks/set-state-in-effect */
    if (!stored) {
      writeSession(null);
      return;
    }
    // Refresh the profile; a revoked or expired token signs the customer out.
    storeApi("ecommerce/customer/me", { token: stored.token })
      .then((data) => save({ ...stored, customer: data?.customer ?? stored.customer }))
      .catch((error) => {
        if (error.status === 401) save(null);
      });
  }, [save]);

  const startSession = useCallback(
    (data) => {
      save({
        token: data.access_token,
        expiresAt: data.expires_at ?? null,
        customer: data.customer,
      });
    },
    [save],
  );

  const login = useCallback(
    async (credentials) => {
      try {
        const data = await storeApi("ecommerce/customer/login", {
          method: "POST",
          body: credentials,
        });
        startSession(data);
        return { ok: true };
      } catch (error) {
        return { ok: false, error: error.message };
      }
    },
    [startSession],
  );

  const loginWithEmail = useCallback(
    (email, password) => login({ email: email.trim(), password }),
    [login],
  );

  const loginWithPhone = useCallback(
    (phone, password) => login({ phone: phone.trim(), password }),
    [login],
  );

  /** { fullName, email?, phone?, password } — email or phone is required by the API. */
  const register = useCallback(
    async ({ fullName, email, phone, password }) => {
      try {
        const data = await storeApi("ecommerce/customer/register", {
          method: "POST",
          body: {
            full_name: fullName.trim(),
            email: email?.trim() || undefined,
            phone: phone?.trim() || undefined,
            password,
            password_confirmation: password,
          },
        });
        startSession(data);
        return { ok: true };
      } catch (error) {
        return { ok: false, error: error.message };
      }
    },
    [startSession],
  );

  const logout = useCallback(() => {
    const token = session?.token;
    save(null);
    if (token) {
      storeApi("ecommerce/customer/logout", { method: "POST", body: {}, token }).catch(() => {});
    }
  }, [session, save]);

  /** PATCH profile: { full_name?, email?, phone?, default_address? } */
  const updateProfile = useCallback(
    async (payload) => {
      if (!session?.token) return { ok: false, error: "Please log in again." };
      try {
        const data = await storeApi("ecommerce/customer/profile", {
          method: "PATCH",
          body: payload,
          token: session.token,
        });
        save({ ...session, customer: data?.customer ?? session.customer });
        return { ok: true };
      } catch (error) {
        return { ok: false, error: error.message };
      }
    },
    [session, save],
  );

  const user = useMemo(() => toUser(session?.customer), [session]);

  const value = useMemo(
    () => ({
      user,
      token: session?.token ?? null,
      ready,
      isAuthenticated: Boolean(session?.token),
      loginWithEmail,
      loginWithPhone,
      register,
      logout,
      updateProfile,
    }),
    [user, session, ready, loginWithEmail, loginWithPhone, register, logout, updateProfile],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
