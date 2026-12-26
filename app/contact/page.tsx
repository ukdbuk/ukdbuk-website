import type { Metadata } from "next";
import Header from "@/components/Header";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | UKDBUK",
  description:
    "Get in touch with Uttarakhandi Didi Bhula in UK for community enquiries, events, volunteering and support.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#f7faf6] text-slate-900">
      <Header />

      {/* Hero section */}
      <section className="bg-[#063f35] text-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-orange-300">
            Connect With Us
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
            Contact Us
          </h1>

          <p
            lang="hi"
            className="mt-3 text-2xl font-semibold text-orange-300"
          >
            संपर्क करें
          </p>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-emerald-50">
            We would love to hear from you. Whether you have a
            question, a suggestion or wish to get involved with
            our community, please get in touch.
          </p>
        </div>
      </section>

      {/* Contact information */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-orange-600">
            We Are Here for You
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#063f35] md:text-4xl">
            Let&apos;s Stay Connected
          </h2>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            UKDBUK is built on friendship, faith, culture and
            community spirit. Your ideas, suggestions and
            participation help us grow together.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">

            {/* Email */}
            <article className="rounded-3xl border border-slate-200 bg-[#f7faf6] p-7 shadow-sm">
              <div className="text-4xl">✉️</div>

              <h3 className="mt-4 text-xl font-bold text-[#063f35]">
                Email Us
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                For general enquiries, suggestions and
                community-related matters.
              </p>

              <a
                href="mailto:ukdbuk@gmail.com"
                className="mt-5 inline-block break-all font-semibold text-orange-700 hover:underline"
              >
                ukdbuk@gmail.com
              </a>
            </article>

            {/* Membership */}
            <article className="rounded-3xl border border-slate-200 bg-[#f7faf6] p-7 shadow-sm">
              <div className="text-4xl">🤝</div>

              <h3 className="mt-4 text-xl font-bold text-[#063f35]">
                Join Our Community
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                Become part of the UKDBUK family and connect
                with fellow Uttarakhandis across the UK.
              </p>

              <Link
                href="/join"
                className="mt-5 inline-block font-semibold text-orange-700 hover:underline"
              >
                Membership Registration →
              </Link>
            </article>

            {/* Events */}
            <article className="rounded-3xl border border-slate-200 bg-[#f7faf6] p-7 shadow-sm">
              <div className="text-4xl">🎉</div>

              <h3 className="mt-4 text-xl font-bold text-[#063f35]">
                Events &amp; Activities
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                Discover our upcoming cultural, devotional
                and community gatherings.
              </p>

              <Link
                href="/events"
                className="mt-5 inline-block font-semibold text-orange-700 hover:underline"
              >
                Explore Our Events →
              </Link>
            </article>

          </div>
        </div>
      </section>

      <ContactForm />

      {/* Community message */}
      <section className="bg-[#063f35] text-white">
        <div className="mx-auto max-w-7xl px-6 py-16 text-center">

          <p
            lang="hi"
            className="text-2xl font-semibold leading-relaxed text-orange-300 md:text-3xl"
          >
            आपका स्वागत है, आपका सहयोग अमूल्य है।
          </p>

          <p className="mt-5 text-lg leading-8 text-emerald-50">
            Your participation, ideas and support are invaluable
            to our community.
          </p>

          <div className="mx-auto mt-8 h-1 w-24 rounded-full bg-orange-400" />

          <h2 className="mt-8 text-2xl font-bold tracking-wider md:text-3xl">
            TOGETHER WE WILL GO FURTHER
          </h2>

          <p className="mt-4 text-sm uppercase tracking-[0.2em] text-orange-200">
            Uttarakhandi Didi Bhula in UK
          </p>

        </div>
      </section>
    </main>
  );
}