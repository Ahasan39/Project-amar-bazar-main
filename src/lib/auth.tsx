import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export interface AuthUser {
  name: string;
  phone: string;
  email?: string;
}

export interface SavedAddress {
  id: string;
  label: string;
  address: string;
  phone: string;
  isDefault?: boolean;
}

export interface OrderRecord {
  orderId: string;
  total: number;
  items: number;
  date?: string;
  status?: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  hydrated: boolean;
  addresses: SavedAddress[];
  orders: OrderRecord[];
  signIn: (payload: { phone: string; name?: string }) => void;
  signUp: (payload: { name: string; phone: string; email?: string }) => void;
  updateProfile: (payload: { name: string; phone: string; email?: string }) => void;
  signOut: () => void;
  addAddress: (payload: {
    label: string;
    address: string;
    phone: string;
    isDefault?: boolean;
  }) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  recordOrder: (order: OrderRecord) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const USER_KEY = "sg_user";
const LEGACY_USER_KEY = "gb_user";
const ADDRESSES_KEY = "sg_addresses";
const ORDERS_KEY = "sg_orders";
const LAST_ORDER_KEY = "sg_last_order";
const LEGACY_LAST_ORDER_KEY = "gb_last_order";

export function formatBdPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  let local = digits;
  if (local.startsWith("880")) local = local.slice(3);
  else if (local.startsWith("0")) local = local.slice(1);
  if (local.length === 10 && local.startsWith("1")) {
    return `+880 ${local.slice(0, 4)}-${local.slice(4)}`;
  }
  return raw.trim();
}

export function isValidBdPhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, "");
  return (
    /^01[3-9]\d{8}$/.test(digits) || /^8801[3-9]\d{8}$/.test(digits) || /^1[3-9]\d{8}$/.test(digits)
  );
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [addresses, setAddresses] = useState<SavedAddress[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const rawUser = localStorage.getItem(USER_KEY) ?? localStorage.getItem(LEGACY_USER_KEY);
      if (rawUser) {
        const parsed = JSON.parse(rawUser) as Partial<AuthUser>;
        if (parsed && (parsed.phone || parsed.name)) {
          const normalized: AuthUser = {
            name: parsed.name?.trim() || "Customer",
            phone: parsed.phone ? formatBdPhone(parsed.phone) : "",
            email: parsed.email?.trim() || undefined,
          };
          setUser(normalized);
          if (!localStorage.getItem(USER_KEY)) {
            localStorage.setItem(USER_KEY, JSON.stringify(normalized));
          }
        }
      }

      const rawAddresses = localStorage.getItem(ADDRESSES_KEY);
      if (rawAddresses) {
        const parsed = JSON.parse(rawAddresses);
        if (Array.isArray(parsed)) setAddresses(parsed);
      }

      const rawOrders = localStorage.getItem(ORDERS_KEY);
      if (rawOrders) {
        const parsed = JSON.parse(rawOrders);
        if (Array.isArray(parsed)) setOrders(parsed);
      } else {
        const rawLast =
          localStorage.getItem(LAST_ORDER_KEY) ?? localStorage.getItem(LEGACY_LAST_ORDER_KEY);
        if (rawLast) {
          const parsedLast = JSON.parse(rawLast) as OrderRecord;
          if (parsedLast?.orderId) {
            setOrders([{ status: "Confirmed", ...parsedLast }]);
          }
        }
      }
    } catch {
      // ignore malformed storage entries
    }
    setHydrated(true);
  }, []);

  const persistUser = useCallback((next: AuthUser | null) => {
    setUser(next);
    if (typeof window === "undefined") return;
    if (next) {
      localStorage.setItem(USER_KEY, JSON.stringify(next));
    } else {
      localStorage.removeItem(USER_KEY);
      localStorage.removeItem(LEGACY_USER_KEY);
    }
  }, []);

  const persistAddresses = useCallback((next: SavedAddress[]) => {
    setAddresses(next);
    if (typeof window !== "undefined") {
      localStorage.setItem(ADDRESSES_KEY, JSON.stringify(next));
    }
  }, []);

  const signIn = useCallback(
    ({ phone, name }: { phone: string; name?: string }) => {
      const formatted = formatBdPhone(phone);
      const next: AuthUser = {
        name: name?.trim() || "SaudaGhor Customer",
        phone: formatted,
      };
      persistUser(next);
    },
    [persistUser],
  );

  const signUp = useCallback(
    ({ name, phone, email }: { name: string; phone: string; email?: string }) => {
      const next: AuthUser = {
        name: name.trim() || "SaudaGhor Customer",
        phone: formatBdPhone(phone),
        email: email?.trim() || undefined,
      };
      persistUser(next);
    },
    [persistUser],
  );

  const updateProfile = useCallback(
    ({ name, phone, email }: { name: string; phone: string; email?: string }) => {
      const next: AuthUser = {
        name: name.trim() || "SaudaGhor Customer",
        phone: formatBdPhone(phone),
        email: email?.trim() || undefined,
      };
      persistUser(next);
    },
    [persistUser],
  );

  const signOut = useCallback(() => {
    persistUser(null);
  }, [persistUser]);

  const addAddress = useCallback(
    ({
      label,
      address,
      phone,
      isDefault,
    }: {
      label: string;
      address: string;
      phone: string;
      isDefault?: boolean;
    }) => {
      const id = `addr-${Date.now()}`;
      setAddresses((prev) => {
        const makeDefault = Boolean(isDefault) || prev.length === 0;
        const base = makeDefault ? prev.map((a) => ({ ...a, isDefault: false })) : prev;
        const next: SavedAddress[] = [
          ...base,
          {
            id,
            label: label.trim() || "Home",
            address: address.trim(),
            phone: formatBdPhone(phone),
            isDefault: makeDefault,
          },
        ];
        if (typeof window !== "undefined") {
          localStorage.setItem(ADDRESSES_KEY, JSON.stringify(next));
        }
        return next;
      });
    },
    [],
  );

  const removeAddress = useCallback((id: string) => {
    setAddresses((prev) => {
      const filtered = prev.filter((a) => a.id !== id);
      if (filtered.length > 0 && !filtered.some((a) => a.isDefault)) {
        filtered[0] = { ...filtered[0], isDefault: true };
      }
      if (typeof window !== "undefined") {
        localStorage.setItem(ADDRESSES_KEY, JSON.stringify(filtered));
      }
      return filtered;
    });
  }, []);

  const setDefaultAddress = useCallback(
    (id: string) => {
      persistAddresses(addresses.map((a) => ({ ...a, isDefault: a.id === id })));
    },
    [addresses, persistAddresses],
  );

  const recordOrder = useCallback((order: OrderRecord) => {
    const entry: OrderRecord = {
      status: "Confirmed",
      date: new Date().toLocaleDateString("en-GB"),
      ...order,
    };
    setOrders((prev) => {
      const next = [entry, ...prev.filter((o) => o.orderId !== entry.orderId)];
      if (typeof window !== "undefined") {
        localStorage.setItem(ORDERS_KEY, JSON.stringify(next));
        localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(entry));
      }
      return next;
    });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        hydrated,
        addresses,
        orders,
        signIn,
        signUp,
        updateProfile,
        signOut,
        addAddress,
        removeAddress,
        setDefaultAddress,
        recordOrder,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
