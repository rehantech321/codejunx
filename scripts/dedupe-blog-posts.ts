/**
 * Permanently deletes duplicate blog posts from Firestore.
 *
 * The site already hides duplicates at read time (see `dedupeBlogPosts` in
 * src/lib/blog-content.ts), so running this is optional housekeeping — it
 * removes the redundant documents from the database and from the admin panel.
 *
 * Duplicates are detected by identical (normalised) title. The copy with the
 * cleanest slug is kept — exactly the same rule the site uses — so this script
 * can never disagree with what the public pages show.
 *
 * Requires:
 *   1. .env.local with your Firebase web config (NEXT_PUBLIC_FIREBASE_*)
 *   2. An admin account — the signed-in user's UID must exist in the `admins`
 *      collection, since firestore.rules only lets admins write blogPosts.
 *
 * Usage (dry run — lists what WOULD be deleted, changes nothing):
 *   ADMIN_EMAIL=you@example.com ADMIN_PASSWORD=... npm run dedupe-blog
 *
 * Usage (actually delete):
 *   ADMIN_EMAIL=you@example.com ADMIN_PASSWORD=... npm run dedupe-blog -- --apply
 */
import { config } from "dotenv";
import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { getFirestore, collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import type { BlogPost } from "../src/types";
import { dedupeBlogPosts } from "../src/lib/blog-content";

// Next.js reads .env.local automatically; a standalone tsx script does not.
config({ path: ".env.local" });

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
    console.error(
      "Set ADMIN_EMAIL and ADMIN_PASSWORD before running this script.\n" +
        "  ADMIN_EMAIL=you@example.com ADMIN_PASSWORD=... npm run dedupe-blog"
    );
    process.exit(1);
  }

  const apply = process.argv.includes("--apply");

  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);

  console.log(`Signing in as ${email}...`);
  await signInWithEmailAndPassword(auth, email, password);

  // Signed in as an admin, so this reads drafts as well as published posts.
  const snap = await getDocs(collection(db, "blogPosts"));
  const posts = snap.docs.map((d) => ({ ...(d.data() as Omit<BlogPost, "slug">), slug: d.id }));
  console.log(`Read ${posts.length} blog post(s).`);

  const { aliases } = dedupeBlogPosts(posts);
  const duplicates = Object.entries(aliases);

  if (duplicates.length === 0) {
    console.log("No duplicates found. Nothing to do.");
    process.exit(0);
  }

  console.log(`\nFound ${duplicates.length} duplicate post(s):`);
  for (const [dupSlug, canonicalSlug] of duplicates) {
    const dup = posts.find((p) => p.slug === dupSlug);
    console.log(`  ${dupSlug}`);
    console.log(`    title : ${dup?.title}`);
    console.log(`    keep  : ${canonicalSlug}`);
  }

  if (!apply) {
    console.log("\nDry run — nothing was deleted.");
    console.log("Re-run with -- --apply to delete the duplicates above.");
    process.exit(0);
  }

  console.log("\nDeleting...");
  for (const [dupSlug] of duplicates) {
    await deleteDoc(doc(db, "blogPosts", dupSlug));
    console.log(`  - deleted  ${dupSlug}`);
  }

  console.log("\nDone. Rebuild/redeploy so the sitemap and static pages refresh.");
  process.exit(0);
}

main().catch((err) => {
  console.error("Dedupe failed:", err);
  process.exit(1);
});
