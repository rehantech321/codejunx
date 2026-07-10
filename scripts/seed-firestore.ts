/**
 * One-time seed script: pushes the starter catalog (src/lib/data.ts) into
 * Firestore so the site isn't empty on first run.
 *
 * Requires:
 *   1. .env.local with your Firebase web config (NEXT_PUBLIC_FIREBASE_*)
 *   2. An admin account that already exists (sign up on /signup) and has
 *      been added to the `admins` collection in the Firebase console
 *      (doc ID = that user's UID) — only admins can write projects/services
 *      per firestore.rules.
 *
 * Usage:
 *   ADMIN_EMAIL=you@example.com ADMIN_PASSWORD=yourpassword npx tsx scripts/seed-firestore.ts
 */
import "dotenv/config";
import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { getFirestore, doc, setDoc } from "firebase/firestore";
import { projects, services } from "../src/lib/data";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

async function main() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) {
    console.error("Set ADMIN_EMAIL and ADMIN_PASSWORD environment variables before running this script.");
    process.exit(1);
  }

  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);

  console.log(`Signing in as ${email}...`);
  await signInWithEmailAndPassword(auth, email, password);

  console.log(`Seeding ${projects.length} projects...`);
  for (const project of projects) {
    const { slug, ...data } = project;
    await setDoc(doc(db, "projects", slug), data);
    console.log(`  + ${slug}`);
  }

  console.log(`Seeding ${services.length} services...`);
  for (const service of services) {
    const { slug, ...data } = service;
    await setDoc(doc(db, "services", slug), data);
    console.log(`  + ${slug}`);
  }

  console.log("Done. Your catalog is now live in Firestore.");
  process.exit(0);
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
