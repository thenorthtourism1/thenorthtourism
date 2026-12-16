// Story: AM-02 | Owner: Nazish | RoleGuard component for frontend route protection
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { getRedirectPathForRole } from "@/lib/auth";

export default function RoleGuard({
  children,
  allowedRoles = ["tourist", "volunteer", "hotel_partner", "admin"],
  fallbackRedirect = "/login",
}) {
  const router = useRouter();
  const { user, role, isAuthenticated, loading } = useAuth();

  const isAuthorized =
    isAuthenticated &&
    user &&
    (!allowedRoles || allowedRoles.length === 0 || allowedRoles.includes(role));

  useEffect(() => {
    if (loading) return;

    if (!isAuthenticated || !user) {
      router.replace(fallbackRedirect);
      return;
    }

    if (
      allowedRoles &&
      allowedRoles.length > 0 &&
      !allowedRoles.includes(role)
    ) {
      router.replace(getRedirectPathForRole(role));
    }
  }, [
    loading,
    isAuthenticated,
    user,
    role,
    allowedRoles,
    fallbackRedirect,
    router,
  ]);

  if (loading || !isAuthorized) {
    return (
      <div className="min-h-[calc(100vh-5rem)] pt-28 pb-16 px-4 flex flex-col items-center justify-center bg-[#F4FBF6] text-[#0B2415]">
        <div className="w-11 h-11 rounded-full border-4 border-[#15803D]/20 border-t-[#15803D] animate-spin mb-4" />
        <p className="text-sm sm:text-base font-semibold text-[#3C5446]">
          Verifying access permissions...
        </p>
      </div>
    );
  }

  return <>{children}</>;
}
