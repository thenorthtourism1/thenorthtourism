// Story: AM-02 | Owner: Nazish | Token and role-based redirect helpers

const TOKEN_KEY = "north_token";
const USER_KEY = "north_user";

export const ROLE_ROUTES = {
  tourist: "/dashboard",
  volunteer: "/dashboard",
  hotel_partner: "/dashboard",
  admin: "/dashboard",
};

export const ROLE_LABELS = {
  tourist: "Tourist",
  volunteer: "Volunteer",
  hotel_partner: "Hotel Partner",
  admin: "Admin",
};

export function getToken() {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function getStoredUser() {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveAuthSession(token, user) {
  if (typeof window === "undefined") return;
  try {
    if (token) window.localStorage.setItem(TOKEN_KEY, token);
    if (user) window.localStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearAuthSession() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(TOKEN_KEY);
    window.localStorage.removeItem(USER_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function getRedirectPathForRole(role) {
  if (!role) return "/dashboard";
  return ROLE_ROUTES[role] || "/dashboard";
}
