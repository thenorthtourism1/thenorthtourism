// Story: AM-02 | Owner: Nazish | General LoginForm component
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { getRedirectPathForRole } from "@/lib/auth";

export default function LoginForm() {
  const router = useRouter();
  const { login, isAuthenticated, role, loading } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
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
      setError("Please enter your email address and password.");
      return;
    }

    setSubmitting(true);
    try {
      const { redirectTo } = await login({ email, password });
      router.push(redirectTo);
    } catch (err) {
      setError(err.message || "Invalid email or password.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="relative z-10 w-full max-w-[480px] bg-white/95 backdrop-blur-md rounded-[20px] p-6 sm:p-10 shadow-[0_10px_30px_rgba(21,128,61,0.08)] border border-emerald-100">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl sm:text-[32px] sm:leading-[40px] font-bold text-[#0B2415] tracking-tight">
          Login
        </h2>
        <p className="text-sm sm:text-base text-[#3C5446] mt-1">
          Access verified highland services and safe navigation.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm font-medium flex items-start gap-2.5"
        >
          <svg
            className="w-5 h-5 text-red-600 shrink-0 mt-0.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        {/* Email Field */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="login-email"
            className="text-sm sm:text-base font-semibold text-[#0B2415]"
          >
            Email address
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
                d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
              />
            </svg>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your registered email"
              className="w-full h-12 pl-12 pr-4 bg-white text-[#0B2415] placeholder-[#6f7a6e] text-base rounded-2xl border border-emerald-200 focus:outline-none focus:ring-2 focus:ring-[#15803D] focus:border-transparent shadow-sm transition-all"
            />
          </div>
        </div>

        {/* Password Field */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="login-password"
            className="text-sm sm:text-base font-semibold text-[#0B2415]"
          >
            Password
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
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full h-12 pl-12 pr-12 bg-white text-[#0B2415] placeholder-[#6f7a6e] text-base rounded-2xl border border-emerald-200 focus:outline-none focus:ring-2 focus:ring-[#15803D] focus:border-transparent shadow-sm transition-all"
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 h-10 w-10 flex items-center justify-center text-[#6f7a6e] hover:text-[#0B2415] rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#15803D]"
            >
              {showPassword ? (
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
                    d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                  />
                </svg>
              ) : (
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
              )}
            </button>
          </div>
        </div>

        {/* Forgot Password Link */}
        <div className="flex justify-end">
          <Link
            href="/forgot-password"
            className="text-sm font-semibold text-[#15803D] hover:underline rounded-sm"
          >
            Forgot password?
          </Link>
        </div>

        {/* Primary Submit Pill Button */}
        <button
          type="submit"
          disabled={submitting}
          className="w-full h-12 mt-1 rounded-full bg-[#15803D] hover:bg-[#126b33] disabled:opacity-70 text-white text-base font-semibold flex items-center justify-center gap-2 shadow-[0_12px_32px_-4px_rgba(21,128,61,0.25)] transition-all cursor-pointer"
        >
          <span>{submitting ? "Signing in..." : "Login"}</span>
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
        </button>
      </form>

      {/* Bottom Sign-Up & Specialized Portal Links */}
      <div className="mt-6 text-center flex flex-col gap-3">
        <p className="text-sm sm:text-base text-[#3C5446]">
          Don&apos;t have an account?{" "}
          <Link
            href="/signup"
            className="font-bold text-[#15803D] hover:underline ml-1"
          >
            Sign up
          </Link>
        </p>

        <div className="pt-3 border-t border-emerald-100 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs sm:text-sm font-semibold text-[#3C5446]">
          <Link
            href="/login/hotel-partner"
            className="hover:text-[#15803D] transition-colors"
          >
            Hotel Partner Portal →
          </Link>
          <span className="text-emerald-200">|</span>
          <Link
            href="/login/admin"
            className="hover:text-[#15803D] transition-colors"
          >
            Admin Sign In →
          </Link>
        </div>
      </div>
    </div>
  );
}
