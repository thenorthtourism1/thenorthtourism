// Story: AM-02 | Owner: Nazish | Admin sign-in page
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { getRedirectPathForRole } from "@/lib/auth";

export default function AdminLoginPage() {
  const router = useRouter();
  const { login, isAuthenticated, role, loading } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberTerminal, setRememberTerminal] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!loading && isAuthenticated) {
      router.replace(getRedirectPathForRole(role));
    }
  }, [loading, isAuthenticated, role, router]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Official administrator email and secure key are required.");
      return;
    }

    setSubmitting(true);
    try {
      const { redirectTo } = await login({
        email,
        password,
        requiredRole: "admin",
      });
      router.push(redirectTo);
    } catch (err) {
      setError(
        err.message ||
          "Access denied. Official administrator credentials required.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="w-full min-h-screen pt-28 pb-12 px-4 sm:px-6 bg-[#e9ffec] flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute -top-32 -left-20 w-96 h-96 bg-[#95f8a7]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-20 w-96 h-96 bg-[#63fc86]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-[460px] bg-white/95 backdrop-blur-md rounded-[28px] shadow-xl shadow-emerald-900/10 border border-emerald-100 p-7 sm:p-10 overflow-hidden">
        {/* Pine Watermark */}
        <div className="absolute top-0 right-0 -mr-10 -mt-10 opacity-[0.05] pointer-events-none text-[#00652c]">
          <svg
            fill="currentColor"
            height="220"
            viewBox="0 0 100 100"
            width="220"
          >
            <path d="M50 5 L75 45 H60 L80 75 H55 L55 95 H45 L45 75 H20 L40 45 H25 Z" />
          </svg>
        </div>

        {/* Header */}
        <div className="flex flex-col gap-3 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-[#d8f5dd] flex items-center justify-center text-[#00652c]">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 19l8-14 8 14H4z"
                  />
                </svg>
              </div>
              <span className="text-xl font-bold text-[#072011] tracking-tight">
                The North
              </span>
            </div>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#d2f0d7] text-[#00652c] text-xs font-bold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00652c] animate-pulse" />
              Admin
            </span>
          </div>

          <div className="mt-2">
            <h1 className="text-2xl sm:text-[28px] font-bold text-[#072011] tracking-tight">
              Admin sign in
            </h1>
            <p className="text-sm text-[#3f493f] mt-1 leading-relaxed">
              Restricted official access for North Tourism administrators and
              alpine safety dispatchers.
            </p>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-4 p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-sm font-medium"
          >
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4"
          noValidate
        >
          {/* Official Email */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="admin-email"
              className="text-sm font-semibold text-[#072011]"
            >
              Official Email
            </label>
            <div className="relative flex items-center">
              <svg
                className="w-5 h-5 text-[#3f493f] absolute left-4 pointer-events-none"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@northtourism.gb.gov.pk"
                className="w-full min-h-[50px] pl-12 pr-4 bg-[#ddfbe2]/80 text-[#072011] text-base rounded-full outline-none transition-all placeholder:text-[#6f7a6e] focus:bg-white focus:ring-2 focus:ring-[#00652c]"
              />
            </div>
          </div>

          {/* Secure Key */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="admin-password"
                className="text-sm font-semibold text-[#072011]"
              >
                Secure Key
              </label>
              <span className="text-xs text-[#3f493f] font-medium">
                256-bit Key
              </span>
            </div>
            <div className="relative flex items-center">
              <svg
                className="w-5 h-5 text-[#3f493f] absolute left-4 pointer-events-none"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full min-h-[50px] pl-12 pr-12 bg-[#ddfbe2]/80 text-[#072011] text-base rounded-full outline-none transition-all placeholder:text-[#6f7a6e] focus:bg-white focus:ring-2 focus:ring-[#00652c]"
              />
              <button
                type="button"
                aria-label={
                  showPassword ? "Hide secure key" : "Show secure key"
                }
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 w-8 h-8 flex items-center justify-center text-[#3f493f] hover:text-[#072011] rounded-full transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Terminal Checkbox */}
          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberTerminal}
                onChange={(e) => setRememberTerminal(e.target.checked)}
                className="w-4 h-4 rounded accent-[#00652c] cursor-pointer"
              />
              <span className="text-sm text-[#072011]">
                Remember this terminal
              </span>
            </label>
            <span className="text-xs font-semibold text-[#00652c]">
              Trusted Host
            </span>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full min-h-[50px] mt-1 px-6 rounded-full bg-[#00652c] hover:bg-[#006e2c] disabled:opacity-70 text-white text-base font-semibold flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/20 transition-all cursor-pointer"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
              />
            </svg>
            <span>
              {submitting
                ? "Validating credentials..."
                : "Authenticate & Enter"}
            </span>
          </button>
        </form>

        {/* Security Micro-Notice */}
        <div className="mt-6 bg-[#ddfbe2]/70 rounded-2xl p-3.5 flex items-start gap-2.5">
          <svg
            className="w-5 h-5 text-[#6f7a6e] shrink-0 mt-0.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
            />
          </svg>
          <p className="text-xs sm:text-sm text-[#3f493f] leading-snug">
            Authorized personnel only. Sessions are logged and bound to Northern
            Alpine Command Network security protocols.
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between text-xs sm:text-sm font-semibold">
          <Link href="/login" className="text-[#00652c] hover:underline">
            ← Back to Login
          </Link>
          <Link
            href="/forgot-password"
            className="text-[#3f493f] hover:text-[#00652c] hover:underline"
          >
            Forgot key?
          </Link>
        </div>
      </div>
    </main>
  );
}
