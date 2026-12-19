
"use client";

import Image from "next/image";

const calendarImage =
  "/calendars/hindu-festival-calendar-2027.png";

export default function TraditionalCalendar() {
  return (
    <section className="space-y-6">

      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8">

        <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-700">
          Celebrating Our Heritage
        </p>

        <h2 className="mt-3 text-2xl font-bold text-[#063f35] sm:text-3xl">
          Traditional View
        </h2>

        <p lang="hi" className="mt-2 text-lg font-medium text-amber-800">
          पारंपरिक स्वरूप
        </p>

        <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
          Explore our complete Hindu Festival Calendar
          in its original traditional artwork, preserving
          our faith, culture and heritage.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">

          <a
            href={calendarImage}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#063f35] px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
            </svg>

            Enlarge Calendar
          </a>

          <a
            href={calendarImage}
            download="Hindu-Festival-Calendar-2027.png"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-500"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="M12 3v12m-5-5 5 5 5-5M5 16v5h14v-5" />
            </svg>

            Download Calendar
          </a>

        </div>

        <p className="mt-4 text-sm text-slate-500">
          Open the enlarged calendar to zoom in,
          or download it for saving, sharing and printing.
        </p>

      </div>

      <figure className="overflow-hidden rounded-2xl border border-amber-200 bg-white p-2 shadow-md sm:p-5">

        <a
          href={calendarImage}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open the original Hindu Festival Calendar 2027 in a new tab"
          className="block cursor-zoom-in"
        >
          <Image
            src={calendarImage}
            alt="Traditional Hindu Festival Calendar 2027, presented by Shri Badri Vishal Bhakti Sudha Kendra and created by Pt. Laxmi Kant Joshi."
            width={1024}
            height={1450}
            unoptimized
            className="mx-auto h-auto w-full max-w-5xl object-contain"
          />
        </a>

        <figcaption className="px-3 py-5 text-center">

          <p className="font-semibold text-[#063f35]">
            Shri Badri Vishal Bhakti Sudha Kendra
          </p>

          <p className="mt-1 text-sm text-slate-600">
            Created by – Pt. Laxmi Kant Joshi
          </p>

          <p className="mt-3 text-xs text-slate-500">
            Hindu Festival Calendar 2027
          </p>

        </figcaption>

      </figure>

      <div className="rounded-2xl bg-[#063f35] px-6 py-8 text-center text-white">

        <p className="text-lg font-semibold sm:text-xl">
          Preserving Traditions. Embracing Technology.
        </p>

        <p lang="hi" className="mt-3 leading-7 text-amber-300">
          परंपराओं का संरक्षण, आधुनिक तकनीक का समावेश।
        </p>

      </div>

    </section>
  );
}
