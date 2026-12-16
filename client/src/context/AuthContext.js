// Story: AM-02 | Owner: Nazish | Holds the logged-in user and role
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import { API_URL } from "@/lib/api";
import {
  clearAuthSession,
  getRedirectPathForRole,
  getStoredUser,
  getToken,
  saveAuthSession,
} from "@/lib/auth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function hydrateSession() {
      const savedToken = getToken();
      const savedUser = getStoredUser();

      if (!savedToken) {
        if (isMounted) setLoading(false);
        return;
      }

      if (isMounted) {
        setToken(savedToken);
        if (savedUser) setUser(savedUser);
      }

      try {
        const res = await fetch(`${API_URL}/api/auth/me`, {
          headers: {
            Authorization: `Bearer ${savedToken}`,
          },
        });

        if (!res.ok) {
          clearAuthSession();
          if (isMounted) {
            setToken(null);
            setUser(null);
          }
        } else {
          const data = await res.json();
          if (data?.user && isMounted) {
            const normalizedUser = {
              id: data.user._id || data.user.id,
              name: data.user.name,
              email: data.user.email,
              phone: data.user.phone,
              role: data.user.role,
            };
            saveAuthSession(savedToken, normalizedUser);
            setUser(normalizedUser);
          }
        }
      } catch {
        // Keep cached session if backend is temporarily unreachable
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    hydrateSession();
    return () => {
      isMounted = false;
    };
  }, []);

  const setSession = useCallback((nextToken, nextUser) => {
    saveAuthSession(nextToken, nextUser);
    setToken(nextToken);
    setUser(nextUser);
  }, []);

  const login = useCallback(
    async ({ email, password, requiredRole = null }) => {
      const res = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.message || "Invalid email or password.");
      }

      if (requiredRole && data.user?.role !== requiredRole) {
        clearAuthSession();
        throw new Error(
          requiredRole === "admin"
            ? "Access denied. Official administrator credentials required."
            : "This portal is restricted to verified Hotel Partner accounts.",
        );
      }

      saveAuthSession(data.token, data.user);
      setToken(data.token);
      setUser(data.user);

      return {
        user: data.user,
        redirectTo: getRedirectPathForRole(data.user?.role),
      };
    },
    [],
  );

  const logout = useCallback(
    (redirectPath = "/login") => {
      clearAuthSession();
      setToken(null);
      setUser(null);
      router.push(redirectPath);
    },
    [router],
  );

  const value = useMemo(
    () => ({
      user,
      token,
      role: user?.role || null,
      isAuthenticated: Boolean(token && user),
      loading,
      login,
      setSession,
      logout,
    }),
    [user, token, loading, login, setSession, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }
  return ctx;
}
