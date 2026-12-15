// Story: AM-03 | Owner: Nazish | ConsentCheckbox component
"use client";

export default function ConsentCheckbox({
  checked,
  onChange,
  sosLocation,
  onSosLocationChange,
  error,
}) {
  return (
    <div className="flex flex-col gap-3 pt-1">
      {/* Required Privacy Notice Consent */}
      <div>
        <label className="flex items-start gap-3 cursor-pointer select-none group">
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            className="mt-1 h-5 w-5 rounded-md border-slate-300 text-brand-primary accent-[#15803D] focus:ring-2 focus:ring-brand-primary cursor-pointer"
          />
          <span className="text-sm sm:text-base text-[#0B2415] leading-snug">
            I agree to the{" "}
            <a
              href="/privacy-policy"
              target="_blank"
              rel="noreferrer"
              className="text-[#15803D] font-semibold underline hover:text-[#00652c] transition-colors"
            >
              Privacy Notice
            </a>{" "}
            <span className="text-red-600 font-semibold">*</span>
          </span>
        </label>
        {error && (
          <p className="mt-1 text-xs font-medium text-red-600">{error}</p>
        )}
      </div>

      {/* Optional SOS Location Permission Toggle */}
      <div className="p-3.5 rounded-xl bg-[#ddfbe2]/60 border border-[#ccead2] flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <svg
            className="w-5 h-5 text-[#15803D] shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          <span className="text-sm text-[#0B2415] leading-snug">
            Use my location when I send an SOS{" "}
            <span className="text-[#3C5446]">(optional)</span>
          </span>
        </div>

        <label className="relative inline-flex items-center cursor-pointer shrink-0">
          <input
            type="checkbox"
            checked={sosLocation}
            onChange={(e) => onSosLocationChange(e.target.checked)}
            className="sr-only peer"
          />
          <div className="w-11 h-6 bg-[#c4e1c9] rounded-full peer peer-focus:ring-2 peer-focus:ring-[#15803D] peer-checked:bg-[#15803D] after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5 shadow-inner" />
        </label>
      </div>
    </div>
  );
}
