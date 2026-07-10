"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { Order, OrderStatus, Project, Service } from "@/types";
import { projects as seedProjects, services as seedServices } from "@/lib/data";

const LS_KEYS = {
  projects: "codejunx_admin_projects_v1",
  hiddenProjects: "codejunx_hidden_projects_v1",
  services: "codejunx_admin_services_v1",
  hiddenServices: "codejunx_hidden_services_v1",
  orders: "codejunx_orders_v1",
};

const SEED_ORDERS: Order[] = [
  {
    id: "seed-order-1",
    type: "purchase",
    item: "Neon Dashboard",
    itemSlug: "neon-dashboard",
    customerName: "Emma Wilson",
    customerEmail: "emma.wilson@example.com",
    amount: 49,
    status: "completed",
    date: "2026-06-18",
  },
  {
    id: "seed-order-2",
    type: "purchase",
    item: "Chatly Realtime",
    itemSlug: "chatly-realtime",
    customerName: "Rohan Das",
    customerEmail: "rohan.das@example.com",
    amount: 45,
    status: "completed",
    date: "2026-06-25",
  },
  {
    id: "seed-order-3",
    type: "service_request",
    item: "Website Deployment",
    customerName: "Kabir Singh",
    customerEmail: "kabir.singh@example.com",
    details: "Need our Next.js app deployed to Vercel with a custom domain and CI/CD.",
    status: "completed",
    date: "2026-06-22",
  },
  {
    id: "seed-order-4",
    type: "service_request",
    item: "Custom UI/UX Design",
    customerName: "Maria Garcia",
    customerEmail: "maria.garcia@example.com",
    details: "Looking for a full redesign of our onboarding flow, 6 screens.",
    status: "in_progress",
    date: "2026-07-02",
  },
];

function readLS<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeLS<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable — ignore */
  }
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "") || "item";
}

function uniqueSlug(base: string, existing: Set<string>): string {
  let slug = slugify(base);
  let n = 2;
  while (existing.has(slug)) {
    slug = `${slugify(base)}-${n}`;
    n += 1;
  }
  return slug;
}

function mergeBySlug<T extends { slug: string }>(seed: T[], overrides: T[], hidden: string[]): T[] {
  const overrideSlugs = new Set(overrides.map((o) => o.slug));
  const merged = [...overrides, ...seed.filter((s) => !overrideSlugs.has(s.slug))];
  return merged.filter((item) => !hidden.includes(item.slug));
}

export type NewProjectInput = Omit<Project, "slug" | "rating" | "reviewCount" | "downloads" | "reviews"> & {
  slug?: string;
};
export type NewServiceInput = Omit<Service, "slug"> & { slug?: string };
export type NewOrderInput = Omit<Order, "id" | "date" | "status"> & { status?: OrderStatus };

interface StoreContextValue {
  projects: Project[];
  services: Service[];
  orders: Order[];
  addProject: (input: NewProjectInput) => Project;
  updateProject: (slug: string, input: Partial<Project>) => void;
  deleteProject: (slug: string) => void;
  addService: (input: NewServiceInput) => Service;
  updateService: (slug: string, input: Partial<Service>) => void;
  deleteService: (slug: string) => void;
  addOrder: (input: NewOrderInput) => Order;
  updateOrderStatus: (id: string, status: OrderStatus) => void;
  updateOrder: (id: string, patch: Partial<Order>) => void;
  deleteOrder: (id: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [adminProjects, setAdminProjects] = useState<Project[]>([]);
  const [hiddenProjects, setHiddenProjects] = useState<string[]>([]);
  const [adminServices, setAdminServices] = useState<Service[]>([]);
  const [hiddenServices, setHiddenServices] = useState<string[]>([]);
  const [orders, setOrders] = useState<Order[]>(SEED_ORDERS);
  const hydrated = useRef(false);

  useEffect(() => {
    setAdminProjects(readLS(LS_KEYS.projects, []));
    setHiddenProjects(readLS(LS_KEYS.hiddenProjects, []));
    setAdminServices(readLS(LS_KEYS.services, []));
    setHiddenServices(readLS(LS_KEYS.hiddenServices, []));
    setOrders(readLS(LS_KEYS.orders, SEED_ORDERS));
    hydrated.current = true;
  }, []);

  const addProject = useCallback((input: NewProjectInput): Project => {
    const existingSlugs = new Set([...seedProjects, ...adminProjects].map((p) => p.slug));
    const slug = input.slug ? uniqueSlug(input.slug, existingSlugs) : uniqueSlug(input.title, existingSlugs);
    const project: Project = {
      ...input,
      slug,
      rating: 0,
      reviewCount: 0,
      downloads: 0,
      reviews: [],
    };
    setAdminProjects((prev) => {
      const next = [project, ...prev];
      writeLS(LS_KEYS.projects, next);
      return next;
    });
    return project;
  }, [adminProjects]);

  const updateProject = useCallback((slug: string, input: Partial<Project>) => {
    setAdminProjects((prev) => {
      const idx = prev.findIndex((p) => p.slug === slug);
      let next: Project[];
      if (idx >= 0) {
        next = prev.map((p) => (p.slug === slug ? { ...p, ...input, slug } : p));
      } else {
        const base = seedProjects.find((p) => p.slug === slug);
        if (!base) return prev;
        next = [{ ...base, ...input, slug }, ...prev];
      }
      writeLS(LS_KEYS.projects, next);
      return next;
    });
  }, []);

  const deleteProject = useCallback((slug: string) => {
    setAdminProjects((prev) => {
      const next = prev.filter((p) => p.slug !== slug);
      writeLS(LS_KEYS.projects, next);
      return next;
    });
    setHiddenProjects((prev) => {
      if (prev.includes(slug)) return prev;
      const next = [...prev, slug];
      writeLS(LS_KEYS.hiddenProjects, next);
      return next;
    });
  }, []);

  const addService = useCallback((input: NewServiceInput): Service => {
    const existingSlugs = new Set([...seedServices, ...adminServices].map((s) => s.slug));
    const slug = input.slug ? uniqueSlug(input.slug, existingSlugs) : uniqueSlug(input.title, existingSlugs);
    const service: Service = { ...input, slug };
    setAdminServices((prev) => {
      const next = [service, ...prev];
      writeLS(LS_KEYS.services, next);
      return next;
    });
    return service;
  }, [adminServices]);

  const updateService = useCallback((slug: string, input: Partial<Service>) => {
    setAdminServices((prev) => {
      const idx = prev.findIndex((s) => s.slug === slug);
      let next: Service[];
      if (idx >= 0) {
        next = prev.map((s) => (s.slug === slug ? { ...s, ...input, slug } : s));
      } else {
        const base = seedServices.find((s) => s.slug === slug);
        if (!base) return prev;
        next = [{ ...base, ...input, slug }, ...prev];
      }
      writeLS(LS_KEYS.services, next);
      return next;
    });
  }, []);

  const deleteService = useCallback((slug: string) => {
    setAdminServices((prev) => {
      const next = prev.filter((s) => s.slug !== slug);
      writeLS(LS_KEYS.services, next);
      return next;
    });
    setHiddenServices((prev) => {
      if (prev.includes(slug)) return prev;
      const next = [...prev, slug];
      writeLS(LS_KEYS.hiddenServices, next);
      return next;
    });
  }, []);

  const addOrder = useCallback((input: NewOrderInput): Order => {
    const order: Order = {
      ...input,
      id: `order-${Date.now()}-${Math.round(Math.random() * 1e5)}`,
      status: input.status ?? "pending",
      date: new Date().toISOString().slice(0, 10),
    };
    setOrders((prev) => {
      const next = [order, ...prev];
      writeLS(LS_KEYS.orders, next);
      return next;
    });
    return order;
  }, []);

  const updateOrderStatus = useCallback((id: string, status: OrderStatus) => {
    setOrders((prev) => {
      const next = prev.map((o) => (o.id === id ? { ...o, status } : o));
      writeLS(LS_KEYS.orders, next);
      return next;
    });
  }, []);

  const updateOrder = useCallback((id: string, patch: Partial<Order>) => {
    setOrders((prev) => {
      const next = prev.map((o) => (o.id === id ? { ...o, ...patch } : o));
      writeLS(LS_KEYS.orders, next);
      return next;
    });
  }, []);

  const deleteOrder = useCallback((id: string) => {
    setOrders((prev) => {
      const next = prev.filter((o) => o.id !== id);
      writeLS(LS_KEYS.orders, next);
      return next;
    });
  }, []);

  const value: StoreContextValue = {
    projects: mergeBySlug(seedProjects, adminProjects, hiddenProjects),
    services: mergeBySlug(seedServices, adminServices, hiddenServices),
    orders,
    addProject,
    updateProject,
    deleteProject,
    addService,
    updateService,
    deleteService,
    addOrder,
    updateOrderStatus,
    updateOrder,
    deleteOrder,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within a StoreProvider");
  return ctx;
}
