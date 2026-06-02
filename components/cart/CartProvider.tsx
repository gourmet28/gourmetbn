"use client";

/**
 * Cart state for the whole app. Holds line items + delivery schedule, exposes
 * mutators, and a checkout() that delegates to the handoff layer (WhatsApp today).
 * Pages/components never touch WhatsApp directly.
 */
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { submitOrder } from "@/lib/handoff/orders";

export interface CartLine {
  name: string;
  price: number;
  qty: number;
  sauce?: string;
}

interface Schedule {
  timing: string;
  day: string;
}

interface CartContextValue {
  lines: CartLine[];
  count: number;
  total: number;
  isOpen: boolean;
  schedule: Schedule;
  qtyOf: (name: string) => number;
  add: (name: string, price: number, sauce?: string) => void;
  increment: (name: string) => void;
  decrement: (name: string) => void;
  remove: (name: string) => void;
  setSchedule: (key: keyof Schedule, value: string) => void;
  open: () => void;
  close: () => void;
  toggle: () => void;
  checkout: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Record<string, CartLine>>({});
  const [isOpen, setIsOpen] = useState(false);
  const [schedule, setScheduleState] = useState<Schedule>({ timing: "", day: "" });

  const add = useCallback((name: string, price: number, sauce?: string) => {
    setCart((prev) => {
      const existing = prev[name];
      return {
        ...prev,
        [name]: {
          name,
          price,
          qty: (existing?.qty ?? 0) + 1,
          sauce: sauce ?? existing?.sauce,
        },
      };
    });
  }, []);

  const increment = useCallback((name: string) => {
    setCart((prev) => {
      const existing = prev[name];
      if (!existing) return prev;
      return { ...prev, [name]: { ...existing, qty: existing.qty + 1 } };
    });
  }, []);

  const decrement = useCallback((name: string) => {
    setCart((prev) => {
      const existing = prev[name];
      if (!existing) return prev;
      if (existing.qty <= 1) {
        const next = { ...prev };
        delete next[name];
        return next;
      }
      return { ...prev, [name]: { ...existing, qty: existing.qty - 1 } };
    });
  }, []);

  const remove = useCallback((name: string) => {
    setCart((prev) => {
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }, []);

  const setSchedule = useCallback((key: keyof Schedule, value: string) => {
    setScheduleState((prev) => ({ ...prev, [key]: value }));
  }, []);

  const lines = useMemo(() => Object.values(cart), [cart]);
  const count = useMemo(() => lines.reduce((s, l) => s + l.qty, 0), [lines]);
  const total = useMemo(() => lines.reduce((s, l) => s + l.qty * l.price, 0), [lines]);

  const qtyOf = useCallback((name: string) => cart[name]?.qty ?? 0, [cart]);

  const checkout = useCallback(() => {
    if (lines.length === 0) return;
    submitOrder({
      items: lines.map((l) => ({
        name: l.name,
        qty: l.qty,
        price: l.price,
        sauce: l.sauce || undefined,
      })),
      total,
      timing: schedule.timing || undefined,
      day: schedule.day || undefined,
    });
  }, [lines, total, schedule]);

  const value: CartContextValue = {
    lines,
    count,
    total,
    isOpen,
    schedule,
    qtyOf,
    add,
    increment,
    decrement,
    remove,
    setSchedule,
    open: () => setIsOpen(true),
    close: () => setIsOpen(false),
    toggle: () => setIsOpen((v) => !v),
    checkout,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within <CartProvider>");
  return ctx;
}
