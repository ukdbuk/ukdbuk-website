
import Image from "next/image";
import type { TeamMember } from "@/data/team";

type TeamMemberCardProps = {
  member: TeamMember;
  compact?: boolean;
};

export default function TeamMemberCard({
  member,
  compact = false,
}: TeamMemberCardProps) {
  return (
    <article
      className={`flex self-start flex-col overflow-hidden rounded-2xl border bg-white transition-shadow hover:shadow-lg ${
        member.featured
          ? "border-amber-500 shadow-md"
          : "border-slate-200 shadow-sm"
      }`}
    >
      {/* Profile photograph */}
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-[#edf4ef] ${
          compact ? "h-[240px]" : "h-[286px]"
        }`}
      >
        {member.image ? (
          <Image
            src={member.image}
            alt={`Portrait of ${member.name}`}
            fill
            sizes={
              compact
                ? "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                : "(max-width: 768px) 100vw, 50vw"
            }
            className="object-contain object-center"
          />
        ) : (
          <div className="flex flex-col items-center gap-3 text-[#063f35]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-24 w-24 opacity-40"
              aria-hidden="true"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
            </svg>

            <span className="text-sm text-slate-500">
              Photograph coming soon
            </span>
          </div>
        )}
      </div>

      {/* Profile information */}
      <div className="flex flex-1 flex-col p-6 md:p-8">
        <p
          className={`text-sm font-bold uppercase tracking-[0.18em] ${
            member.featured
              ? "text-amber-700"
              : "text-emerald-700"
          }`}
        >
          {member.role}
        </p>

        <h3
          className={`mt-3 font-bold tracking-tight text-[#063f35] ${
            member.featured
              ? "text-2xl md:text-3xl"
              : "text-xl md:text-2xl"
          }`}
        >
          {member.name}
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          {member.location}
        </p>

        <div
          className={`my-5 h-0.5 w-16 ${
            member.featured
              ? "bg-amber-500"
              : "bg-emerald-700"
          }`}
        />

        {/* Personal tagline */}
        <p className="font-medium italic leading-7 text-[#063f35]">
          {member.tagline}
        </p>

        {/* Short introduction */}
        <p className="mt-4 leading-7 text-slate-600">
          {member.introduction}
        </p>

        {/* Expandable full biography */}
        {member.biography.length > 0 && (
          <div className="mt-auto pt-6">
            <details className="group rounded-xl border border-slate-200 bg-[#f7faf6]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3 font-semibold text-[#063f35] transition hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 [&::-webkit-details-marker]:hidden">
                <span>
                  <span className="group-open:hidden">
                    {member.featured
                      ? "Read full biography"
                      : "Read biography"}
                  </span>

                  <span className="hidden group-open:inline">
                    Show less
                  </span>
                </span>

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </summary>

              <div className="space-y-4 border-t border-slate-200 px-4 py-5 text-sm leading-7 text-slate-600">
                {member.biography.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </details>
          </div>
        )}
      </div>
    </article>
  );
}
