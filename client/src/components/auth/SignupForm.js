// Story: AM-01 | Owner: Nazish | SignupForm component (Tourist registration)
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { API_URL } from "@/lib/api";
import ConsentCheckbox from "./ConsentCheckbox";

export default function SignupForm() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [language, setLanguage] = useState("en");
  const [consent, setConsent] = useState(false);
  const [sosLocation, setSosLocation] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const nextErrors = {};

    if (!name.trim()) {
      nextErrors.name = "Full name is required.";
    } else if (name.trim().length < 2) {
      nextErrors.name = "Full name must be at least 2 characters.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!emailRegex.test(email.trim())) {
      nextErrors.email = "Enter a valid email address (e.g. name@example.com).";
    }

    const cleanPhone = phone.replace(/[\s()-]/g, "");
    const phoneRegex = /^\+?[0-9]{10,15}$/;
    if (!phone.trim()) {
      nextErrors.phone = "Phone number is required.";
    } else if (!phoneRegex.test(cleanPhone)) {
      nextErrors.phone = "Enter a valid phone number (e.g. +92 300 1234567).";
    }

    if (!password) {
      nextErrors.password = "Password is required.";
    } else if (password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters.";
    }

    if (!confirmPassword) {
      nextErrors.confirmPassword = "Please confirm your password.";
    } else if (confirmPassword !== password) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }

    if (!consent) {
      nextErrors.consent = "You must agree to the Privacy Notice to sign up.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError("");
    setSuccessMsg("");

    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const res = await fetch(`${API_URL}/api/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
          password,
          role: "tourist",
          consent: true,
          consentAt: new Date().toISOString(),
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setApiError(
          data.message || "Could not create your account. Please try again.",
        );
        setIsSubmitting(false);
        return;
      }

      if (typeof window !== "undefined" && data.token) {
        localStorage.setItem("north_token", data.token);
        if (data.user) {
          localStorage.setItem("north_user", JSON.stringify(data.user));
        }
        localStorage.setItem("north_lang", language);
        localStorage.setItem("north_sos_location", String(sosLocation));
      }

      setSuccessMsg("Account created! Redirecting...");
      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 900);
    } catch {
      setApiError(
        "Unable to reach the server. Make sure the backend server is running on port 5000.",
      );
      setIsSubmitting(false);
    }
  };

  const clearFieldError = (field) => {
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  return (
    <div className="w-full max-w-[520px] rounded-[20px] bg-white/95 backdrop-blur-md shadow-[0_10px_30px_rgba(21,128,61,0.08)] border border-emerald-900/10 p-6 sm:p-8 md:p-10">
      <div className="mb-7">
        <h2 className="text-2xl sm:text-[32px] leading-[38px] font-bold text-[#0B2415] tracking-tight">
          Create your account
        </h2>
      </div>

      {apiError && (
        <div
          role="alert"
          className="mb-5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm font-medium text-red-700"
        >
          {apiError}
        </div>
      )}

      {successMsg && (
        <div
          role="status"
          className="mb-5 rounded-xl bg-emerald-50 border border-emerald-300 px-4 py-3 text-sm font-semibold text-[#15803D]"
        >
          {successMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        {/* Field 1: Full Name */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="full_name"
            className="text-base font-semibold text-[#0B2415]"
          >
            Full name
          </label>
          <input
            id="full_name"
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clearFieldError("name");
            }}
            placeholder="e.g. Karim Baig"
            className={`w-full min-h-[48px] px-4 text-base text-[#0B2415] placeholder:text-[#3C5446]/60 rounded-xl bg-[#ddfbe2]/40 focus:bg-white focus:outline-none focus:ring-2 transition-all border ${
              errors.name
                ? "border-red-500 focus:ring-red-500"
                : "border-[#ccead2] focus:ring-[#15803D]"
            }`}
          />
          {errors.name && (
            <p className="text-xs font-medium text-red-600">{errors.name}</p>
          )}
        </div>

        {/* Field 2: Email */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="email"
            className="text-base font-semibold text-[#0B2415]"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearFieldError("email");
            }}
            placeholder="name@example.com"
            className={`w-full min-h-[48px] px-4 text-base text-[#0B2415] placeholder:text-[#3C5446]/60 rounded-xl bg-[#ddfbe2]/40 focus:bg-white focus:outline-none focus:ring-2 transition-all border ${
              errors.email
                ? "border-red-500 focus:ring-red-500"
                : "border-[#ccead2] focus:ring-[#15803D]"
            }`}
          />
          {errors.email && (
            <p className="text-xs font-medium text-red-600">{errors.email}</p>
          )}
        </div>

        {/* Field 3: Phone */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="phone"
            className="text-base font-semibold text-[#0B2415]"
          >
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              clearFieldError("phone");
            }}
            placeholder="+92 300 1234567"
            className={`w-full min-h-[48px] px-4 text-base text-[#0B2415] placeholder:text-[#3C5446]/60 rounded-xl bg-[#ddfbe2]/40 focus:bg-white focus:outline-none focus:ring-2 transition-all border ${
              errors.phone
                ? "border-red-500 focus:ring-red-500"
                : "border-[#ccead2] focus:ring-[#15803D]"
            }`}
          />
          {errors.phone && (
            <p className="text-xs font-medium text-red-600">{errors.phone}</p>
          )}
        </div>

        {/* Fields 4 & 5: Password & Confirm Password */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="password"
              className="text-base font-semibold text-[#0B2415]"
            >
              Password
            </label>
            <div className="relative flex items-center">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  clearFieldError("password");
                }}
                placeholder="••••••••"
                className={`w-full min-h-[48px] pl-4 pr-11 text-base text-[#0B2415] placeholder:text-[#3C5446]/60 rounded-xl bg-[#ddfbe2]/40 focus:bg-white focus:outline-none focus:ring-2 transition-all border ${
                  errors.password
                    ? "border-red-500 focus:ring-red-500"
                    : "border-[#ccead2] focus:ring-[#15803D]"
                }`}
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 text-[#3C5446] hover:text-[#0B2415] p-1 cursor-pointer"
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
            {errors.password && (
              <p className="text-xs font-medium text-red-600">
                {errors.password}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="confirm_password"
              className="text-base font-semibold text-[#0B2415]"
            >
              Confirm password
            </label>
            <div className="relative flex items-center">
              <input
                id="confirm_password"
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  clearFieldError("confirmPassword");
                }}
                placeholder="••••••••"
                className={`w-full min-h-[48px] pl-4 pr-11 text-base text-[#0B2415] placeholder:text-[#3C5446]/60 rounded-xl bg-[#ddfbe2]/40 focus:bg-white focus:outline-none focus:ring-2 transition-all border ${
                  errors.confirmPassword
                    ? "border-red-500 focus:ring-red-500"
                    : "border-[#ccead2] focus:ring-[#15803D]"
                }`}
              />
              <button
                type="button"
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                className="absolute right-3 text-[#3C5446] hover:text-[#0B2415] p-1 cursor-pointer"
              >
                {showConfirmPassword ? (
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
            {errors.confirmPassword && (
              <p className="text-xs font-medium text-red-600">
                {errors.confirmPassword}
              </p>
            )}
          </div>
        </div>

        {/* Field 6: Language Selection */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="language"
            className="text-base font-semibold text-[#0B2415]"
          >
            Language
          </label>
          <div className="relative flex items-center">
            <select
              id="language"
              name="language"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full min-h-[48px] px-4 pr-10 text-base text-[#0B2415] rounded-xl bg-[#ddfbe2]/40 border border-[#ccead2] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#15803D] appearance-none cursor-pointer"
            >
              <option value="en">English</option>
              <option value="ur">اردو (Urdu)</option>
            </select>
            <svg
              className="w-5 h-5 absolute right-3 pointer-events-none text-[#3C5446]"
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
          </div>
        </div>

        {/* Privacy Notice Consent & Optional SOS Location Toggle */}
        <ConsentCheckbox
          checked={consent}
          onChange={(val) => {
            setConsent(val);
            clearFieldError("consent");
          }}
          sosLocation={sosLocation}
          onSosLocationChange={setSosLocation}
          error={errors.consent}
        />

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={!consent || isSubmitting}
            className={`w-full min-h-[48px] px-6 rounded-full bg-[#15803D] text-white text-base font-semibold flex items-center justify-center gap-2 shadow-[0_4px_12px_rgba(21,128,61,0.2)] transition-all ${
              !consent || isSubmitting
                ? "opacity-50 cursor-not-allowed"
                : "hover:bg-[#00652c] cursor-pointer active:scale-[0.99]"
            }`}
          >
            <span>{isSubmitting ? "Creating account..." : "Sign up"}</span>
            {!isSubmitting && (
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
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Bottom Prompt */}
        <div className="text-center pt-2">
          <p className="text-base text-[#3C5446]">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-[#15803D] font-bold hover:underline transition-all"
            >
              Login
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}
