import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Our Community | UKDBUK",
  description:
    "Connect with the Uttarakhandi community across the UK, celebrate our heritage and build lasting friendships.",
};

export default function CommunityPage() {
  return (
    <main className="min-h-screen bg-[#f7faf6] text-slate-900">
      <Header />

      {/* Community introduction */}
      <section className="bg-[#063f35] text-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-orange-300">
            Together in the UK
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
            Our Community
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-emerald-50">
            Connecting Uttarakhandis across the United Kingdom, building
            friendships, supporting one another and strengthening our
            community for future generations.
          </p>
        </div>
      </section>

      {/* Community values */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-orange-600">
            Stronger Together
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#063f35] md:text-4xl">
            Building a community away from home
          </h2>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            Wherever we live in the United Kingdom, our shared connections
            to Uttarakhand bring us together. UKDBUK aims to create a
            welcoming community where individuals and families can connect,
            celebrate their heritage and build meaningful friendships.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2">

            {/* Connect */}
            <article className="rounded-3xl border border-slate-200 bg-[#f7faf6] p-8 shadow-sm">
              <span aria-hidden="true" className="text-4xl">
                🤝
              </span>

              <h3 className="mt-5 text-2xl font-bold text-[#063f35]">
                Connect with Our Community
              </h3>

              <p className="mt-4 leading-7 text-slate-600">
                Meet people who share a connection with Uttarakhand,
                build lasting friendships and develop a sense of belonging
                across the United Kingdom.
              </p>
            </article>

            {/* Heritage */}
            <article className="rounded-3xl border border-slate-200 bg-[#f7faf6] p-8 shadow-sm">
              <span aria-hidden="true" className="text-4xl">
                🏔️
              </span>

              <h3 className="mt-5 text-2xl font-bold text-[#063f35]">
                Celebrate Our Heritage
              </h3>

              <p className="mt-4 leading-7 text-slate-600">
                Celebrate the rich culture, languages, music, festivals,
                food and traditions of Uttarakhand, helping younger
                generations stay connected with our heritage.
              </p>
            </article>

            {/* Mutual support */}
            <article className="rounded-3xl border border-slate-200 bg-[#f7faf6] p-8 shadow-sm">
              <span aria-hidden="true" className="text-4xl">
                ❤️
              </span>

              <h3 className="mt-5 text-2xl font-bold text-[#063f35]">
                Support One Another
              </h3>

              <p className="mt-4 leading-7 text-slate-600">
                Encourage kindness, friendship and mutual understanding.
                Together, we aim to foster a welcoming environment where
                community members can share experiences and learn from
                one another.
              </p>
            </article>

            {/* Participation */}
            <article className="rounded-3xl border border-slate-200 bg-[#f7faf6] p-8 shadow-sm">
              <span aria-hidden="true" className="text-4xl">
                🌱
              </span>

              <h3 className="mt-5 text-2xl font-bold text-[#063f35]">
                Get Involved
              </h3>

              <p className="mt-4 leading-7 text-slate-600">
                Share your ideas, skills and enthusiasm. Whether through
                volunteering, cultural activities or community gatherings,
                everyone has something valuable to contribute.
              </p>
            </article>

          </div>
        </div>
      </section>

      {/* Community invitation */}
      <section className="bg-[#063f35] text-white">
        <div className="mx-auto max-w-7xl px-6 py-16 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-orange-300">
            Be Part of Our Journey
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
            Together, we can build a stronger community
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-emerald-50">
            Whether you have recently arrived in the UK, have lived here
            for many years or simply share an interest in Uttarakhand,
            we welcome you to connect with UKDBUK.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/join"
              className="rounded-full bg-orange-500 px-7 py-3 font-semibold text-white transition hover:bg-orange-600"
            >
              Join Our Community
            </Link>

            <Link
              href="/events"
              className="rounded-full border border-white px-7 py-3 font-semibold text-white transition hover:bg-white hover:text-[#063f35]"
            >
              Explore Events
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}