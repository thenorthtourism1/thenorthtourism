// Story: WS-01 | Owner: Nazish | WeatherHubSection component

const weatherHubs = [
  {
    city: "Gilgit",
    elevation: "Elevation: 1,500 m",
    temp: "18°C",
    condition: "Partly Cloudy",
    humidity: "42%",
    wind: "9 km/h NW",
    forecast: [
      {
        day: "Tomorrow",
        temp: "19°C",
        label: "Sunny",
        color: "text-emerald-700",
      },
      { day: "Day 2", temp: "17°C", label: "Cloud", color: "text-slate-600" },
      {
        day: "Day 3",
        temp: "16°C",
        label: "Light Rain",
        color: "text-blue-700",
      },
    ],
  },
  {
    city: "Hunza (Karimabad)",
    elevation: "Elevation: 2,438 m",
    temp: "12°C",
    condition: "Crisp & Clear",
    humidity: "31%",
    wind: "14 km/h N",
    forecast: [
      {
        day: "Tomorrow",
        temp: "13°C",
        label: "Clear",
        color: "text-emerald-700",
      },
      { day: "Day 2", temp: "11°C", label: "Wind", color: "text-amber-700" },
      {
        day: "Day 3",
        temp: "10°C",
        label: "Overcast",
        color: "text-slate-600",
      },
    ],
  },
  {
    city: "Skardu",
    elevation: "Elevation: 2,228 m",
    temp: "14°C",
    condition: "Sunny Valley",
    humidity: "35%",
    wind: "6 km/h NE",
    forecast: [
      {
        day: "Tomorrow",
        temp: "15°C",
        label: "Sunny",
        color: "text-emerald-700",
      },
      { day: "Day 2", temp: "14°C", label: "Sun", color: "text-emerald-700" },
      { day: "Day 3", temp: "12°C", label: "Cloud", color: "text-slate-600" },
    ],
  },
];

export default function WeatherHubSection() {
  return (
    <section
      className="py-20 px-6 max-w-7xl mx-auto"
      data-purpose="weather-forecast"
      id="weather"
    >
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-ink tracking-tight mb-3">
          Regional Weather Hub
        </h2>
        <p className="text-brand-secondary text-base">
          Weather and forecast for your route.
        </p>
      </div>

      {/* 3 Major Hubs Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {weatherHubs.map((hub) => (
          <div
            key={hub.city}
            className="glass-light rounded-[20px] p-6 border border-emerald-800/10 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-4">
                <div>
                  <span className="text-base font-bold text-brand-secondary">
                    {hub.elevation}
                  </span>
                  <h3 className="text-2xl font-bold text-brand-ink mt-0.5">
                    {hub.city}
                  </h3>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-3xl font-extrabold text-brand-ink">
                    {hub.temp}
                  </span>
                  <span className="block text-base text-brand-secondary">
                    {hub.condition}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-base text-slate-600 bg-white/70 rounded-xl p-3 mb-6 border border-slate-200/60">
                <div>
                  <strong className="text-brand-ink">Humidity:</strong>{" "}
                  {hub.humidity}
                </div>
                <div>
                  <strong className="text-brand-ink">Wind:</strong> {hub.wind}
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200/80 pt-4">
              <div className="text-base font-bold text-brand-secondary uppercase tracking-wider mb-2">
                3-Day Forecast
              </div>
              <div className="grid grid-cols-3 gap-2 text-center text-base">
                {hub.forecast.map((item) => (
                  <div
                    key={item.day}
                    className="bg-white/80 p-2.5 rounded-lg border border-slate-100"
                  >
                    <span className="text-slate-500 block text-base">
                      {item.day}
                    </span>
                    <span className="font-bold text-brand-ink block mt-1 text-base">
                      {item.temp}
                    </span>
                    <span className={`text-base ${item.color}`}>
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
