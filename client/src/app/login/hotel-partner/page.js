// Story: AM-02 | Owner: Nazish | Hotel Partner login page
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { getRedirectPathForRole } from "@/lib/auth";

export default function HotelPartnerLoginPage() {
  const router = useRouter();
  const { login, isAuthenticated, role, loading } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberSession, setRememberSession] = useState(true);
  const [accordionOpen, setAccordionOpen] = useState(false);
  const [tempNewPassword, setTempNewPassword] = useState("");
  const [tempConfirmPassword, setTempConfirmPassword] = useState("");
  const [tempNotice, setTempNotice] = useState("");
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
      setError("Please enter your hotel partner email and password.");
      return;
    }

    setSubmitting(true);
    try {
      const { redirectTo } = await login({
        email,
        password,
        requiredRole: "hotel_partner",
      });
      router.push(redirectTo);
    } catch (err) {
      setError(err.message || "Hotel Partner sign-in failed.");
    } finally {
      setSubmitting(false);
    }
  }

  function handleTempPasswordSave() {
    setTempNotice("");
    if (tempNewPassword.length < 8) {
      setTempNotice("New password must be at least 8 characters long.");
      return;
    }
    if (tempNewPassword !== tempConfirmPassword) {
      setTempNotice("New password and confirmation do not match.");
      return;
    }
    setPassword(tempNewPassword);
    setTempNotice(
      "Password populated above. Sign in with your verified hotel partner email.",
    );
    setAccordionOpen(false);
  }

  return (
    <main className="w-full min-h-screen pt-28 pb-12 px-4 sm:px-6 bg-[#e9ffec] flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute -top-32 -left-20 w-96 h-96 rounded-full bg-[#79db8d]/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-16 w-80 h-80 rounded-full bg-[#68ff89]/20 blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-[540px] bg-white/95 backdrop-blur-md rounded-[28px] shadow-xl shadow-emerald-900/5 border border-emerald-100 p-6 sm:p-10 flex flex-col gap-6">
        {/* Top Brand + Badge */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-full bg-[#00652c] flex items-center justify-center text-white shrink-0">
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
            <div className="flex flex-col">
              <span className="text-lg font-bold text-[#072011] leading-tight">
                North Tourism
              </span>
              <span className="text-xs text-[#3f493f]">Gilgit-Baltistan</span>
            </div>
          </div>

          <span className="text-xs sm:text-sm px-3.5 py-1.5 rounded-full bg-[#d2f0d7] text-[#00652c] font-semibold inline-flex items-center gap-1.5">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Hotel Portal
          </span>
        </div>

        {/* Heading */}
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl sm:text-[34px] sm:leading-[42px] font-bold text-[#072011] tracking-tight">
            Hotel owner sign in
          </h1>
          <p className="text-sm sm:text-base text-[#3f493f]">
            Manage your verified stay, bookings, and guest messages.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-sm font-medium"
          >
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4"
          noValidate
        >
          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="owner-email"
              className="text-sm sm:text-base font-semibold text-[#072011]"
            >
              Username (your email)
            </label>
            <div className="relative flex items-center">
              <svg
                className="w-5 h-5 text-[#6f7a6e] absolute left-4 pointer-events-none"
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
                id="owner-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. karim@karakoramview.pk"
                className="w-full h-12 pl-12 pr-4 bg-[#ddfbe2] rounded-full text-base text-[#072011] placeholder:text-[#6f7a6e] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#00652c] shadow-sm transition-all"
              />
            </div>
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center">
              <label
                htmlFor="owner-password"
                className="text-sm sm:text-base font-semibold text-[#072011]"
              >
                Password
              </label>
              <Link
                href="/forgot-password"
                className="text-sm font-medium text-[#00652c] hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative flex items-center">
              <svg
                className="w-5 h-5 text-[#6f7a6e] absolute left-4 pointer-events-none"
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
                id="owner-password"
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full h-12 pl-12 pr-12 bg-[#ddfbe2] rounded-full text-base text-[#072011] placeholder:text-[#6f7a6e] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#00652c] shadow-sm transition-all"
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 w-8 h-8 flex items-center justify-center text-[#6f7a6e] hover:text-[#072011]"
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

          <label className="flex items-center gap-2.5 mt-1 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberSession}
              onChange={(e) => setRememberSession(e.target.checked)}
              className="w-4 h-4 rounded accent-[#00652c] cursor-pointer"
            />
            <span className="text-sm sm:text-base text-[#072011]">
              Stay signed in for 30 days
            </span>
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="w-full h-12 mt-2 bg-[#00652c] hover:bg-[#15803d] disabled:opacity-70 text-white rounded-full text-base font-semibold flex items-center justify-center gap-2 transition-all shadow-md shadow-emerald-900/15 cursor-pointer"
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
                d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
              />
            </svg>
            <span>
              {submitting ? "Signing in..." : "Login to Hotel Partner Portal"}
            </span>
          </button>
        </form>

        {/* Expandable First-Login Accordion */}
        <div className="rounded-2xl bg-[#ddfbe2] p-4 flex flex-col gap-3">
          <button
            type="button"
            aria-expanded={accordionOpen}
            onClick={() => setAccordionOpen((prev) => !prev)}
            className="w-full flex items-center justify-between text-left group cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#ccead2] flex items-center justify-center text-[#00652c] shrink-0">
                <svg
                  className="w-4 h-4"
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
              </div>
              <div className="flex flex-col">
                <span className="text-sm sm:text-base font-semibold text-[#072011] group-hover:text-[#00652c] transition-colors">
                  First login: change temporary password
                </span>
                <span className="text-xs sm:text-sm text-[#3f493f]">
                  Received temporary credentials from Portal Admin?
                </span>
              </div>
            </div>
            <svg
              className={`w-5 h-5 text-[#6f7a6e] transition-transform duration-200 ${
                accordionOpen ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>

          {accordionOpen && (
            <div className="flex flex-col gap-3 pt-2 border-t border-emerald-200/80">
              <p className="text-xs sm:text-sm text-[#072011] bg-[#ccead2]/70 rounded-xl p-3">
                Set your permanent password to unlock reservation schedules,
                room allocations, and partner reporting.
              </p>

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="temp-new-password"
                  className="text-sm font-semibold text-[#072011]"
                >
                  New password
                </label>
                <input
                  id="temp-new-password"
                  type="password"
                  value={tempNewPassword}
                  onChange={(e) => setTempNewPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
                  className="w-full h-11 px-4 bg-white rounded-full text-sm text-[#072011] placeholder:text-[#6f7a6e] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="temp-confirm-password"
                  className="text-sm font-semibold text-[#072011]"
                >
                  Confirm password
                </label>
                <input
                  id="temp-confirm-password"
                  type="password"
                  value={tempConfirmPassword}
                  onChange={(e) => setTempConfirmPassword(e.target.value)}
                  placeholder="Re-enter new password"
                  className="w-full h-11 px-4 bg-white rounded-full text-sm text-[#072011] placeholder:text-[#6f7a6e] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
                />
              </div>

              {tempNotice && (
                <p className="text-xs font-medium text-[#00652c]">
                  {tempNotice}
                </p>
              )}

              <button
                type="button"
                onClick={handleTempPasswordSave}
                className="w-full h-11 bg-[#1d3625] hover:bg-[#072011] text-white rounded-full text-sm font-semibold transition-colors cursor-pointer"
              >
                Save and continue
              </button>
            </div>
          )}
        </div>

        <div className="text-center">
          <Link
            href="/login"
            className="text-sm font-semibold text-[#00652c] hover:underline"
          >
            ← Back to Standard Login
          </Link>
        </div>
      </div>
    </main>
  );
}
