export const EXPO_PATH = "/expo";
export const GAME_PATH = "/eco-journey";
export const PUBLIC_MISSION_PATH = "/eco-journey/abu-dhabi-world/mission";

// The book, Abu Dhabi world, and standalone mission have guest modes.
// Keep this an explicit allowlist: Expo, dashboards and submissions still
// require their own authentication/authorization checks.
export function isPublicGameDestination(destination: string | null): boolean {
  if (!destination) return false;
  const pathname = destination.split(/[?#]/, 1)[0].replace(/\/+$/, "") || "/";
  return [
    GAME_PATH,
    "/eco-journey/abu-dhabi-world",
    PUBLIC_MISSION_PATH,
  ].includes(pathname);
}

export function loginHref(destination: string) {
  return `/login?redirectTo=${encodeURIComponent(destination)}`;
}

export function readAuthDestination(search: string) {
  const requested = new URLSearchParams(search).get("redirectTo");
  if (!requested?.startsWith("/") || requested.startsWith("//")) return null;

  try {
    const decoded = decodeURIComponent(requested.split(/[?#]/, 1)[0]);
    if (/[\\\x00-\x20\x7f]/.test(decoded) || decoded.startsWith("//"))
      return null;

    const base = new URL("https://tomorrows-earth.invalid");
    const url = new URL(requested, base);
    const path = new URL(decoded, base).pathname
      .replace(/\/+$/, "")
      .toLowerCase();
    if (
      url.origin !== base.origin ||
      url.pathname.startsWith("//") ||
      path.startsWith("//") ||
      /^\/(login|signup|choose-role)(\/|$)/.test(path)
    ) {
      return null;
    }
    return url.pathname + url.search + url.hash;
  } catch {
    return null;
  }
}

export function dashboardPathForRole(role: string | undefined) {
  if (role === "admin") return "/admin/dashboard";
  if (role === "teacher") return "/teacher/dashboard";
  return "/student/dashboard";
}
