/**
 * One-time migration: converts the 3 hardcoded blog posts in
 * src/lib/blog-data.ts into the new Firestore `blogPosts` collection (with
 * their typed content blocks rendered to HTML for the rich text editor),
 * then marks them `published`. Safe to re-run — it overwrites by slug.
 *
 * Requires:
 *   1. .env.local with your Firebase web config (NEXT_PUBLIC_FIREBASE_*)
 *   2. An admin account (doc in the `admins` collection) — only admins can
 *      write blogPosts per firestore.rules.
 *
 * Usage:
 *   ADMIN_EMAIL=you@example.com ADMIN_PASSWORD=yourpassword npx tsx scripts/migrate-blog-posts.ts
 */
import "dotenv/config";
import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { getFirestore, doc, setDoc } from "firebase/firestore";
import { blogPosts, type ContentBlock } from "../src/lib/blog-data";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

function escapeHtml(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function blocksToHtml(blocks: ContentBlock[]): string {
  return blocks
    .map((block) => {
      if (block.type === "h2") return `<h2>${escapeHtml(block.text)}</h2>`;
      if (block.type === "list") return `<ul>${block.items.map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</ul>`;
      return `<p>${escapeHtml(block.text)}</p>`;
    })
    .join("");
}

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

  console.log(`Migrating ${blogPosts.length} blog posts...`);
  for (const post of blogPosts) {
    const { slug, content, ...rest } = post;
    await setDoc(doc(db, "blogPosts", slug), { ...rest, content: blocksToHtml(content), status: "published" });
    console.log(`  + ${slug}`);
  }

  console.log("Done. Existing posts are now live in Firestore and editable from the admin panel.");
  process.exit(0);
}

main().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
