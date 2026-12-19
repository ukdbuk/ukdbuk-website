"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { festivals2027 } from "@/data/festivals/2027";

function getUKDate() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const year = parts.find((part) => part.type === "year")?.value;
  const month = parts.find((part) => part.type === "month")?.value;
  const day = parts.find((part) => part.type === "day")?.value;

  return `${year}-${month}-${day}`;
}

export default function UpcomingFestivals() {
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(getUKDate());

    const timer = setInterval(() => {
      setToday(getUKDate());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  const upcoming = today
    ? festivals2027
        .filter((festival) => festival.date >= today)
        .sort((a, b) => a.date.localeCompare(b.date))
        .slice(0, 3)
    : [];

  return (
    <section id="festivals" className="bg-[#f7faf6]">
      <div className="mx-auto max-w-7xl px-6 py-20">

        {/* Section heading */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-orange-600">
              Faith, Culture &amp; Tradition
            </p>

            <h2 className="mt-3 text-4xl font-bold tracking-tight text-[#063f35]">
              Upcoming Hindu &amp; Uttarakhandi Festivals
            </h2>

            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
              Stay connected with our spiritual heritage,
              cultural traditions and upcoming festivals.
            </p>
          </div>

          <Link
            href="/festivals"
            className="font-semibold text-[#063f35] transition hover:text-orange-600"
          >
            View full festival calendar →
          </Link>
        </div>

        {/* Upcoming festival tiles */}
        {!today ? (
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-64 animate-pulse rounded-3xl bg-slate-200"
              />
            ))}
          </div>
        ) : upcoming.length > 0 ? (
          <div className="mt-10 grid gap-6 md:grid-cols-3">

            {upcoming.map((festival, index) => {
              const isUttarakhandi =
                "category" in festival &&
                festival.category === "uttarakhand";

              return (
                <article
                  key={`${festival.date}-${festival.name}-${index}`}
                  className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >

                  {/* Coloured festival header */}
                  <div
                    className={`flex flex-1 flex-col px-7 py-8 text-white ${
                      isUttarakhandi
                        ? "bg-orange-700"
                        : "bg-[#063f35]"
                    }`}
                  >
                    <p className="text-sm font-semibold uppercase tracking-widest text-orange-200">
                      {isUttarakhandi
                        ? "Uttarakhandi Festival"
                        : "Hindu Festival"}
                    </p>

                    <h3 className="mt-3 text-2xl font-bold leading-snug">
                      {festival.name}
                    </h3>

                    <p
                      lang="hi"
                      className="mt-3 text-xl font-semibold leading-8 text-amber-100"
                    >
                      {festival.nameHindi}
                    </p>
                  </div>

                  {/* Festival date */}
                  <div className="bg-white p-7">
                    <p className="font-semibold text-slate-800">
                      📅{" "}
                      {new Date(
                        `${festival.date}T00:00:00Z`
                      ).toLocaleDateString("en-GB", {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                        timeZone: "UTC",
                      })}
                    </p>
                  </div>

                </article>
              );
            })}

          </div>
        ) : (
          <p className="mt-10 text-slate-600">
            No further festivals are listed in the 2027 calendar.
          </p>
        )}

        {/* Festival observance guidance */}
        <p className="mt-8 text-sm leading-6 text-slate-500">
          Festival dates and observance timings may vary according
          to location and local traditions. Please consult your
          local Panchang for specific timings.
        </p>

      </div>
    </section>
  );
}