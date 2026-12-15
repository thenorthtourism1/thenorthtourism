// Story: AM-01 | Owner: Nazish | Sign-up page with consent
import SignupForm from "@/components/auth/SignupForm";

export const metadata = {
  title: "Sign Up — North Tourism",
  description:
    "Create your North Tourism tourist account to check road status, plan trips, and travel safe.",
};

export default function SignupPage() {
  return (
    <main className="w-full min-h-screen pt-24 lg:pt-20 bg-[#F4FBF6] flex flex-col lg:flex-row">
      {/* Left Half: Alpine Scenic Visual & Atmospheric Typography */}
      <section className="relative w-full lg:w-1/2 min-h-[380px] lg:min-h-[calc(100vh-5rem)] flex flex-col justify-end p-8 sm:p-12 lg:p-16 overflow-hidden bg-[#0B2415]">
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/hero/karakoram-hero.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B2415]/95 via-[#0B2415]/55 to-[#0B2415]/25" />

        <div className="relative z-10 flex flex-col gap-5 max-w-xl">
          <div className="inline-flex items-center gap-2 self-start px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15">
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
            <span className="text-white text-sm font-semibold tracking-wide">
              Verified Mountain Network
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            <h1 className="text-3xl sm:text-[36px] sm:leading-[44px] font-bold text-white tracking-tight">
              Welcome to The North
            </h1>
            <p className="text-base sm:text-[18px] leading-[28px] text-[#d3ffd5] font-medium">
              Check the road. Plan the trip. Travel safe.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1 text-white/95 text-sm sm:text-base font-semibold">
            <div className="flex items-center gap-2">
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
                  d="M4 19l8-14 8 14H4z"
                />
              </svg>
              <span>Live Pass Status</span>
            </div>

            <div className="flex items-center gap-2">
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
                  d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                />
              </svg>
              <span>Curated Routes</span>
            </div>

            <div className="flex items-center gap-2">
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
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
              <span>Highland SOS Network</span>
            </div>
          </div>
        </div>
      </section>

      {/* Right Half: Form Container */}
      <section className="w-full lg:w-1/2 flex items-center justify-center p-5 sm:p-8 md:p-10 lg:p-12">
        <SignupForm />
      </section>
    </main>
  );
}
