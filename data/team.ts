
export type TeamMember = {
  id: string;
  name: string;
  role: string;
  location: string;
  image: string | null;
  tagline: string;
  introduction: string;
  biography: string[];
  featured?: boolean;
};

export const founders: TeamMember[] = [
  {
    id: "founder",
    name: "Pandit Laxmi Kant Joshi",
    role: "Founder",
    location: "Gram Amdhar, Patti Malla Salt, Almora, Uttarakhand",
    image: "/team/LaxPhoto.jpg",
    featured: true,

    tagline:
      "Rooted in faith, guided by vision, integrity and humility, and dedicated to selfless service.",

    introduction:
      "An IT professional, Hindu priest and the visionary behind UKDBUK, Pandit Joshi Ji has been living in the United Kingdom for 25 years. His longstanding commitment to community service, spiritual guidance and cultural preservation has inspired the establishment of UKDBUK.",

    biography: [
      "Originally from Gram Amdhar, Patti Malla Salt, in the Almora district of Uttarakhand, Pandit Laxmi Kant Joshi has been living in the United Kingdom for the past 25 years. An IT professional by occupation and a Hindu priest by spiritual calling, he has maintained a deep connection with his cultural roots, traditional values and the wider community.",

      "Alongside his professional commitments, Pandit Joshi Ji has devoted considerable time and energy to serving the community. His belief in Seva (selfless service), compassion, unity and collective responsibility has been at the heart of his community involvement.",

      "From the devastating natural calamity that struck Uttarakhand in 2013 to the unprecedented challenges of the COVID-19 pandemic, he has consistently stood alongside the community, extending support, encouragement and solidarity during difficult times.",

      "His commitment to community service goes beyond times of crisis. Whether celebrating life's joyful milestones or offering comfort and spiritual guidance during moments of sorrow, Pandit Joshi Ji has always endeavoured to stand beside those who need him. As a Hindu priest, he continues to serve families through religious ceremonies, spiritual guidance and the preservation of Hindu traditions and cultural values.",

      "Recognising the importance of maintaining a strong sense of identity and belonging while living away from one's homeland, Pandit Joshi Ji has regularly organised cultural, religious and social gatherings. These occasions bring families together, strengthen friendships, preserve traditions and encourage younger generations to remain connected with their Uttarakhandi heritage.",

      "His vision for establishing Uttarakhandi Didi Bhula in UK stems from a heartfelt desire to bring the Uttarakhandi community together under one inclusive and welcoming platform — a community where geographical distances do not weaken cultural bonds, where people support one another, and where every individual feels valued and connected.",

      "Through UKDBUK, he aspires to build a vibrant, compassionate and united community that celebrates the rich heritage of Uttarakhand, promotes mutual respect, encourages community participation and passes on its language, culture, traditions and values to future generations.",

      "For Pandit Joshi Ji, community service is not merely a responsibility; it is a lifelong commitment guided by the principles of humanity, humility and togetherness.",
    ],
  },

  {
    id: "co-founder",
    name: "Shri Umesh Pujari Ji",
    role: "Co-Founder",
    location:
      "Gram Bibhandeswer, Post Dwarahat, Tehsil Ranikhet, District Almora, Uttarakhand",
    image: "/team/UmeshPujari.jpg",

    tagline:
      "Rooted in Uttarakhand, connected by culture, and dedicated to community service.",

    introduction:
      "A Financial Analyst by profession, Shri Umesh Pujari Ji has been living in the United Kingdom for over two decades. Known for his simplicity, honesty, humility and personal integrity, he is a longstanding and dependable supporter of community initiatives, cultural preservation and the collective vision of UKDBUK.",

    biography: [
      "Originally from Gram Bibhandeswer, Post Dwarahat, Tehsil Ranikhet, District Almora, Uttarakhand, Shri Umesh Pujari Ji has been living in the United Kingdom for over two decades. A Financial Analyst by profession, he continues to maintain a strong connection with his Uttarakhandi roots, cultural heritage and traditional values.",

      "Known for his simplicity, honesty, humility and high personal integrity, Shri Pujari Ji embodies the spirit of selfless community service. His approachable nature and willingness to support others reflect his genuine commitment to the well-being of the community.",

      "A longstanding supporter of Pandit Laxmi Kant Joshi Ji and his community initiatives, Shri Pujari Ji has been a dependable companion in the journey of bringing people together and strengthening community relationships.",

      "Whether during moments of celebration or times of difficulty, he remains readily available to extend his support whenever needed. His quiet dedication and dependable nature demonstrate that meaningful community service is not always about recognition, but about being present when it matters most.",

      "As Co-Founder of UKDBUK, Shri Pujari Ji shares the vision of building a united, inclusive and supportive Uttarakhandi community in the United Kingdom, where families remain connected to their heritage, traditions are preserved, and people stand together with mutual respect and compassion.",

      "His personal values and commitment to collective well-being reflect the principles upon which UKDBUK seeks to build its future.",

      "Through his continued involvement, he aspires to contribute towards a stronger community that thrives on friendship, trust, cultural identity and togetherness.",
    ],
  },
];

export const founderMessage = {
  title: "A Message from Our Founder",

  paragraphs: [
    "Although we may live thousands of miles away from our Devbhoomi Uttarakhand, our roots, traditions and shared values continue to unite us.",

    "My vision for UKDBUK is to create a community that feels like an extended family — where we celebrate each other's happiness, stand together in times of sorrow and ensure that no one feels alone.",

    "Our strength lies not in individual achievements, but in what we can achieve collectively. With mutual respect, understanding, compassion and a shared commitment to our community, we can build a stronger foundation for generations to come.",

    "Let us cherish our roots, celebrate our heritage, support one another and continue this journey of unity and togetherness.",
  ],

  mottoHindi: "एकता, संस्कृति और सेवा — यही हमारी पहचान है।",

  mottoEnglish: "Unity, Culture and Service — Our Identity.",

  signature: "TOGETHER WE WILL GO FURTHER",

  author: "Pandit Laxmi Kant Joshi",

  role: "Founder – UKDBUK",
};

// Future team members will be added here.
// The website will automatically generate their profile cards.

export const teamMembers: TeamMember[] = [];
