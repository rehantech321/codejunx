import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "@/lib/firebase";

/**
 * Firebase Storage defaults new objects to `Cache-Control: private, max-age=0`,
 * which tells browsers never to reuse them. That was tolerable while Vercel's
 * image optimizer sat in front and did the caching, but the optimizer is now
 * off (see next.config.mjs), so visitors fetch these URLs directly and every
 * page view would otherwise re-download every image from Firebase.
 *
 * `immutable` is safe here because the path below is uniquely timestamped —
 * replacing an image produces a new URL rather than overwriting an old one.
 */
const IMAGE_CACHE_CONTROL = "public, max-age=31536000, immutable";

export async function uploadImage(file: File, folder: string): Promise<string> {
  const path = `${folder}/${Date.now()}-${file.name}`;
  const storageRef = ref(storage, path);
  await uploadBytes(storageRef, file, { cacheControl: IMAGE_CACHE_CONTROL });
  return getDownloadURL(storageRef);
}
