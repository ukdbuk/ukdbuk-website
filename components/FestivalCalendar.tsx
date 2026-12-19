"use client";

import { useState, useEffect } from "react";
import { festivals2027 } from "@/data/festivals/2027";

const YEAR = 2027;

type FestivalFilter = "all" | "uttarakhand";

const months = [
  "January", "February", "March",
  "April", "May", "June",
  "July", "August", "September",
  "October", "November", "December",
];

const hindiMonths = [
  "जनवरी", "फरवरी", "मार्च",
  "अप्रैल", "मई", "जून",
  "जुलाई", "अगस्त", "सितंबर",
  "अक्टूबर", "नवंबर", "दिसंबर",
];

const weekdays = [
  "Mon", "Tue", "Wed", "Thu",
  "Fri", "Sat", "Sun",
];

function formatDate(
  date: string,
  options: Intl.DateTimeFormatOptions
) {
  return new Intl.DateTimeFormat("en-GB", {
    ...options,
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

export default function FestivalCalendar() {
  const [month, setMonth] = useState(0);
  const [search, setSearch] = useState("");

  const [selectedDate, setSelectedDate] =
    useState<string | null>(null);

  const [filter, setFilter] =
    useState<FestivalFilter>("all");

  // Open the current month when viewing the calendar in 2027.
  useEffect(() => {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/London",
      year: "numeric",
      month: "numeric",
    }).formatToParts(new Date());

    const currentYear = Number(
      parts.find((part) => part.type === "year")?.value
    );

    const currentMonth = Number(
      parts.find((part) => part.type === "month")?.value
    );

    if (currentYear === YEAR) {
      setMonth(currentMonth - 1);
    }
  }, []);

  // Apply the selected festival category.
  const filteredFestivals = festivals2027.filter(
    (festival) =>
      filter === "all" ||
      festival.category === "uttarakhand"
  );

  const regionalFestivalCount = festivals2027.filter(
    (festival) => festival.category === "uttarakhand"
  ).length;

  const monthPrefix =
    `${YEAR}-${String(month + 1).padStart(2, "0")}`;

  const monthlyFestivals = filteredFestivals.filter(
    (festival) => festival.date.startsWith(monthPrefix)
  );

  const query = search.trim().toLowerCase();

  // Search across the year within the selected category.
  const visibleFestivals = query
    ? filteredFestivals.filter((festival) =>
        `${festival.name} ${festival.nameHindi}`
          .toLowerCase()
          .includes(query)
      )
    : monthlyFestivals.filter(
        (festival) =>
          !selectedDate || festival.date === selectedDate
      );

  const firstDay =
    (new Date(Date.UTC(YEAR, month, 1)).getUTCDay() + 6) % 7;

  const daysInMonth =
    new Date(Date.UTC(YEAR, month + 1, 0)).getUTCDate();

  const totalCells =
    Math.ceil((firstDay + daysInMonth) / 7) * 7;

  function changeMonth(newMonth: number) {
    if (newMonth < 0 || newMonth > 11) return;

    setMonth(newMonth);
    setSelectedDate(null);
    setSearch("");
  }

  function changeFilter(newFilter: FestivalFilter) {
    setFilter(newFilter);
    setSelectedDate(null);
  }

  return (
    <div className="space-y-8">

      {/* Festival category filters */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

        <div className="mb-5 text-center">
          <h2 className="text-xl font-bold text-[#063f35] sm:text-2xl">
            Explore Our Festivals
          </h2>

          <p
            lang="hi"
            className="mt-2 font-semibold text-amber-800"
          >
            हमारी संस्कृति, हमारी परंपराएँ
          </p>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600">
            Celebrate our Hindu traditions and discover
            the distinctive folk festivals of Uttarakhand,
            reflecting the rich cultural heritage of Devbhoomi.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">

          <button
            type="button"
            aria-pressed={filter === "all"}
            onClick={() => changeFilter("all")}
            className={`rounded-xl border px-4 py-4 text-center transition ${
              filter === "all"
                ? "border-[#063f35] bg-[#063f35] text-white shadow-sm"
                : "border-emerald-200 bg-emerald-50 text-[#063f35] hover:bg-emerald-100"
            }`}
          >
            <span className="block font-bold">
              All Festivals
            </span>

            <span
              lang="hi"
              className={`mt-1 block text-sm ${
                filter === "all"
                  ? "text-emerald-100"
                  : "text-emerald-800"
              }`}
            >
              सभी पर्व एवं त्योहार
            </span>

            <span className="mt-2 block text-xs">
              {festivals2027.length} observances
            </span>
          </button>

          <button
            type="button"
            aria-pressed={filter === "uttarakhand"}
            onClick={() => changeFilter("uttarakhand")}
            className={`rounded-xl border px-4 py-4 text-center transition ${
              filter === "uttarakhand"
                ? "border-amber-700 bg-amber-700 text-white shadow-sm"
                : "border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100"
            }`}
          >
            <span className="block font-bold">
              Uttarakhand Festivals
            </span>

            <span
              lang="hi"
              className={`mt-1 block text-sm ${
                filter === "uttarakhand"
                  ? "text-amber-100"
                  : "text-amber-800"
              }`}
            >
              उत्तराखंड के लोक पर्व
            </span>

            <span className="mt-2 block text-xs">
              {regionalFestivalCount} regional festivals
            </span>
          </button>

        </div>

        {filter === "uttarakhand" && (
          <p className="mt-4 text-center text-sm leading-6 text-amber-900">
            Explore the traditional festivals of Kumaon
            and Garhwal throughout the year using the
            month selector or festival search.
          </p>
        )}

      </div>

      {/* Search across the entire year */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

        <label
          htmlFor="festival-search"
          className="mb-2 block font-semibold text-[#063f35]"
        >
          Find a festival or observance
        </label>

        <div className="flex flex-wrap gap-3">

          <input
            id="festival-search"
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setSelectedDate(null);
            }}
            placeholder="Search in English or Hindi..."
            className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:ring-2 focus:ring-emerald-600"
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="rounded-xl border border-slate-300 px-4 py-3 font-medium text-[#063f35] hover:bg-emerald-50"
            >
              Clear
            </button>
          )}

        </div>

        <p className="mt-2 text-sm text-slate-500">
          {filter === "uttarakhand"
            ? "Search Uttarakhand festivals throughout 2027."
            : "Search all festivals and observances in 2027."}
        </p>

      </div>

      {/* Month navigation */}
      {!query && (
        <>
          <div className="rounded-2xl bg-[#063f35] p-4 text-white sm:p-6">

            <div className="flex items-center justify-between gap-3">

              <button
                type="button"
                aria-label="Previous month"
                disabled={month === 0}
                onClick={() => changeMonth(month - 1)}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-emerald-500 text-2xl hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-30"
              >
                ‹
              </button>

              <div className="text-center">

                <h2 className="text-xl font-bold sm:text-3xl">
                  {months[month]} {YEAR}
                </h2>

                <p lang="hi" className="mt-1 text-amber-300">
                  {hindiMonths[month]}
                </p>

              </div>

              <button
                type="button"
                aria-label="Next month"
                disabled={month === 11}
                onClick={() => changeMonth(month + 1)}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-emerald-500 text-2xl hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-30"
              >
                ›
              </button>

            </div>

            <div className="mt-5 flex justify-center">

              <select
                aria-label="Select month"
                value={month}
                onChange={(event) =>
                  changeMonth(Number(event.target.value))
                }
                className="rounded-lg border border-emerald-600 bg-[#063f35] px-4 py-2 text-sm text-white"
              >
                {months.map((name, index) => (
                  <option key={name} value={index}>
                    {name} {YEAR}
                  </option>
                ))}
              </select>

            </div>

          </div>

          {/* Desktop calendar grid */}
          <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:block">

            <div className="grid grid-cols-7 bg-emerald-50">

              {weekdays.map((day) => (
                <div
                  key={day}
                  className="p-3 text-center text-sm font-bold text-[#063f35]"
                >
                  {day}
                </div>
              ))}

            </div>

            <div className="grid grid-cols-7">

              {Array.from(
                { length: totalCells },
                (_, index) => {
                  const day = index - firstDay + 1;

                  if (day < 1 || day > daysInMonth) {
                    return (
                      <div
                        key={`empty-${index}`}
                        className="min-h-24 border-b border-r border-slate-100 bg-slate-50"
                      />
                    );
                  }

                  const date =
                    `${monthPrefix}-${String(day).padStart(2, "0")}`;

                  const dayFestivals = monthlyFestivals.filter(
                    (festival) => festival.date === date
                  );

                  const hasFestival =
                    dayFestivals.length > 0;

                  const hasRegionalFestival =
                    dayFestivals.some(
                      (festival) =>
                        festival.category === "uttarakhand"
                    );

                  const isSelected = selectedDate === date;

                  return (
                    <button
                      key={date}
                      type="button"
                      aria-pressed={isSelected}
                      aria-label={`${day} ${months[month]}, ${dayFestivals.length} observances${
                        hasRegionalFestival
                          ? ", includes Uttarakhand festival"
                          : ""
                      }`}
                      onClick={() =>
                        setSelectedDate(
                          isSelected ? null : date
                        )
                      }
                      className={`min-h-24 border-b border-r border-slate-200 p-2 text-left align-top transition lg:min-h-32 lg:p-3 ${
                        isSelected
                          ? "bg-emerald-100 ring-2 ring-inset ring-emerald-700"
                          : hasRegionalFestival
                            ? "bg-amber-100 hover:bg-amber-200"
                            : hasFestival
                              ? "bg-amber-50 hover:bg-amber-100"
                              : "bg-white hover:bg-slate-50"
                      }`}
                    >

                      <span
                        className={`text-sm font-bold ${
                          hasRegionalFestival
                            ? "text-amber-900"
                            : hasFestival
                              ? "text-amber-800"
                              : "text-slate-700"
                        }`}
                      >
                        {day}
                      </span>

                      <div className="mt-2 space-y-1">

                        {dayFestivals.map((festival, i) => (
                          <p
                            key={`${date}-${i}`}
                            className={`break-words text-xs leading-5 ${
                              festival.category === "uttarakhand"
                                ? "rounded-md border-l-2 border-amber-600 bg-amber-200/70 px-1.5 py-1 font-bold text-amber-950"
                                : "font-medium text-[#063f35]"
                            }`}
                          >
                            {festival.name}
                          </p>
                        ))}

                      </div>

                    </button>
                  );
                }
              )}

            </div>

            {/* Calendar colour legend */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 p-4 text-sm text-slate-600">

              <div className="flex items-center gap-2">
                <span className="h-4 w-4 rounded border border-amber-300 bg-amber-50" />
                Festival or religious observance
              </div>

              <div className="flex items-center gap-2">
                <span className="h-4 w-4 rounded border-2 border-amber-600 bg-amber-200" />
                Uttarakhand regional festival
              </div>

            </div>

          </div>

        </>
      )}

      {/* Festival listings — desktop and mobile */}
      <section>

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

          <h2
            aria-live="polite"
            className="text-2xl font-bold text-[#063f35]"
          >
            {query
              ? "Search results"
              : selectedDate
                ? formatDate(selectedDate, {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })
                : filter === "uttarakhand"
                  ? `Uttarakhand Festivals in ${months[month]}`
                  : `Festivals in ${months[month]}`}
          </h2>

          <span
            className={`rounded-full px-4 py-2 text-sm font-medium ${
              filter === "uttarakhand"
                ? "bg-amber-100 text-amber-900"
                : "bg-emerald-100 text-emerald-800"
            }`}
          >
            {visibleFestivals.length}{" "}
            {visibleFestivals.length === 1
              ? "observance"
              : "observances"}
          </span>

        </div>

        {selectedDate && !query && (
          <button
            type="button"
            onClick={() => setSelectedDate(null)}
            className="mb-5 font-semibold text-emerald-700 underline underline-offset-4"
          >
            Show all matching festivals this month
          </button>
        )}

        {visibleFestivals.length === 0 ? (

          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-600">

            <p>
              {filter === "uttarakhand" &&
              !query &&
              !selectedDate
                ? "No Uttarakhand regional festivals are listed for this month."
                : "No matching festivals or observances found."}
            </p>

            {filter === "uttarakhand" && (
              <button
                type="button"
                onClick={() => changeFilter("all")}
                className="mt-4 font-semibold text-emerald-700 underline underline-offset-4"
              >
                View all festivals
              </button>
            )}

          </div>

        ) : (

          <div className="grid gap-4 lg:grid-cols-2">

            {visibleFestivals.map((festival, index) => {
              const isRegional =
                festival.category === "uttarakhand";

              return (
                <article
                  key={`${festival.date}-${index}`}
                  className={`flex items-center gap-4 rounded-2xl border p-4 shadow-sm transition sm:p-5 ${
                    isRegional
                      ? "border-amber-300 border-l-4 border-l-amber-600 bg-gradient-to-br from-amber-50 to-white hover:border-amber-500"
                      : "border-slate-200 bg-white hover:border-emerald-300"
                  }`}
                >

                  {/* Festival date */}
                  <div
                    className={`w-20 shrink-0 overflow-hidden rounded-xl text-center ${
                      isRegional
                        ? "bg-amber-100"
                        : "bg-[#edf4ef]"
                    }`}
                  >

                    <div
                      className={`px-2 py-1.5 text-xs font-semibold uppercase text-white ${
                        isRegional
                          ? "bg-amber-700"
                          : "bg-[#063f35]"
                      }`}
                    >
                      {formatDate(festival.date, {
                        month: "short",
                      })}
                    </div>

                    <div className="py-2">

                      <p
                        className={`text-3xl font-bold ${
                          isRegional
                            ? "text-amber-900"
                            : "text-[#063f35]"
                        }`}
                      >
                        {festival.date.slice(8, 10)}
                      </p>

                      <p className="mt-1 text-xs text-slate-600">
                        {formatDate(festival.date, {
                          weekday: "short",
                        })}
                      </p>

                    </div>

                  </div>

                  {/* Festival information */}
                  <div className="min-w-0 flex-1">

                    <h3
                      className={`text-base font-bold leading-6 sm:text-lg ${
                        isRegional
                          ? "text-amber-950"
                          : "text-[#063f35]"
                      }`}
                    >
                      {festival.name}
                    </h3>

                    <p
                      lang="hi"
                      className={`mt-2 text-base leading-7 ${
                        isRegional
                          ? "font-semibold text-amber-900"
                          : "text-amber-800"
                      }`}
                    >
                      {festival.nameHindi}
                    </p>

                    {isRegional && (
                      <div className="mt-3 inline-flex max-w-full flex-wrap items-center gap-1 rounded-lg border border-amber-300 bg-amber-100 px-2.5 py-1.5 text-xs font-semibold text-amber-900">

                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        >
                          <path d="m2 19 7-12 5 8 3-5 5 9H2Z" />
                          <path d="m6 12 3 2 2-3" />
                        </svg>

                        <span>Uttarakhand Festival</span>

                        <span aria-hidden="true">|</span>

                        <span lang="hi">
                          उत्तराखंड का लोक पर्व
                        </span>

                      </div>
                    )}

                    <p className="mt-2 text-xs text-slate-500">
                      {formatDate(festival.date, {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>

                  </div>

                </article>
              );
            })}

          </div>

        )}

      </section>

    </div>
  );
}