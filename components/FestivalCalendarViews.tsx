
"use client";

import { useState } from "react";
import FestivalCalendar from "@/components/FestivalCalendar";
import TraditionalCalendar from "@/components/TraditionalCalendar";

type CalendarView = "interactive" | "traditional";

export default function FestivalCalendarViews() {
  const [view, setView] =
    useState<CalendarView>("interactive");

  return (
    <div className="space-y-8">

      {/* Calendar view selector */}
      <div
        role="group"
        aria-label="Calendar display options"
        className="mx-auto grid max-w-2xl grid-cols-2 gap-2 rounded-2xl border border-emerald-100 bg-[#edf4ef] p-2"
      >

        {/* Interactive View */}
        <button
          type="button"
          aria-pressed={view === "interactive"}
          onClick={() => setView("interactive")}
          className={`flex flex-col items-center justify-center gap-2 rounded-xl px-3 py-4 transition sm:flex-row sm:gap-3 sm:px-6 ${
            view === "interactive"
              ? "bg-[#063f35] text-white shadow-md"
              : "text-[#063f35] hover:bg-white"
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6 shrink-0"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M16 3v4M8 3v4M3 10h18M8 15h2M14 15h2" />
          </svg>

          <span className="text-sm font-semibold sm:text-base">
            Interactive View
          </span>
        </button>

        {/* Traditional View */}
        <button
          type="button"
          aria-pressed={view === "traditional"}
          onClick={() => setView("traditional")}
          className={`flex flex-col items-center justify-center gap-2 rounded-xl px-3 py-4 transition sm:flex-row sm:gap-3 sm:px-6 ${
            view === "traditional"
              ? "bg-[#063f35] text-white shadow-md"
              : "text-[#063f35] hover:bg-white"
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6 shrink-0"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="m21 15-5-5L5 21" />
          </svg>

          <span className="text-sm font-semibold sm:text-base">
            Traditional View
          </span>
        </button>

      </div>

      {/* View description */}
      <p className="mx-auto max-w-2xl text-center leading-7 text-slate-600">
        {view === "interactive"
          ? "Explore Hindu festivals and religious observances throughout the year. Browse month by month or search in English and Hindi."
          : "View, enlarge and download our annual Hindu Festival Calendar in its original traditional artwork."}
      </p>

      {/* Calendar content */}
      <div hidden={view !== "interactive"}>
        <FestivalCalendar />
      </div>

      {view === "traditional" && (
        <TraditionalCalendar />
      )}

    </div>
  );
}
