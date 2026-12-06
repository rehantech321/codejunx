/**
 * Pushes the canonical service catalogue (`src/lib/data.ts` → `services`)
 * into Firestore, WITHOUT touching projects, blog posts or anything else.
 *
 * Each service is written to `services/<slug>`, so re-running is safe: an
 * existing document with the same slug is updated in place rather than
 * duplicated.
 *
 * Requires:
 *   1. .env.local with your Firebase web config (NEXT_PUBLIC_FIREBASE_*)
 *   2. An admin account — the signed-in user's UID must exist as a document
 *      in the `admins` collection, since firestore.rules only lets admins
 *      write to `services`.
 *
 * Usage:
 *   ADMIN_EMAIL=you@example.com ADMIN_PASSWORD=yourpassword npm run seed:services
 *
 * Pass --prune to also DELETE any service in Firestore whose slug is not in
 * the canonical list (use this if you have renamed or retired a service):
 *   ADMIN_EMAIL=... ADMIN_PASSWORD=... npm run seed:services -- --prune
 */
import { config } from "dotenv";
import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { getFirestore, doc, setDoc, deleteDoc, collection, getDocs } from "firebase/firestore";
import { services } from "../src/lib/data";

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
        "  ADMIN_EMAIL=you@example.com ADMIN_PASSWORD=... npm run seed:services"
    );
    process.exit(1);
  }

  const prune = process.argv.includes("--prune");

  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);

  console.log(`Signing in as ${email}...`);
  await signInWithEmailAndPassword(auth, email, password);

  const existing = await getDocs(collection(db, "services"));
  const existingSlugs = existing.docs.map((d) => d.id);
  console.log(`Firestore currently has ${existingSlugs.length} service(s).`);

  console.log(`Writing ${services.length} service(s)...`);
  for (const service of services) {
    const { slug, ...data } = service;
    await setDoc(doc(db, "services", slug), data);
    console.log(`  ${existingSlugs.includes(slug) ? "~ updated" : "+ created"}  ${slug}`);
  }

  const canonical = new Set(services.map((s) => s.slug));
  const orphans = existingSlugs.filter((slug) => !canonical.has(slug));

  if (orphans.length > 0) {
    if (prune) {
      console.log(`Pruning ${orphans.length} service(s) not in the canonical list...`);
      for (const slug of orphans) {
        await deleteDoc(doc(db, "services", slug));
        console.log(`  - deleted  ${slug}`);
      }
    } else {
      console.log(
        `\nLeft alone (not in src/lib/data.ts): ${orphans.join(", ")}\n` +
          "Re-run with -- --prune to delete them, or remove them in the admin panel."
      );
    }
  }

  console.log("\nDone. Reload /services to see the changes.");
  process.exit(0);
}

main().catch((err) => {
  console.error("Seeding services failed:", err);
  process.exit(1);
});
