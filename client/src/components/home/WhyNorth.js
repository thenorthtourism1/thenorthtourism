// Story: WS-01 | Owner: Nazish | WhyNorth (How Plan a Trip Works) component

const steps = [
  {
    number: "1",
    title: "Send trip request",
    description:
      "Specify your preferred dates, desired valleys, group size, and vehicle preferences via our quick form.",
    iconPath:
      "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z",
  },
  {
    number: "2",
    title: "Admin checks & quotes",
    description:
      "Our regional operations desk designs an optimized custom itinerary with fair, breakdown pricing.",
    iconPath:
      "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
  },
  {
    number: "3",
    title: "Confirm & pay 5%",
    description:
      "Secure your booking with a nominal 5% advance deposit to block rooms and reliable 4x4 drivers.",
    iconPath:
      "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z",
  },
  {
    number: "4",
    title: "Travel with your agent",
    description:
      "Embark with your assigned certified local escort backed by our active volunteer safety grid.",
    iconPath:
      "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z",
  },
];

export default function WhyNorth() {
  return (
    <section
      className="py-20 px-6 max-w-7xl mx-auto"
      data-purpose="trip-planner-steps"
      id="how-it-works"
    >
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-base font-bold text-brand-primary">
          Zero Hassle Experience
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-ink tracking-tight mt-1 mb-3">
          How Plan a Trip Works
        </h2>
        <p className="text-brand-secondary text-base">
          A transparent, local-first process to curate your high-altitude
          itinerary safely.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
        {steps.map((step) => (
          <div
            key={step.number}
            className="glass-light rounded-[20px] p-6 border border-emerald-900/10 flex flex-col justify-between relative group hover:border-brand-primary/40 transition-all"
          >
            <div className="flex items-center justify-between mb-6">
              <span className="w-10 h-10 rounded-xl bg-brand-primary text-white font-extrabold text-lg flex items-center justify-center shadow-md">
                {step.number}
              </span>
              <div className="w-10 h-10 rounded-full bg-emerald-50 text-brand-primary flex items-center justify-center">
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
                    d={step.iconPath}
                  />
                </svg>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold text-brand-ink mb-2">
                {step.title}
              </h3>
              <p className="text-base text-brand-secondary leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
