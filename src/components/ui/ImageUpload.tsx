"use client";

import { useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { ImagePlus, Loader2, X } from "lucide-react";
import { uploadImage } from "@/lib/storage";
import { formatBytes, type EncodeResult } from "@/lib/image-encode";

/**
 * Tells the admin what happened to the file they picked: converted and how
 * much smaller, or left alone and why (SVG, animated GIF, a browser that
 * can't encode WebP).
 */
function reportEncoding(result: EncodeResult) {
  if (!result.converted) {
    toast.info(`Uploaded original — ${result.reason ?? "not converted"}`);
    return;
  }
  const saved = result.originalBytes - result.bytes;
  const percent = result.originalBytes > 0 ? Math.round((saved / result.originalBytes) * 100) : 0;
  toast.success(
    `Converted to WebP — ${formatBytes(result.originalBytes)} → ${formatBytes(result.bytes)}` +
      (percent > 0 ? ` (${percent}% smaller)` : ""),
    {
      description: result.resized
        ? `Resized to ${result.width}×${result.height}`
        : undefined,
    }
  );
}

export function ImageUploadSingle({
  label,
  value,
  onChange,
  folder = "projects",
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder?: string;
}) {
  const [uploading, setUploading] = useState(false);

  return (
    <div>
      <p className="mb-1.5 text-sm font-medium text-white/80">{label}</p>
      <div className="flex items-center gap-4">
        <div className="relative h-20 w-32 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-navy-dark/60">
          {value ? (
            <Image src={value} alt="" fill className="object-cover" unoptimized />
          ) : (
            <div className="flex h-full items-center justify-center text-muted">
              {uploading ? <Loader2 className="h-5 w-5 animate-spin" /> : <ImagePlus className="h-5 w-5" />}
            </div>
          )}
        </div>
        <label className="cursor-pointer rounded-full border border-white/10 px-4 py-2 text-xs font-medium text-white/80 transition-colors hover:border-teal/40 hover:text-teal">
          {uploading ? "Uploading..." : value ? "Replace" : "Upload"}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            disabled={uploading}
            onChange={async (e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (!file) return;
              setUploading(true);
              try {
                onChange(await uploadImage(file, folder, reportEncoding));
              } catch (err) {
                console.error("Image upload failed:", err);
                const code = (err as { code?: string })?.code;
                toast.error("Image upload failed", {
                  description: code ? `${code} — Please try again.` : "Please try again.",
                });
              } finally {
                setUploading(false);
              }
            }}
          />
        </label>
      </div>
    </div>
  );
}

export function ImageUploadMulti({
  label,
  values,
  onChange,
  max = 4,
  folder = "projects",
}: {
  label: string;
  values: string[];
  onChange: (next: string[]) => void;
  max?: number;
  folder?: string;
}) {
  const [uploading, setUploading] = useState(false);

  return (
    <div>
      <p className="mb-1.5 text-sm font-medium text-white/80">
        {label} <span className="text-muted">(up to {max})</span>
      </p>
      <div className="flex flex-wrap gap-3">
        {values.map((src, i) => (
          <div key={i} className="relative h-20 w-28 overflow-hidden rounded-lg border border-white/10 bg-navy-dark/60">
            <Image src={src} alt="" fill className="object-cover" unoptimized />
            <button
              type="button"
              onClick={() => onChange(values.filter((_, idx) => idx !== i))}
              aria-label="Remove screenshot"
              className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-navy-dark/80 text-white hover:text-red-400"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        ))}
        {values.length < max && (
          <label className="flex h-20 w-28 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-white/15 text-muted transition-colors hover:border-teal/40 hover:text-teal">
            {uploading ? <Loader2 className="h-5 w-5 animate-spin" /> : <ImagePlus className="h-5 w-5" />}
            <span className="text-[10px]">{uploading ? "Uploading..." : "Add image"}</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              disabled={uploading}
              onChange={async (e) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                if (!file) return;
                setUploading(true);
                try {
                  onChange([...values, await uploadImage(file, folder, reportEncoding)]);
                } catch (err) {
                  console.error("Image upload failed:", err);
                  const code = (err as { code?: string })?.code;
                  toast.error("Image upload failed", {
                    description: code ? `${code} — Please try again.` : "Please try again.",
                  });
                } finally {
                  setUploading(false);
                }
              }}
            />
          </label>
        )}
      </div>
    </div>
  );
}
