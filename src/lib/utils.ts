import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k`;
  return `${n}`;
}

export function formatPrice(n: number): string {
  return `$${n}`;
}

// Self-contained fallback avatar (no external image service) for reviewers
// who haven't uploaded/synced a profile photo — a teal circle with their
// first initial, matching the brand palette used everywhere else.
export function initialAvatar(name: string): string {
  const letter = (name.trim()[0] ?? "?").toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="88" height="88"><rect width="88" height="88" rx="44" fill="#20B5A8"/><text x="50%" y="50%" dy=".08em" text-anchor="middle" dominant-baseline="middle" font-family="sans-serif" font-size="36" fill="#1B202C">${letter}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const AUTH_ERROR_MESSAGES: Record<string, string> = {
  "auth/invalid-credential": "Incorrect email or password.",
  "auth/user-not-found": "No account found with that email.",
  "auth/wrong-password": "Incorrect email or password.",
  "auth/email-already-in-use": "An account with that email already exists.",
  "auth/weak-password": "Password must be at least 6 characters.",
  "auth/invalid-email": "Enter a valid email address.",
  "auth/popup-closed-by-user": "Sign-in was cancelled.",
  "auth/network-request-failed": "Network error — check your connection and try again.",
  "auth/too-many-requests": "Too many attempts. Please try again later.",
};

export function getAuthErrorMessage(error: unknown): string {
  const code =
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    typeof error.code === "string"
      ? error.code
      : "";

  if (code === "auth/unauthorized-domain") {
    const hostname = typeof window === "undefined" ? "this website's domain" : window.location.hostname;
    return `Google sign-in isn't authorized for ${hostname}. Add it in Firebase Console under Authentication > Settings > Authorized domains.`;
  }

  if (code === "auth/operation-not-allowed") {
    return "Google sign-in is disabled. Enable the Google provider in Firebase Console under Authentication > Sign-in method.";
  }

  return AUTH_ERROR_MESSAGES[code] ?? "Something went wrong. Please try again.";
}
