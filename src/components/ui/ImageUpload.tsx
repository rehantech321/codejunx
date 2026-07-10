"use client";

import Image from "next/image";
import { ImagePlus, X } from "lucide-react";

function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function ImageUploadSingle({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (dataUrl: string) => void;
}) {
  return (
    <div>
      <p className="mb-1.5 text-sm font-medium text-white/80">{label}</p>
      <div className="flex items-center gap-4">
        <div className="relative h-20 w-32 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-navy-dark/60">
          {value ? (
            <Image src={value} alt="" fill className="object-cover" unoptimized />
          ) : (
            <div className="flex h-full items-center justify-center text-muted">
              <ImagePlus className="h-5 w-5" />
            </div>
          )}
        </div>
        <label className="cursor-pointer rounded-full border border-white/10 px-4 py-2 text-xs font-medium text-white/80 transition-colors hover:border-teal/40 hover:text-teal">
          {value ? "Replace" : "Upload"}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              if (file) onChange(await readAsDataUrl(file));
              e.target.value = "";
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
}: {
  label: string;
  values: string[];
  onChange: (next: string[]) => void;
  max?: number;
}) {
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
            <ImagePlus className="h-5 w-5" />
            <span className="text-[10px]">Add image</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (file) onChange([...values, await readAsDataUrl(file)]);
                e.target.value = "";
              }}
            />
          </label>
        )}
      </div>
    </div>
  );
}
