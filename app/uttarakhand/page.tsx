import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Discover Uttarakhand | UKDBUK",
  description:
    "Explore the Himalayan landscapes, culture, traditions, spiritual heritage, languages and cuisine of Uttarakhand.",
};

const heritageSections = [
  {
    icon: "🏔️",
    title: "Our Himalayan Homeland",
    description:
      "Nestled in the Himalayas of northern India, Uttarakhand is renowned for its majestic mountains, beautiful valleys and traditional villages. Its two principal regions, Garhwal and Kumaon, share a rich and diverse cultural heritage.",
  },
  {
    icon: "🎶",
    title: "Culture and Traditions",
    description:
      "From traditional folk music and dances such as Chholiya and Jhora to festivals including Harela, Phool Dei and Uttarayani, Uttarakhand celebrates a vibrant cultural heritage passed down through generations.",
  },
  {
    icon: "🕉️",
    title: "Devbhoomi — Land of the Gods",
    description:
      "Known as Devbhoomi, Uttarakhand is home to sacred destinations including Badrinath, Kedarnath, Gangotri and Yamunotri, as well as the historic spiritual centres of Haridwar and Rishikesh.",
  },
  {
    icon: "🍲",
    title: "Traditional Cuisine",
    description:
      "Uttarakhandi cuisine reflects the simplicity and richness of mountain life. Traditional favourites include Kafuli, Chainsoo, Aloo Ke Gutke, Mandua Ki Roti, Jhangora Ki Kheer and Bal Mithai.",
  },
  {
    icon: "📚",
    title: "Languages and Heritage",
    description:
      "Garhwali, Kumaoni, Jaunsari and other regional languages carry generations of stories, songs, wisdom and traditions. Preserving these languages helps younger generations remain connected with their cultural roots.",
  },
  {
    icon: "🌿",
    title: "Natural Beauty",
    description:
      "From the Valley of Flowers and the peaks of the Himalayas to the forests of Jim Corbett National Park and the sacred rivers Ganga and Yamuna, Uttarakhand is blessed with extraordinary natural beauty and biodiversity.",
  },
];

export default function UttarakhandPage() {
  return (
    <main className="min-h-screen bg-[#f7faf6] text-slate-900">
      <Header />

      {/* Introduction */}
      <section className="bg-[#063f35] text-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-orange-300">
            Devbhoomi
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
            Discover Uttarakhand
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-emerald-50">
            Explore the culture, traditions, heritage and natural beauty
            of Uttarakhand — the land we proudly call Devbhoomi.
          </p>
        </div>
      </section>

      {/* Our roots */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-orange-600">
            Our Roots, Our Pride
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#063f35] md:text-4xl">
            A land of mountains, culture and timeless traditions
          </h2>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            Uttarakhand is more than a geographical homeland. It is a
            place of cherished memories, shared traditions and cultural
            connections that continue to unite communities around the
            world.
          </p>

          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
            Through UKDBUK, we aim to celebrate this heritage and help
            future generations in the United Kingdom discover and
            appreciate their connections to Uttarakhand.
          </p>

          {/* Heritage cards */}
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {heritageSections.map((section) => (
              <article
                key={section.title}
                className="rounded-3xl border border-slate-200 bg-[#f7faf6] p-8 shadow-sm"
              >
                <span aria-hidden="true" className="text-4xl">
                  {section.icon}
                </span>

                <h3 className="mt-5 text-2xl font-bold text-[#063f35]">
                  {section.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {section.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Heritage message */}
      <section className="bg-[#f7faf6]">
        <div className="mx-auto max-w-7xl px-6 py-16 text-center">
          <p
            lang="hi"
            className="text-3xl font-bold leading-relaxed text-[#063f35] md:text-4xl"
          >
            हमारी संस्कृति, हमारी पहचान
          </p>

          <p className="mt-4 text-xl font-semibold text-orange-600">
            Our Culture, Our Identity
          </p>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            Wherever life takes us, our heritage remains an important
            part of who we are. Together, we can celebrate, preserve
            and share it with future generations.
          </p>
        </div>
      </section>

      {/* Community invitation */}
      <section className="bg-[#063f35] text-white">
        <div className="mx-auto max-w-7xl px-6 py-16 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-orange-300">
            Keeping Our Heritage Alive
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
            Connected to Uttarakhand, together in the UK
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-emerald-50">
            Join our community as we celebrate Uttarakhandi culture,
            strengthen friendships and share our heritage across
            generations.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/join"
              className="rounded-full bg-orange-500 px-7 py-3 font-semibold text-white transition hover:bg-orange-600"
            >
              Join Our Community
            </Link>

            <Link
              href="/gallery"
              className="rounded-full border border-white px-7 py-3 font-semibold text-white transition hover:bg-white hover:text-[#063f35]"
            >
              Explore Our Gallery
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}