/**
 * Seeds the Firebase Local Emulator Suite (NOT production) with a test
 * admin user + one full project, for local dev/testing without touching
 * real data. Requires the emulators to already be running:
 *
 *   firebase emulators:start --only firestore,auth
 *   npx tsx scripts/seed-emulator.ts
 */
process.env.FIRESTORE_EMULATOR_HOST = "127.0.0.1:8080";
process.env.FIREBASE_AUTH_EMULATOR_HOST = "127.0.0.1:9099";

import { initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { getAuth } from "firebase-admin/auth";

const app = initializeApp({ projectId: "codejunx-d622d" });
const db = getFirestore(app);
const auth = getAuth(app);

async function main() {
  const email = "test-admin@codejunx.local";
  const password = "TestAdmin123!";

  let user;
  try {
    user = await auth.getUserByEmail(email);
  } catch {
    user = await auth.createUser({ email, password, displayName: "Test Admin" });
  }

  await db.collection("admins").doc(user.uid).set({ email });
  console.log(`Admin ready: ${email} / ${password} (uid: ${user.uid})`);

  await db.collection("projects").doc("emulator-test-project").set({
    title: "Emulator Test Project",
    description: "A seeded project used to verify the download link flow locally.",
    longDescription: "This project exists only in the local Firebase emulator for testing.",
    thumbnail: "/projects/aura-landing.svg",
    screenshots: ["/projects/aura-landing.svg"],
    category: "Next.js",
    techStack: ["Next.js", "Tailwind"],
    pricing: "free",
    rating: 0,
    reviewCount: 0,
    downloads: 0,
    features: ["Test feature"],
    included: ["Full source code"],
    demoUrl: "https://example.com/live-demo",
    demoVideoUrl: "https://youtube.com/watch?v=dQw4w9WgXcQ",
    downloadUrl: "https://example.com/download/emulator-test-project.zip",
    reviews: [],
    featured: false,
  });
  console.log("Seeded project: emulator-test-project");

  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
