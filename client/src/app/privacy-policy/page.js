// Story: AM-03 | Owner: Nazish | Privacy Notice page for sign-up consent
import Link from "next/link";

export const metadata = {
  title: "Privacy Notice — North Tourism",
  description:
    "Learn what personal data North Tourism collects at sign-up, how we protect it, and how your consent is recorded.",
};

const DATA_ITEMS = [
  {
    title: "Account & Contact Information",
    detail:
      "Your full name, email address, phone number, role (Tourist, Volunteer, or Hotel Partner), and encrypted password hash used to authenticate and manage your account.",
  },
  {
    title: "Safety & Emergency SOS Data (Optional)",
    detail:
      "If you enable optional SOS location sharing, your GPS coordinates and phone number are shared strictly with verified regional emergency responders during an active SOS alert.",
  },
  {
    title: "Consent & Audit Timestamp",
    detail:
      "When you check the Privacy Notice consent box at sign-up, we store your explicit consent status and exact UTC timestamp (consentAt) for compliance and security.",
  },
  {
    title: "Trip & Language Preferences",
    detail:
      "Your selected interface language (English or Urdu) and saved itineraries or road-status alerts to personalize your highland travel experience.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="w-full min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8 bg-[#F4FBF6] text-[#0B2415]">
      <div className="max-w-3xl mx-auto flex flex-col gap-8">
        <div className="rounded-[24px] bg-[#0B2415] text-white p-6 sm:p-10 shadow-xl flex flex-col gap-3">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-[#d3ffd5] w-fit">
            AM-03 · Data Transparency & Consent
          </span>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight">
            North Tourism Privacy Notice
          </h1>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            Effective December 2026 · Applies to all Tourist, Volunteer, and
            Hotel Partner accounts across Gilgit-Baltistan.
          </p>
        </div>

        <section className="rounded-[20px] bg-white border border-emerald-100 p-6 sm:p-8 shadow-sm flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-bold text-[#0B2415]">
              1. What Data We Collect at Sign-Up
            </h2>
            <p className="text-sm sm:text-base text-[#3C5446] leading-relaxed">
              We collect only the minimum information required to verify your
              identity, deliver live mountain road advisories, and connect you
              with regional support when needed.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {DATA_ITEMS.map((item) => (
              <div
                key={item.title}
                className="rounded-xl bg-[#F4FBF6] border border-[#ccead2] p-4 flex flex-col gap-1.5"
              >
                <h3 className="text-base font-bold text-[#0B2415]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#3C5446] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-2 pt-2 border-t border-emerald-100">
            <h2 className="text-xl font-bold text-[#0B2415]">
              2. How We Use & Protect Your Information
            </h2>
            <ul className="list-disc pl-5 text-sm sm:text-base text-[#3C5446] space-y-2 leading-relaxed">
              <li>
                Passwords are salted and hashed with <strong>bcrypt</strong>;
                plain-text passwords are never stored.
              </li>
              <li>
                We never sell or rent your personal contact details to
                third-party advertisers.
              </li>
              <li>
                You may request access to, correction of, or deletion of your
                account data at any time through platform support.
              </li>
            </ul>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 px-5 h-11 rounded-full bg-[#15803D] hover:bg-[#00652c] text-white text-sm font-semibold transition-colors"
            >
              <span>← Back to Sign Up</span>
            </Link>
            <span className="text-xs text-[#3C5446]">
              Consent status and timestamp are recorded upon account creation.
            </span>
          </div>
        </section>
      </div>
    </main>
  );
}
