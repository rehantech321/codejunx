import "server-only";
import { collection, doc, getDoc, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { Project, Service } from "@/types";

/**
 * Server-side (SSR/SSG/ISR) one-time reads of the public catalog, so search
 * engines and social crawlers get fully-rendered HTML on first load. Client
 * components layer live `onSnapshot` updates on top of this initial data
 * (see `useStore()` + the `loadingProjects`/`loadingServices` flags).
 */

export async function getServerProjects(): Promise<Project[]> {
  try {
    const snap = await getDocs(collection(db, "projects"));
    return snap.docs.map((d) => ({ ...(d.data() as Omit<Project, "slug">), slug: d.id }));
  } catch (err) {
    console.error("getServerProjects failed:", err);
    return [];
  }
}

export async function getServerServices(): Promise<Service[]> {
  try {
    const snap = await getDocs(collection(db, "services"));
    return snap.docs.map((d) => ({ ...(d.data() as Omit<Service, "slug">), slug: d.id }));
  } catch (err) {
    console.error("getServerServices failed:", err);
    return [];
  }
}

export async function getServerProject(slug: string): Promise<Project | null> {
  try {
    const snap = await getDoc(doc(db, "projects", slug));
    if (!snap.exists()) return null;
    return { ...(snap.data() as Omit<Project, "slug">), slug: snap.id };
  } catch (err) {
    console.error("getServerProject failed:", err);
    return null;
  }
}
