
import type { Metadata } from "next";
import Header from "@/components/Header";
import FestivalCalendarViews from "@/components/FestivalCalendarViews";

export const metadata: Metadata = {
  title: "Hindu Festival Calendar 2027 | UKDBUK",
  description:
    "Explore the Hindu Festival Calendar 2027 in English and Hindi, presented by Shri Badri Vishal Bhakti Sudha Kendra. Browse festivals, religious observances and our traditional annual calendar.",
};

export default function FestivalsPage() {
  return (
    <main className="min-h-screen bg-[#f7faf6] text-slate-900">

      <Header />


      {/* Spiritual calendar introduction */}
      <section className="relative overflow-hidden bg-[#063f35] text-white">

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.14),transparent_65%)]" />

        <div className="relative mx-auto max-w-7xl px-6 py-12 text-center md:py-16">

          {/* Sacred Om symbol */}
          <div
            lang="hi"
            className="text-5xl font-bold text-[#f4ce72] md:text-6xl"
          >
            ॐ
          </div>

          {/* Decorative golden divider */}
          <div className="mx-auto my-5 flex max-w-xs items-center justify-center gap-4">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#d4af37]" />
            <span className="h-2 w-2 rotate-45 bg-[#f4ce72]" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#d4af37]" />
          </div>

          {/* Hindi organisation name */}
          <p
            lang="hi"
            className="bg-gradient-to-b from-[#fff3c4] via-[#f4ce72] to-[#d4af37] bg-clip-text text-3xl font-bold leading-relaxed text-transparent sm:text-4xl md:text-5xl"
          >
            श्री बद्री विशाल भक्ति सुधा केन्द्र
          </p>

          {/* English organisation name */}
          <p
            className="mt-4 font-serif text-3xl font-semibold leading-tight tracking-wide text-[#fff5dc] sm:text-4xl md:text-5xl lg:text-6xl"
          >
            Shri Badri Vishal
            <span className="mt-2 block">
              Bhakti Sudha Kendra
            </span>
          </p>

          {/* Decorative golden divider */}
          <div className="mx-auto my-7 flex max-w-md items-center justify-center gap-4">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#d4af37]" />
            <span className="text-lg text-[#f4ce72]">✦</span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#d4af37]" />
          </div>

          {/* Calendar title */}
          <h1 className="font-serif text-xl font-medium tracking-wide text-[#f4ce72] sm:text-2xl md:text-3xl">
            Hindu Festival Calendar 2027
          </h1>
        </div>
      </section>

      {/* Interactive and Traditional views */}
      <section className="bg-[#f7faf6]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-16">

          <FestivalCalendarViews />

          {/* Calendar guidance */}
          <aside className="mt-10 rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:p-6">

            <h2 className="font-bold text-amber-900">
              About this calendar
            </h2>

            <p className="mt-3 text-sm leading-7 text-amber-900">
              This calendar is intended to help our community
              stay connected with Hindu festivals, traditions
              and religious observances. Festival dates and
              observance timings may vary according to
              geographical location, local sunrise and
              Panchang traditions.
            </p>

            <p className="mt-3 text-sm leading-7 text-amber-900">
              For specific Puja, Vrat or Muhurat timings,
              please consult the appropriate local Panchang.
            </p>

          </aside>

        </div>
      </section>

      {/* Cultural closing message */}
      <section className="border-t border-emerald-100 bg-white">
        <div className="mx-auto max-w-4xl px-6 py-12 text-center">

          <h2 className="text-2xl font-bold text-[#063f35] md:text-3xl">
            Preserving Traditions. Embracing Technology.
          </h2>

          <p
            lang="hi"
            className="mt-4 text-lg font-medium leading-8 text-amber-800"
          >
            परंपराओं का संरक्षण, आधुनिक तकनीक का समावेश।
          </p>

          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-amber-500" />

        </div>
      </section>

    </main>
  );
}
