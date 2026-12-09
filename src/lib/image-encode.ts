/**
 * Converts uploaded images to WebP in the browser, before they ever reach
 * Firebase Storage.
 *
 * Why this exists: Vercel's image optimizer is disabled (see next.config.mjs —
 * we exhausted the Hobby plan's monthly transformation quota, which made
 * images stop rendering). Nothing resizes or re-encodes images for us any
 * more, so whatever is uploaded is exactly what every visitor downloads.
 * Encoding once at upload time gives back most of what the optimizer did, for
 * free and permanently.
 *
 * Everything here runs on the client, using canvas. There is no server-side
 * image pipeline to deploy and no extra dependency.
 */

/** Longest edge kept, in pixels. Larger images are scaled down proportionally. */
export const MAX_DIMENSION = 1920;

/** WebP quality. 0.82 is visually clean for photos and screenshots. */
export const WEBP_QUALITY = 0.82;

export interface EncodeResult {
  /** What to upload — the WebP blob, or the untouched original when skipped. */
  blob: Blob;
  filename: string;
  contentType: string;
  converted: boolean;
  /** Why conversion was skipped, when it was. */
  reason?: string;
  originalBytes: number;
  bytes: number;
  resized: boolean;
  width?: number;
  height?: number;
}

function passthrough(file: File, reason: string): EncodeResult {
  return {
    blob: file,
    filename: file.name,
    contentType: file.type || "application/octet-stream",
    converted: false,
    reason,
    originalBytes: file.size,
    bytes: file.size,
    resized: false,
  };
}

function webpName(name: string): string {
  const base = name.replace(/\.[^./\\]+$/, "") || "image";
  return `${base}.webp`;
}

/**
 * An animated GIF would be flattened to its first frame by canvas, silently
 * destroying the animation — so those are passed through untouched. Counts
 * Graphic Control Extension blocks (0x21 0xF9); more than one means animation.
 */
async function isAnimatedGif(file: File): Promise<boolean> {
  try {
    const bytes = new Uint8Array(await file.arrayBuffer());
    let seen = 0;
    for (let i = 0; i < bytes.length - 1; i++) {
      if (bytes[i] === 0x21 && bytes[i + 1] === 0xf9) {
        seen += 1;
        if (seen > 1) return true;
      }
    }
    return false;
  } catch {
    // Unreadable: assume animated and leave it alone rather than risk it.
    return true;
  }
}

type Drawable = ImageBitmap | HTMLImageElement;

/**
 * Decodes to something canvas can draw. `createImageBitmap` is preferred
 * because `imageOrientation: "from-image"` applies EXIF rotation, so photos
 * straight off a phone don't come out sideways.
 *
 * Returns null when the browser cannot decode the format at all (HEIC from an
 * iPhone is the common case), which the caller treats as "upload as-is".
 */
async function decode(file: File): Promise<{ source: Drawable; width: number; height: number; release: () => void } | null> {
  if (typeof createImageBitmap === "function") {
    try {
      const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
      return { source: bitmap, width: bitmap.width, height: bitmap.height, release: () => bitmap.close() };
    } catch {
      // Fall through to the <img> path.
    }
  }

  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new window.Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Image could not be decoded"));
      el.src = url;
    });
    return {
      source: img,
      width: img.naturalWidth,
      height: img.naturalHeight,
      release: () => URL.revokeObjectURL(url),
    };
  } catch {
    URL.revokeObjectURL(url);
    return null;
  }
}

function toBlob(canvas: HTMLCanvasElement, type: string, quality: number): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob(resolve, type, quality));
}

/**
 * Re-encodes `file` as WebP, scaling it down to MAX_DIMENSION first.
 *
 * Never throws and never loses the upload: anything it cannot safely handle
 * (SVG, animated GIF, undecodable formats, a browser without WebP encoding,
 * or a result that came out bigger than the original) is returned untouched
 * with `converted: false` and a reason.
 */
export async function encodeToWebp(file: File): Promise<EncodeResult> {
  if (typeof document === "undefined") return passthrough(file, "Not running in a browser");

  const type = (file.type || "").toLowerCase();

  // Vector art must stay vector — rasterizing an SVG logo to WebP would pin it
  // to one resolution and usually make it larger.
  if (type === "image/svg+xml" || /\.svg$/i.test(file.name)) {
    return passthrough(file, "SVG kept as-is (vector)");
  }

  if (type === "image/gif" && (await isAnimatedGif(file))) {
    return passthrough(file, "Animated GIF kept as-is");
  }

  const decoded = await decode(file);
  if (!decoded || !decoded.width || !decoded.height) {
    return passthrough(file, "Browser could not decode this format");
  }

  try {
    const { source, width, height } = decoded;
    const scale = Math.min(1, MAX_DIMENSION / Math.max(width, height));
    const targetW = Math.max(1, Math.round(width * scale));
    const targetH = Math.max(1, Math.round(height * scale));

    // Already WebP and small enough: re-encoding would only lose quality.
    if (type === "image/webp" && scale === 1) {
      return { ...passthrough(file, "Already WebP"), width, height };
    }

    const canvas = document.createElement("canvas");
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext("2d");
    if (!ctx) return passthrough(file, "Canvas unavailable");

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(source, 0, 0, targetW, targetH);

    const blob = await toBlob(canvas, "image/webp", WEBP_QUALITY);

    // Safari below 16.4 ignores the requested type and hands back a PNG. Trust
    // the blob's own type rather than the request, so a PNG never gets stored
    // under a .webp name.
    if (!blob || blob.type !== "image/webp") {
      return passthrough(file, "This browser cannot encode WebP");
    }

    // Small, already-optimized images can grow when re-encoded. Keep whichever
    // is smaller — unless we also scaled it down, where the smaller pixel
    // dimensions are the point.
    if (blob.size >= file.size && scale === 1) {
      return passthrough(file, "Original was already smaller");
    }

    return {
      blob,
      filename: webpName(file.name),
      contentType: "image/webp",
      converted: true,
      originalBytes: file.size,
      bytes: blob.size,
      resized: scale < 1,
      width: targetW,
      height: targetH,
    };
  } catch {
    return passthrough(file, "Conversion failed");
  } finally {
    decoded.release();
  }
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
