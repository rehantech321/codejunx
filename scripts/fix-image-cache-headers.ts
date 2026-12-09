/**
 * Backfills `Cache-Control` on images already in Firebase Storage.
 *
 * Why this is needed
 * ------------------
 * Firebase Storage stores new objects with `Cache-Control: private, max-age=0`
 * unless told otherwise, so browsers refuse to reuse them. While Vercel's image
 * optimizer sat in front of Storage that did not matter much — Vercel cached
 * the optimized copies. The optimizer is now disabled (we exhausted the Hobby
 * plan's 5,000 monthly transformations, which is what made images stop
 * rendering), so visitors now fetch Storage URLs directly. Without this fix
 * every page view re-downloads every image and burns Storage egress.
 *
 * `src/lib/storage.ts` already sets the right header on NEW uploads. This
 * script fixes the files uploaded before that change. It only rewrites
 * metadata — file contents and download URLs are untouched, so nothing in
 * Firestore needs updating and no links break.
 *
 * Requires:
 *   1. .env.local with your Firebase web config (NEXT_PUBLIC_FIREBASE_*)
 *   2. An admin account — the signed-in user's UID must exist in the `admins`
 *      collection, since storage.rules only lets admins write.
 *
 * Usage (dry run — lists what would change, writes nothing):
 *   ADMIN_EMAIL=you@example.com ADMIN_PASSWORD=yourpassword npm run fix-image-cache
 *
 * Apply it:
 *   ADMIN_EMAIL=... ADMIN_PASSWORD=... npm run fix-image-cache -- --apply
 */
import { config } from "dotenv";
import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import {
  getStorage,
  ref,
  listAll,
  getMetadata,
  updateMetadata,
  type StorageReference,
} from "firebase/storage";

// Next.js reads .env.local automatically; a standalone tsx script does not.
config({ path: ".env.local" });

const CACHE_CONTROL = "public, max-age=31536000, immutable";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

/** Storage has no recursive list, so walk the prefixes ourselves. */
async function listAllFiles(dir: StorageReference): Promise<StorageReference[]> {
  const result = await listAll(dir);
  const nested = await Promise.all(result.prefixes.map((prefix) => listAllFiles(prefix)));
  return [...result.items, ...nested.flat()];
}

async function main() {
  const apply = process.argv.includes("--apply");
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!firebaseConfig.apiKey || !firebaseConfig.storageBucket) {
    throw new Error("Missing NEXT_PUBLIC_FIREBASE_* values — is .env.local present?");
  }
  if (!email || !password) {
    throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD (see the comment at the top of this file).");
  }

  const app = initializeApp(firebaseConfig);
  await signInWithEmailAndPassword(getAuth(app), email, password);
  const storage = getStorage(app);

  console.log(`Scanning gs://${firebaseConfig.storageBucket} ...`);
  const files = await listAllFiles(ref(storage, "/"));
  console.log(`Found ${files.length} file(s).\n`);

  let alreadyOk = 0;
  let changed = 0;
  let failed = 0;

  for (const file of files) {
    let meta;
    try {
      meta = await getMetadata(file);
    } catch (err) {
      failed++;
      console.log(`  !! ${file.fullPath} — could not read metadata: ${(err as Error).message}`);
      continue;
    }

    if (meta.cacheControl === CACHE_CONTROL) {
      alreadyOk++;
      continue;
    }

    const current = meta.cacheControl ?? "(none)";
    if (!apply) {
      changed++;
      console.log(`  would update ${file.fullPath}\n      ${current}  ->  ${CACHE_CONTROL}`);
      continue;
    }

    try {
      await updateMetadata(file, { cacheControl: CACHE_CONTROL });
      changed++;
      console.log(`  updated ${file.fullPath}  (was: ${current})`);
    } catch (err) {
      failed++;
      console.log(`  !! ${file.fullPath} — update failed: ${(err as Error).message}`);
    }
  }

  console.log(
    `\n${apply ? "Updated" : "Would update"}: ${changed}   Already correct: ${alreadyOk}   Failed: ${failed}`
  );
  if (!apply && changed > 0) {
    console.log("\nDry run — nothing was written. Re-run with `-- --apply` to make these changes.");
  }
  process.exit(failed > 0 ? 1 : 0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
