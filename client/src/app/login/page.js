// Story: AM-02 | Owner: Nazish | Login page
import LoginForm from "@/components/auth/LoginForm";

export const metadata = {
  title: "Login — North Tourism",
  description:
    "Sign in to North Tourism to access verified highland services, live road updates, and safe trip planning.",
};

export default function LoginPage() {
  return (
    <main className="w-full min-h-screen pt-24 lg:pt-20 bg-[#F4FBF6] flex flex-col lg:flex-row">
      {/* Left Half: Alpine Scenery with Overlay */}
      <section className="relative w-full lg:w-1/2 min-h-[360px] lg:min-h-[calc(100vh-5rem)] flex flex-col justify-end p-8 sm:p-12 lg:p-16 overflow-hidden bg-[#0B2415]">
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/hero/karakoram-hero.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B2415]/95 via-[#0B2415]/50 to-[#0B2415]/25" />

        <div className="relative z-10 flex flex-col gap-4 max-w-xl text-white">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/15 w-fit">
            <svg
              className="w-5 h-5 text-[#3DDC6A] shrink-0"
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
            <span className="text-sm font-semibold tracking-wide">
              Gilgit-Baltistan Portal
            </span>
          </div>

          <h1 className="text-3xl sm:text-[36px] sm:leading-[44px] font-bold tracking-tight">
            Welcome to The North
          </h1>
          <p className="text-base sm:text-[18px] leading-[28px] text-[#d3ffd5]">
            Check the road. Plan the trip. Travel safe.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-3 text-white/95 text-sm sm:text-base font-semibold">
            <div className="flex items-center gap-2">
              <svg
                className="w-5 h-5 text-[#3DDC6A]"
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
              <span>Verified Stays</span>
            </div>
            <span className="opacity-40">•</span>
            <div className="flex items-center gap-2">
              <svg
                className="w-5 h-5 text-[#3DDC6A]"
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
              <span>Live Road Updates</span>
            </div>
          </div>
        </div>
      </section>

      {/* Right Half: Auth Card */}
      <section className="w-full lg:w-1/2 flex items-center justify-center p-5 sm:p-8 lg:p-12 relative overflow-hidden bg-[#F4FBF6]">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#95f8a7]/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#63fc86]/20 rounded-full blur-3xl pointer-events-none" />
        <LoginForm />
      </section>
    </main>
  );
}
