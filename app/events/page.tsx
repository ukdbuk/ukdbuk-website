import Header from "@/components/Header";
import { events } from "@/data/events";

export default function EventsPage() {
  return (
    <main className="min-h-screen bg-[#f7faf6] text-slate-900">
      <Header />

      {/* Events page introduction */}
      <section className="bg-[#063f35] text-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-orange-300">
            UKDBUK Community
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
            Events
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-emerald-50">
            Explore our upcoming cultural, devotional,
            social and family celebrations for 2027.
            Confirmed and proposed events are listed below,
            with venues, timings and further details to be
            announced.
          </p>
        </div>
      </section>

      {/* Upcoming event tiles */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {events.map((event) => (
              <article
                key={event.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-[#f8faf7] shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >

                {/* Green header for confirmed events.
                    Orange header for proposed events. */}
                <div
                  className={`px-7 py-8 text-white ${
                    event.confirmed
                      ? "bg-[#063f35]"
                      : "bg-orange-700"
                  }`}
                >
                  <p className="text-sm font-semibold uppercase tracking-widest text-orange-200">
                    {event.category}
                  </p>

                  <h2 className="mt-3 text-2xl font-bold leading-snug">
                    {event.title}
                  </h2>

                  {/* Hindi event title */}
                  {event.titleHindi && (
                    <p
                      lang="hi"
                      className="mt-2 text-lg font-semibold leading-7 text-orange-100"
                    >
                      {event.titleHindi}
                    </p>
                  )}
                </div>

                {/* Event information */}
                <div className="flex-1 p-7">

                  {/* Confirmed or proposed event date */}
                  <div
                    className={`rounded-xl border p-3 ${
                      event.confirmed
                        ? "border-emerald-200 bg-emerald-50"
                        : "border-amber-200 bg-amber-50"
                    }`}
                  >
                    <p
                      className={`text-xs font-bold uppercase tracking-wider ${
                        event.confirmed
                          ? "text-emerald-700"
                          : "text-amber-800"
                      }`}
                    >
                      {event.confirmed
                        ? "✓ Date Confirmed"
                        : "Proposed Event"}
                    </p>

                    <p
                      className={`mt-2 font-semibold ${
                        event.confirmed
                          ? "text-[#063f35]"
                          : "text-amber-800"
                      }`}
                    >
                      📅 {event.confirmed
                        ? event.date
                        : "Date to be announced"}
                    </p>
                  </div>

                  {/* Venue */}
                  <p className="mt-4 text-slate-600">
                    📍 {event.location}
                  </p>

                  {/* Time */}
                  <p className="mt-2 text-slate-600">
                    🕒 Time to be announced
                  </p>

                  {/* Event description */}
                  <p className="mt-5 leading-7 text-slate-600">
                    {event.description}
                  </p>

                </div>
              </article>
            ))}

          </div>

          {/* Community message */}
          <div className="mt-12 border-t border-slate-200 pt-10 text-center">

            <p
              lang="hi"
              className="text-xl font-semibold text-amber-800"
            >
              एकता, संस्कृति और सेवा — यही हमारी पहचान है।
            </p>

            <p className="mt-3 text-sm font-bold uppercase tracking-[0.2em] text-[#063f35]">
              Together We Will Go Further
            </p>

          </div>
        </div>
      </section>
    </main>
  );
}