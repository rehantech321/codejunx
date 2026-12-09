import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "@/lib/firebase";
import { encodeToWebp, type EncodeResult } from "@/lib/image-encode";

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

/**
 * Uploads an image, converting it to WebP first.
 *
 * Conversion happens in the browser and is best-effort: formats that must not
 * be re-encoded (SVG, animated GIF) and browsers that cannot encode WebP fall
 * back to storing the original file. `onEncoded` reports what happened so the
 * UI can tell the admin — it never affects the upload itself.
 */
export async function uploadImage(
  file: File,
  folder: string,
  onEncoded?: (result: EncodeResult) => void
): Promise<string> {
  const encoded = await encodeToWebp(file);
  onEncoded?.(encoded);

  const path = `${folder}/${Date.now()}-${encoded.filename}`;
  const storageRef = ref(storage, path);
  await uploadBytes(storageRef, encoded.blob, {
    cacheControl: IMAGE_CACHE_CONTROL,
    contentType: encoded.contentType,
  });
  return getDownloadURL(storageRef);
}
