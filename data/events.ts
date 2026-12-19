export type CommunityEvent = {
  id: number;
  category: string;
  title: string;
  titleHindi?: string;
  date: string;
  sortDate: string | null;
  confirmed: boolean;
  location: string;
  description: string;
  colour: string;
};

export const events: CommunityEvent[] = [
  {
    id: 4,
    category: "Culture & Tradition",
    title: "Uttarayani (Ghughutiya) Celebration",
    titleHindi: "उत्तरायणी (घुघुतिया) महोत्सव",
    date: "Saturday, 23 January 2027",
    sortDate: "2027-01-23",
    confirmed: true,
    location: "Venue to be announced",
    description:
      "Join us in celebrating Uttarayani, a cherished festival of Uttarakhand, bringing our community together through our rich cultural heritage, customs and traditions.",
    colour: "green",
  },
  {
    id: 5,
    category: "Devotional Event",
    title: "Mata Ki Chowki — Chaitra Navratri",
    titleHindi: "चैत्र नवरात्रि — माता की चौकी",
    date: "Sunday, 11 April 2027",
    sortDate: "2027-04-11",
    confirmed: true,
    location: "Venue to be announced",
    description:
      "Join our community for a devotional gathering of bhajans, prayers and worship, seeking the divine blessings of Maa Durga.",
    colour: "green",
  },
  {
    id: 6,
    category: "Devotional Event",
    title: "Mata Ki Chowki — Sharad Navratri",
    titleHindi: "शारदीय नवरात्रि — माता की चौकी",
    date: "Sunday, 3 October 2027",
    sortDate: "2027-10-03",
    confirmed: true,
    location: "Venue to be announced",
    description:
      "Come together in faith and devotion to celebrate Sharad Navratri with bhajans, prayers and the divine blessings of Maa Durga.",
    colour: "green",
  },
  {
    id: 1,
    category: "Community Event",
    title: "UKDBUK Community Gathering",
    date: "Date to be announced",
    sortDate: null,
    confirmed: false,
    location: "Venue to be announced",
    description:
      "Meet fellow Uttarakhandis and celebrate our culture, friendships and community.",
    colour: "orange",
  },
  {
    id: 2,
    category: "Culture",
    title: "Uttarakhand Cultural Evening",
    date: "Date to be announced",
    sortDate: null,
    confirmed: false,
    location: "Venue to be announced",
    description:
      "An evening celebrating Uttarakhandi music, dance, food and traditions.",
    colour: "orange",
  },
  {
    id: 3,
    category: "Family & Community",
    title: "Summer Family Day",
    date: "Date to be announced",
    sortDate: null,
    confirmed: false,
    location: "Venue to be announced",
    description:
      "A relaxed family day bringing generations of our community together.",
    colour: "orange",
  },
];

// Confirmed events first, in chronological order.
// Unconfirmed events retain their original order.

events.sort((a, b) => {
  if (a.confirmed !== b.confirmed) {
    return a.confirmed ? -1 : 1;
  }

  if (a.sortDate && b.sortDate) {
    return a.sortDate.localeCompare(b.sortDate);
  }

  return a.id - b.id;
});