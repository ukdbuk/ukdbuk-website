
import type { Metadata } from "next";
import Header from "@/components/Header";
import TeamMemberCard from "@/components/TeamMemberCard";
import {
  founders,
  founderMessage,
  teamMembers,
} from "@/data/team";

export const metadata: Metadata = {
  title: "Our Team | UKDBUK",
  description:
    "Meet the Founder, Co-Founder and dedicated people behind Uttarakhandi Didi Bhula in UK.",
};

export default function TeamPage() {
  return (
    <main className="min-h-screen bg-[#f7faf6] text-slate-900">
      <Header />

      {/* Page introduction */}
      <section className="bg-[#063f35] text-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-orange-300">
            Our People
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
            The People Behind UKDBUK
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-emerald-50">
            United by heritage. Guided by values.
            Dedicated to service.
          </p>

          <p
            lang="hi"
            className="mt-5 text-xl font-medium text-amber-300"
          >
            एकता, संस्कृति और सेवा
          </p>
        </div>
      </section>

      {/* Founder and Co-Founder */}
      <section className="bg-[#f7faf6]">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">

          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-orange-600">
              Our Leadership
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#063f35] md:text-4xl">
              Our Founders
            </h2>

            <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-amber-500" />

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Meet the people behind the journey of bringing
              our Uttarakhandi community together in the
              United Kingdom.
            </p>
          </div>

          <div className="grid items-start gap-8 md:grid-cols-2">
            {founders.map((member) => (
              <TeamMemberCard
                key={member.id}
                member={member}
              />
            ))}
          </div>

        </div>
      </section>

      {/* Founder's Message */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">

          <div className="overflow-hidden rounded-3xl bg-[#063f35] px-6 py-12 text-center text-white shadow-lg md:px-16 md:py-16">

            <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-300">
              Our Vision
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              {founderMessage.title}
            </h2>

            <div
              className="mt-6 text-7xl leading-none text-amber-300"
              aria-hidden="true"
            >
              &ldquo;
            </div>

            <blockquote className="mx-auto max-w-3xl space-y-5 text-lg italic leading-8 text-emerald-50">
              {founderMessage.paragraphs.map(
                (paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                )
              )}
            </blockquote>

            <div className="mx-auto my-8 h-px w-24 bg-amber-400" />

            <p
              lang="hi"
              className="text-xl font-semibold leading-9 text-amber-300 md:text-2xl"
            >
              {founderMessage.mottoHindi}
            </p>

            <p className="mt-2 text-sm italic text-emerald-100">
              {founderMessage.mottoEnglish}
            </p>

            <p className="mt-8 text-2xl font-bold tracking-wide text-white md:text-3xl">
              {founderMessage.signature}
            </p>

            <div className="mx-auto mt-8 max-w-xs border-t border-emerald-700 pt-6">
              <p className="text-lg font-semibold text-white">
                {founderMessage.author}
              </p>

              <p className="mt-1 text-sm text-amber-300">
                {founderMessage.role}
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Wider team — automatically displayed when members are added */}
      {teamMembers.length > 0 && (
        <section className="bg-[#f7faf6]">
          <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">

            <div className="mx-auto mb-12 max-w-3xl text-center">
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-orange-600">
                Working Together
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#063f35] md:text-4xl">
                Meet Our Wider Team
              </h2>

              <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-amber-500" />

              <p className="mt-6 text-lg leading-8 text-slate-600">
                Dedicated individuals working together to
                turn our vision into reality.
              </p>
            </div>

            <div className="grid items-start gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {teamMembers.map((member) => (
                <TeamMemberCard
                  key={member.id}
                  member={member}
                  compact
                />
              ))}
            </div>

          </div>
        </section>
      )}

    </main>
  );
}
