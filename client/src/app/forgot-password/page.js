// Story: AM-02 | Owner: Nazish | Shared Forgot Password page
"use client";

import { useState } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const trimmed = email.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!isValidEmail) {
      setError("Please provide a valid registered email address.");
      return;
    }

    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 500);
  }

  return (
    <main className="w-full min-h-screen pt-24 lg:pt-20 bg-[#F4FBF6] flex flex-col lg:flex-row">
      {/* Left Half: Alpine Scenic Visual Display */}
      <section className="relative w-full lg:w-1/2 min-h-[360px] lg:min-h-[calc(100vh-5rem)] flex flex-col justify-end p-8 sm:p-12 lg:p-16 overflow-hidden bg-[#072011]">
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/hero/karakoram-hero.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#072011]/95 via-[#072011]/50 to-transparent" />

        <div className="relative z-10 max-w-xl flex flex-col gap-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md w-fit">
            <svg
              className="w-5 h-5 text-[#79db8d]"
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
            <span className="text-sm sm:text-base text-white font-medium tracking-wide">
              Highland Pass Portal
            </span>
          </div>

          <h1 className="text-3xl sm:text-[36px] sm:leading-[44px] text-white font-bold tracking-tight">
            Welcome to The North
          </h1>
          <p className="text-base sm:text-[18px] leading-[28px] text-[#d2f0d7]">
            Check the road. Plan the trip. Travel safe.
          </p>

          <div className="mt-3 flex items-center gap-3 pt-4 text-sm sm:text-base text-[#d3ffd5]/90">
            <svg
              className="w-5 h-5 text-[#79db8d] shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
              />
            </svg>
            <span>
              Real-time Karakoram weather &amp; verified alpine waypoints
            </span>
          </div>
        </div>
      </section>

      {/* Right Half: Minimalist Glass Recovery Card */}
      <section className="relative w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-10 lg:p-16 bg-[#F4FBF6] overflow-hidden">
        <div className="absolute w-96 h-96 rounded-full bg-[#00652c]/10 blur-3xl pointer-events-none -top-12 -right-12" />
        <div className="absolute w-80 h-80 rounded-full bg-[#63fc86]/20 blur-3xl pointer-events-none -bottom-8 -left-8" />

        <div className="relative z-10 w-full max-w-[480px] bg-white/95 backdrop-blur-md rounded-[20px] p-8 sm:p-12 shadow-[0_12px_32px_-4px_rgba(21,128,61,0.08)] border border-emerald-100 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <div className="w-12 h-12 rounded-full bg-[#15803D]/10 flex items-center justify-center mb-1 text-[#15803D]">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
            </div>
            <h2 className="text-2xl sm:text-[32px] sm:leading-[40px] text-[#0B2415] font-bold tracking-tight">
              Reset your password
            </h2>
            <p className="text-sm sm:text-base text-[#3C5446] leading-relaxed">
              Enter your email and we will send you a reset link.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5"
            noValidate
          >
            <div className="flex flex-col gap-2">
              <label
                htmlFor="recovery-email"
                className="text-sm sm:text-base font-semibold text-[#0B2415] flex items-center justify-between"
              >
                <span>Email</span>
                <span className="text-xs sm:text-sm text-[#3C5446] font-normal">
                  Registered Account
                </span>
              </label>

              <div className="relative flex items-center">
                <svg
                  className="w-5 h-5 text-[#3C5446] absolute left-4 pointer-events-none"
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
                  id="recovery-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (sent) setSent(false);
                  }}
                  placeholder="Enter your registered email address"
                  className="w-full h-[52px] pl-12 pr-4 bg-white rounded-xl text-base text-[#0B2415] placeholder:text-[#6f7a6e] border border-emerald-200 shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-[#15803D]"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-sm text-[#B3261E] flex items-center gap-1.5 pt-1"
                >
                  <span>{error}</span>
                </p>
              )}
            </div>

            {!sent && (
              <button
                type="submit"
                disabled={sending}
                className="w-full h-[52px] px-8 rounded-full bg-[#15803D] hover:bg-[#126b33] disabled:opacity-70 text-white text-base font-semibold shadow-[0_12px_24px_-4px_rgba(21,128,61,0.25)] flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>{sending ? "Sending link..." : "Send reset link"}</span>
              </button>
            )}
          </form>

          {sent && (
            <div className="p-5 rounded-2xl bg-[#d8f5dd] flex flex-col gap-1.5">
              <div className="flex items-center gap-2 text-[#00652c] font-semibold text-base">
                <svg
                  className="w-5 h-5 shrink-0"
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
                <span>Reset link dispatched</span>
              </div>
              <p className="text-sm text-[#3f493f]">
                If an account exists for{" "}
                <strong className="text-[#072011]">{email.trim()}</strong>,
                check your inbox for instructions to restore your credentials.
              </p>
            </div>
          )}

          <div className="flex items-center justify-center pt-1">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 text-base font-semibold text-[#15803D] hover:underline rounded-lg px-2 py-1"
            >
              <span>← Back to Login</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
