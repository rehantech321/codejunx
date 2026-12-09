"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  collection,
  deleteField,
  doc,
  increment,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  deleteDoc,
  where,
  writeBatch,
} from "firebase/firestore";
import type { BlogPost, CustomPage, Order, OrderStatus, Project, Review, Service, TeamMember } from "@/types";
import { db } from "@/lib/firebase";
import { useAuth } from "@/lib/auth-context";

function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") || "item"
  );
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

function omitSlug<T extends { slug?: unknown }>(obj: T): Omit<T, "slug"> {
  const clone: Partial<T> = { ...obj };
  delete clone.slug;
  return clone as Omit<T, "slug">;
}

// Only recurse into genuine plain object literals — Firestore sentinels like
// serverTimestamp()/deleteField() and Date/Timestamp instances are class
// instances, not plain objects, and must pass through untouched or Firestore
// stops recognizing them as sentinels.
function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && Object.getPrototypeOf(value) === Object.prototype;
}

// Firestore rejects explicit `undefined` values (throws at write time), but
// our forms naturally produce them for cleared/empty optional fields (e.g.
// `downloadUrl: someValue.trim() || undefined`). Strip them recursively so
// writes never crash — used for setDoc (full-document writes), where an
// omitted key is already correct since the whole document is replaced.
function stripUndefinedDeep<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((v) => stripUndefinedDeep(v)) as unknown as T;
  }
  if (isPlainObject(value)) {
    const result: Record<string, unknown> = {};
    for (const [key, v] of Object.entries(value)) {
      if (v === undefined) continue;
      result[key] = stripUndefinedDeep(v);
    }
    return result as T;
  }
  return value;
}

// For updateDoc (partial writes): a top-level `undefined` means "the admin
// cleared this field," so it must become Firestore's deleteField() sentinel
// to actually remove the stale value — simply omitting the key would leave
// the old value untouched. Nested object/array values (e.g. Order.setup) are
// being set wholesale, not partially patched, so those just get undefined
// stripped out normally.
function toUpdatePayload<T extends object>(obj: T): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const [key, v] of Object.entries(obj)) {
    result[key] = v === undefined ? deleteField() : stripUndefinedDeep(v);
  }
  return result;
}

export type NewProjectInput = Omit<Project, "slug" | "rating" | "reviewCount" | "downloads" | "reviews"> & {
  slug?: string;
};
export type NewServiceInput = Omit<Service, "slug"> & { slug?: string };
export type NewOrderInput = Omit<Order, "id" | "date" | "status"> & { status?: OrderStatus };
export type NewBlogPostInput = Omit<BlogPost, "slug"> & { slug?: string };
export type NewTeamMemberInput = Omit<TeamMember, "id" | "createdAt">;
export type NewPageInput = Omit<CustomPage, "slug" | "createdAt"> & { slug?: string };

// Custom pages are served at the site root (/{slug}), so they must never take
// a slug that an existing route or framework path already owns.
const RESERVED_PAGE_SLUGS = [
  "admin",
  "api",
  "blog",
  "contact",
  "dashboard",
  "delete_account",
  "invite",
  "login",
  "privacy",
  "projects",
  "services",
  "signup",
  "team",
  "sitemap",
  "robots",
  "icon",
  "opengraph-image",
  "twitter-image",
];

function sortTeamMembers(members: TeamMember[]): TeamMember[] {
  return [...members].sort((a, b) => a.createdAt - b.createdAt);
}

interface StoreContextValue {
  projects: Project[];
  services: Service[];
  orders: Order[];
  blogPosts: BlogPost[];
  teamMembers: TeamMember[];
  pages: CustomPage[];
  loadingProjects: boolean;
  loadingServices: boolean;
  loadingBlogPosts: boolean;
  loadingTeam: boolean;
  addProject: (input: NewProjectInput) => Promise<Project>;
  updateProject: (slug: string, input: Partial<Project>) => Promise<void>;
  deleteProject: (slug: string) => Promise<void>;
  incrementProjectDownloads: (slug: string) => Promise<void>;
  addProjectReview: (slug: string, review: Omit<Review, "id" | "date">) => Promise<void>;
  addService: (input: NewServiceInput) => Promise<Service>;
  updateService: (slug: string, input: Partial<Service>) => Promise<void>;
  deleteService: (slug: string) => Promise<void>;
  addOrder: (input: NewOrderInput) => Promise<Order>;
  updateOrderStatus: (id: string, status: OrderStatus) => Promise<void>;
  updateOrder: (id: string, patch: Partial<Order>) => Promise<void>;
  deleteOrder: (id: string) => Promise<void>;
  addBlogPost: (input: NewBlogPostInput) => Promise<BlogPost>;
  updateBlogPost: (slug: string, input: Partial<BlogPost>) => Promise<void>;
  deleteBlogPost: (slug: string) => Promise<void>;
  addBlogPosts: (inputs: NewBlogPostInput[]) => Promise<BlogPost[]>;
  addTeamMember: (input: NewTeamMemberInput) => Promise<TeamMember>;
  updateTeamMember: (id: string, input: Partial<NewTeamMemberInput>) => Promise<void>;
  deleteTeamMember: (id: string) => Promise<void>;
  addPage: (input: NewPageInput) => Promise<CustomPage>;
  updatePage: (slug: string, input: Partial<NewPageInput>) => Promise<void>;
  deletePage: (slug: string) => Promise<void>;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [loadingServices, setLoadingServices] = useState(true);
  const [loadingBlogPosts, setLoadingBlogPosts] = useState(true);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [loadingTeam, setLoadingTeam] = useState(true);
  const [pages, setPages] = useState<CustomPage[]>([]);

  useEffect(() => {
    const unsub = onSnapshot(
      collection(db, "projects"),
      (snap) => {
        setProjects(snap.docs.map((d) => ({ ...(d.data() as Omit<Project, "slug">), slug: d.id })));
        setLoadingProjects(false);
      },
      () => setLoadingProjects(false)
    );
    return unsub;
  }, []);

  useEffect(() => {
    const unsub = onSnapshot(
      collection(db, "services"),
      (snap) => {
        setServices(snap.docs.map((d) => ({ ...(d.data() as Omit<Service, "slug">), slug: d.id })));
        setLoadingServices(false);
      },
      () => setLoadingServices(false)
    );
    return unsub;
  }, []);

  useEffect(() => {
    const unsub = onSnapshot(
      collection(db, "teamMembers"),
      (snap) => {
        setTeamMembers(
          sortTeamMembers(snap.docs.map((d) => ({ ...(d.data() as Omit<TeamMember, "id">), id: d.id })))
        );
        setLoadingTeam(false);
      },
      () => setLoadingTeam(false)
    );
    return unsub;
  }, []);

  useEffect(() => {
    if (authLoading) return;

    // Same visibility model as blog posts: drafts stay admin-only, and a
    // non-admin `list` must filter on status to satisfy firestore.rules.
    const q = isAdmin
      ? collection(db, "pages")
      : query(collection(db, "pages"), where("status", "==", "published"));
    const unsub = onSnapshot(
      q,
      (snap) => {
        setPages(
          snap.docs
            .map((d) => ({ ...(d.data() as Omit<CustomPage, "slug">), slug: d.id }))
            .sort((a, b) => a.createdAt - b.createdAt)
        );
      },
      (err) => console.error("Pages listener failed:", err)
    );
    return unsub;
  }, [isAdmin, authLoading]);

  useEffect(() => {
    if (authLoading) return;

    if (isAdmin) {
      const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));
      const unsub = onSnapshot(
        q,
        (snap) => {
          setOrders(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Order, "id">) })));
        },
        (err) => console.error("Admin orders listener failed:", err)
      );
      return unsub;
    }

    if (user) {
      const q = query(collection(db, "orders"), where("userId", "==", user.uid), orderBy("createdAt", "desc"));
      const unsub = onSnapshot(
        q,
        (snap) => {
          setOrders(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Order, "id">) })));
        },
        (err) => console.error("Orders listener failed:", err)
      );
      return unsub;
    }

    setOrders([]);
  }, [isAdmin, user, authLoading]);

  useEffect(() => {
    if (authLoading) return;

    // Non-admins only ever see published posts — drafts must never reach a
    // visitor's browser, so the filter is applied at the query level (also
    // required by firestore.rules for a non-admin `list`).
    const q = isAdmin
      ? collection(db, "blogPosts")
      : query(collection(db, "blogPosts"), where("status", "==", "published"));
    const unsub = onSnapshot(
      q,
      (snap) => {
        setBlogPosts(snap.docs.map((d) => ({ ...(d.data() as Omit<BlogPost, "slug">), slug: d.id })));
        setLoadingBlogPosts(false);
      },
      (err) => {
        console.error("Blog posts listener failed:", err);
        setLoadingBlogPosts(false);
      }
    );
    return unsub;
  }, [isAdmin, authLoading]);

  const addProject = useCallback(
    async (input: NewProjectInput): Promise<Project> => {
      const existingSlugs = new Set(projects.map((p) => p.slug));
      const slug = input.slug ? uniqueSlug(input.slug, existingSlugs) : uniqueSlug(input.title, existingSlugs);
      const project: Project = { ...input, slug, rating: 0, reviewCount: 0, downloads: 0, reviews: [] };
      await setDoc(doc(db, "projects", slug), stripUndefinedDeep(omitSlug(project)));
      return project;
    },
    [projects]
  );

  const updateProject = useCallback(async (slug: string, input: Partial<Project>) => {
    await updateDoc(doc(db, "projects", slug), toUpdatePayload(omitSlug(input)));
  }, []);

  const deleteProject = useCallback(async (slug: string) => {
    await deleteDoc(doc(db, "projects", slug));
  }, []);

  const incrementProjectDownloads = useCallback(async (slug: string) => {
    await updateDoc(doc(db, "projects", slug), { downloads: increment(1) });
  }, []);

  const addProjectReview = useCallback(
    async (slug: string, review: Omit<Review, "id" | "date">) => {
      const project = projects.find((p) => p.slug === slug);
      if (!project) return;
      const newReview: Review = {
        ...review,
        id: crypto.randomUUID(),
        date: new Date().toISOString().slice(0, 10),
      };
      const reviews = [newReview, ...project.reviews];
      const reviewCount = reviews.length;
      const rating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviewCount;
      await updateDoc(doc(db, "projects", slug), { reviews, rating, reviewCount });
    },
    [projects]
  );

  const addService = useCallback(
    async (input: NewServiceInput): Promise<Service> => {
      const existingSlugs = new Set(services.map((s) => s.slug));
      const slug = input.slug ? uniqueSlug(input.slug, existingSlugs) : uniqueSlug(input.title, existingSlugs);
      const service: Service = { ...input, slug };
      await setDoc(doc(db, "services", slug), stripUndefinedDeep(omitSlug(service)));
      return service;
    },
    [services]
  );

  const updateService = useCallback(async (slug: string, input: Partial<Service>) => {
    await updateDoc(doc(db, "services", slug), toUpdatePayload(omitSlug(input)));
  }, []);

  const deleteService = useCallback(async (slug: string) => {
    await deleteDoc(doc(db, "services", slug));
  }, []);

  const addOrder = useCallback(async (input: NewOrderInput): Promise<Order> => {
    const docRef = doc(collection(db, "orders"));
    const order: Order & { createdAt: unknown } = {
      ...input,
      id: docRef.id,
      status: input.status ?? "pending",
      date: new Date().toISOString().slice(0, 10),
      createdAt: serverTimestamp(),
    };
    await setDoc(docRef, stripUndefinedDeep(order));
    return order;
  }, []);

  const updateOrderStatus = useCallback(async (id: string, status: OrderStatus) => {
    await updateDoc(doc(db, "orders", id), { status });
  }, []);

  const updateOrder = useCallback(async (id: string, patch: Partial<Order>) => {
    await updateDoc(doc(db, "orders", id), toUpdatePayload(patch));
  }, []);

  const deleteOrder = useCallback(async (id: string) => {
    await deleteDoc(doc(db, "orders", id));
  }, []);

  const addBlogPost = useCallback(
    async (input: NewBlogPostInput): Promise<BlogPost> => {
      const existingSlugs = new Set(blogPosts.map((p) => p.slug));
      const slug = input.slug ? uniqueSlug(input.slug, existingSlugs) : uniqueSlug(input.title, existingSlugs);
      // createdAt orders posts that share a publishedAt date (which is
      // date-only) — see sortBlogPostsByDate.
      const post: BlogPost = { ...input, slug, createdAt: input.createdAt ?? Date.now() };
      await setDoc(doc(db, "blogPosts", slug), stripUndefinedDeep(omitSlug(post)));
      return post;
    },
    [blogPosts]
  );

  const addBlogPosts = useCallback(
    async (inputs: NewBlogPostInput[]): Promise<BlogPost[]> => {
      if (inputs.length > 500) {
        throw new Error("A JSON import can contain at most 500 posts.");
      }

      const existingSlugs = new Set(blogPosts.map((p) => p.slug));
      const batch = writeBatch(db);
      // One timestamp for the whole import: posts within a batch have no
      // meaningful order between them (they fall back to title), but a later
      // import still sorts above an earlier one for the same publishedAt date.
      const importedAt = Date.now();
      const posts = inputs.map((input) => {
        const slug = uniqueSlug(input.slug || input.title, existingSlugs);
        existingSlugs.add(slug);
        const post: BlogPost = { ...input, slug, createdAt: input.createdAt ?? importedAt };
        batch.set(doc(db, "blogPosts", slug), stripUndefinedDeep(omitSlug(post)));
        return post;
      });

      await batch.commit();
      return posts;
    },
    [blogPosts]
  );

  const updateBlogPost = useCallback(async (slug: string, input: Partial<BlogPost>) => {
    await updateDoc(doc(db, "blogPosts", slug), toUpdatePayload(omitSlug(input)));
  }, []);

  const deleteBlogPost = useCallback(async (slug: string) => {
    await deleteDoc(doc(db, "blogPosts", slug));
  }, []);

  const addTeamMember = useCallback(async (input: NewTeamMemberInput): Promise<TeamMember> => {
    const docRef = doc(collection(db, "teamMembers"));
    const data: Omit<TeamMember, "id"> = { ...input, createdAt: Date.now() };
    await setDoc(docRef, stripUndefinedDeep(data));
    return { ...data, id: docRef.id };
  }, []);

  const updateTeamMember = useCallback(async (id: string, input: Partial<NewTeamMemberInput>) => {
    await updateDoc(doc(db, "teamMembers", id), toUpdatePayload(input));
  }, []);

  const deleteTeamMember = useCallback(async (id: string) => {
    await deleteDoc(doc(db, "teamMembers", id));
  }, []);

  const addPage = useCallback(
    async (input: NewPageInput): Promise<CustomPage> => {
      const existingSlugs = new Set([...RESERVED_PAGE_SLUGS, ...pages.map((p) => p.slug)]);
      const slug = uniqueSlug(input.slug || input.title, existingSlugs);
      const page: CustomPage = { ...input, slug, createdAt: Date.now() };
      await setDoc(doc(db, "pages", slug), stripUndefinedDeep(omitSlug(page)));
      return page;
    },
    [pages]
  );

  const updatePage = useCallback(async (slug: string, input: Partial<NewPageInput>) => {
    await updateDoc(doc(db, "pages", slug), toUpdatePayload(omitSlug(input)));
  }, []);

  const deletePage = useCallback(async (slug: string) => {
    await deleteDoc(doc(db, "pages", slug));
  }, []);

  const value: StoreContextValue = {
    projects,
    services,
    orders,
    blogPosts,
    teamMembers,
    pages,
    loadingProjects,
    loadingServices,
    loadingBlogPosts,
    loadingTeam,
    addProject,
    updateProject,
    deleteProject,
    incrementProjectDownloads,
    addProjectReview,
    addService,
    updateService,
    deleteService,
    addOrder,
    updateOrderStatus,
    updateOrder,
    deleteOrder,
    addBlogPost,
    addBlogPosts,
    updateBlogPost,
    deleteBlogPost,
    addTeamMember,
    updateTeamMember,
    deleteTeamMember,
    addPage,
    updatePage,
    deletePage,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within a StoreProvider");
  return ctx;
}
