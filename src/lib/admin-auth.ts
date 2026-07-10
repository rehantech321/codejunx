// NOTE: This is a lightweight UI-only gate for the demo admin panel — there is
// no backend, so this does not provide real authentication or security. It
// only hides the admin UI behind a passcode stored in sessionStorage.
const SESSION_KEY = "codejunx_admin_authed";
export const ADMIN_PASSCODE = "codejunx-admin";

export function isAdminAuthed(): boolean {
  if (typeof window === "undefined") return false;
  return window.sessionStorage.getItem(SESSION_KEY) === "true";
}

export function setAdminAuthed(value: boolean) {
  if (typeof window === "undefined") return;
  if (value) window.sessionStorage.setItem(SESSION_KEY, "true");
  else window.sessionStorage.removeItem(SESSION_KEY);
}
