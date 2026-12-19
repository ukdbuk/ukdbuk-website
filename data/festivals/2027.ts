// Source: Calendar -2027(1).xlsx, Sheet1 only.
// Approved corrections: rows 43, 44 and 105.
// Hindi names for April–December are draft translations for review.
// Additional Uttarakhand regional festivals approved for 2027.

export type Festival = {
  date: string;
  name: string;
  nameHindi: string;
  category?: "uttarakhand";
};

// ======================================================
// HINDU FESTIVAL CALENDAR 2027
// ======================================================

const hinduFestivals2027: Festival[] = [

  // JANUARY — जनवरी

  { date: "2027-01-03", name: "Ekadashi (Safla)", nameHindi: "एकादशी (सफला)" },
  { date: "2027-01-05", name: "Pradosh", nameHindi: "प्रदोष" },
  { date: "2027-01-07", name: "Amavasya", nameHindi: "अमावस्या" },
  { date: "2027-01-11", name: "Panchak Starts", nameHindi: "पंचक प्रारंभ" },
  { date: "2027-01-14", name: "Sankranti", nameHindi: "संक्रांति" },
  { date: "2027-01-15", name: "Panchak Ends", nameHindi: "पंचक समाप्त" },
  { date: "2027-01-19", name: "Ekadashi (Putrada)", nameHindi: "एकादशी (पुत्रदा)" },
  { date: "2027-01-20", name: "Pradosh", nameHindi: "प्रदोष" },
  { date: "2027-01-22", name: "Poornima", nameHindi: "पूर्णिमा" },

  // FEBRUARY — फरवरी

  { date: "2027-02-02", name: "Ekadashi (Shat Tila)", nameHindi: "एकादशी (षट्तिला)" },
  { date: "2027-02-03", name: "Pradosh", nameHindi: "प्रदोष" },
  { date: "2027-02-06", name: "Amavasya", nameHindi: "अमावस्या" },
  { date: "2027-02-07", name: "Panchak Starts", nameHindi: "पंचक प्रारंभ" },
  { date: "2027-02-11", name: "Basant Panchmi", nameHindi: "बसंत पंचमी" },
  { date: "2027-02-11", name: "Panchak Ends", nameHindi: "पंचक समाप्त" },
  { date: "2027-02-13", name: "Sankranti", nameHindi: "संक्रांति" },
  { date: "2027-02-17", name: "Ekadashi (Jaya)", nameHindi: "एकादशी (जया)" },
  { date: "2027-02-18", name: "Pradosh", nameHindi: "प्रदोष" },
  { date: "2027-02-20", name: "Poornima", nameHindi: "पूर्णिमा" },

  // MARCH — मार्च

  { date: "2027-03-03", name: "Ekadashi (Vijaya)", nameHindi: "एकादशी (विजया)" },
  { date: "2027-03-05", name: "Pradosh", nameHindi: "प्रदोष" },
  { date: "2027-03-06", name: "Mahashivratri", nameHindi: "महाशिवरात्रि" },
  { date: "2027-03-06", name: "Panchak Starts", nameHindi: "पंचक प्रारंभ" },
  { date: "2027-03-08", name: "Amavasya", nameHindi: "अमावस्या" },
  { date: "2027-03-11", name: "Panchak Ends", nameHindi: "पंचक समाप्त" },
  { date: "2027-03-15", name: "Sankranti", nameHindi: "संक्रांति" },
  { date: "2027-03-16", name: "Holashtak Starts", nameHindi: "होलाष्टक प्रारंभ" },
  { date: "2027-03-18", name: "Ekadashi (Amalki)", nameHindi: "एकादशी (आमलकी)" },
  { date: "2027-03-20", name: "Pradosh", nameHindi: "प्रदोष" },
  { date: "2027-03-21", name: "Holika Dahan", nameHindi: "होलिका दहन" },
  { date: "2027-03-22", name: "Holi", nameHindi: "होली" },
  { date: "2027-03-22", name: "Poornima", nameHindi: "पूर्णिमा" },

  // APRIL — अप्रैल

  { date: "2027-04-02", name: "Ekadashi (Pap Mochini)", nameHindi: "एकादशी (पापमोचिनी)" },
  { date: "2027-04-03", name: "Panchak Starts", nameHindi: "पंचक प्रारंभ" },
  { date: "2027-04-04", name: "Pradosh", nameHindi: "प्रदोष" },
  { date: "2027-04-06", name: "Amavasya", nameHindi: "अमावस्या" },
  { date: "2027-04-07", name: "Panchak Ends", nameHindi: "पंचक समाप्त" },
  { date: "2027-04-07", name: "Navratri Starts", nameHindi: "नवरात्रि प्रारंभ" },
  { date: "2027-04-07", name: "Hindu New Year (Nav Samvat-2084)", nameHindi: "हिन्दू नव वर्ष (नव संवत् २०८४)" },
  { date: "2027-04-14", name: "Ashtami", nameHindi: "अष्टमी" },
  { date: "2027-04-14", name: "Sankranti", nameHindi: "संक्रांति" },
  { date: "2027-04-15", name: "Ram Navami", nameHindi: "राम नवमी" },
  { date: "2027-04-17", name: "Ekadashi (Kamada)", nameHindi: "एकादशी (कामदा)" },
  { date: "2027-04-18", name: "Pradosh", nameHindi: "प्रदोष" },
  { date: "2027-04-20", name: "Hanuman Jayanti", nameHindi: "हनुमान जयंती" },
  { date: "2027-04-20", name: "Poornima", nameHindi: "पूर्णिमा" },

  // MAY — मई

  { date: "2027-05-02", name: "Ekadashi (Baruthini)", nameHindi: "एकादशी (वरुथिनी)" },
  { date: "2027-05-03", name: "Pradosh", nameHindi: "प्रदोष" },
  { date: "2027-05-06", name: "Amavasya", nameHindi: "अमावस्या" },
  { date: "2027-05-09", name: "Akshay Tritiya", nameHindi: "अक्षय तृतीया" },
  { date: "2027-05-09", name: "Parashu Ram Jayanti", nameHindi: "परशुराम जयंती" },
  { date: "2027-05-15", name: "Sankranti", nameHindi: "संक्रांति" },
  { date: "2027-05-16", name: "Ekadashi (Mohini)", nameHindi: "एकादशी (मोहिनी)" },
  { date: "2027-05-17", name: "Pradosh", nameHindi: "प्रदोष" },
  { date: "2027-05-18", name: "Narsingh Jayanti", nameHindi: "नरसिंह जयंती" },
  { date: "2027-05-20", name: "Budh Poornima", nameHindi: "बुद्ध पूर्णिमा" },
  { date: "2027-05-28", name: "Panchak Starts", nameHindi: "पंचक प्रारंभ" },

  // JUNE — जून

  { date: "2027-06-01", name: "Panchak Ends", nameHindi: "पंचक समाप्त" },
  { date: "2027-06-01", name: "Ekadashi (Apara)", nameHindi: "एकादशी (अपरा)" },
  { date: "2027-06-02", name: "Pradosh", nameHindi: "प्रदोष" },
  { date: "2027-06-04", name: "Amavasya (Vat)", nameHindi: "अमावस्या (वट)" },
  { date: "2027-06-14", name: "Ekadashi (Nirjala)", nameHindi: "एकादशी (निर्जला)" },
  { date: "2027-06-15", name: "Sankranti", nameHindi: "संक्रांति" },
  { date: "2027-06-16", name: "Pradosh", nameHindi: "प्रदोष" },
  { date: "2027-06-18", name: "Poornima", nameHindi: "पूर्णिमा" },
  { date: "2027-06-24", name: "Panchak Starts", nameHindi: "पंचक प्रारंभ" },
  { date: "2027-06-28", name: "Panchak Ends", nameHindi: "पंचक समाप्त" },
  { date: "2027-06-30", name: "Ekadashi (Yogini)", nameHindi: "एकादशी (योगिनी)" },

  // JULY — जुलाई

  { date: "2027-07-01", name: "Pradosh", nameHindi: "प्रदोष" },
  { date: "2027-07-04", name: "Amavasya", nameHindi: "अमावस्या" },
  { date: "2027-07-14", name: "Ekadashi (Dev sayani)", nameHindi: "एकादशी (देवशयनी)" },
  { date: "2027-07-15", name: "Pradosh", nameHindi: "प्रदोष" },
  { date: "2027-07-17", name: "Sankranti", nameHindi: "संक्रांति" },
  { date: "2027-07-18", name: "Guru Poornima", nameHindi: "गुरु पूर्णिमा" },
  { date: "2027-07-19", name: "Shravan Begins", nameHindi: "श्रावण प्रारंभ" },
  { date: "2027-07-21", name: "Panchak Starts", nameHindi: "पंचक प्रारंभ" },
  { date: "2027-07-25", name: "Panchak Ends", nameHindi: "पंचक समाप्त" },
  { date: "2027-07-29", name: "Ekadashi (Kamika)", nameHindi: "एकादशी (कामिका)" },
  { date: "2027-07-31", name: "Pradosh", nameHindi: "प्रदोष" },

  // AUGUST — अगस्त

  { date: "2027-08-02", name: "Amavasya", nameHindi: "अमावस्या" },
  { date: "2027-08-06", name: "Nag Panchami", nameHindi: "नाग पंचमी" },
  { date: "2027-08-12", name: "Ekadashi (Pavitra)", nameHindi: "एकादशी (पवित्रा)" },
  { date: "2027-08-14", name: "Pradosh", nameHindi: "प्रदोष" },
  { date: "2027-08-17", name: "Sankranti", nameHindi: "संक्रांति" },
  { date: "2027-08-17", name: "Raksha Bandhan", nameHindi: "रक्षा बंधन" },
  { date: "2027-08-17", name: "Poornima", nameHindi: "पूर्णिमा" },
  { date: "2027-08-18", name: "Panchak starts", nameHindi: "पंचक प्रारंभ" },
  { date: "2027-08-22", name: "Panchak Ends", nameHindi: "पंचक समाप्त" },
  { date: "2027-08-25", name: "Janmashtami", nameHindi: "जन्माष्टमी" },
  { date: "2027-08-28", name: "Ekadashi (Aja)", nameHindi: "एकादशी (अजा)" },
  { date: "2027-08-29", name: "Pradosh", nameHindi: "प्रदोष" },
  { date: "2027-08-31", name: "Amavasya (Kush Patni)", nameHindi: "अमावस्या (कुश पातनी)" },

  // SEPTEMBER — सितंबर

  { date: "2027-09-03", name: "Haritalika Teej", nameHindi: "हरतालिका तीज" },
  { date: "2027-09-04", name: "Ganesh Chaturthi", nameHindi: "गणेश चतुर्थी" },
  { date: "2027-09-05", name: "Rishi Panchami", nameHindi: "ऋषि पंचमी" },
  { date: "2027-09-11", name: "Ekadashi (Padma)", nameHindi: "एकादशी (पद्मा)" },
  { date: "2027-09-12", name: "Vaman Jayanti", nameHindi: "वामन जयंती" },
  { date: "2027-09-13", name: "Pradosh", nameHindi: "प्रदोष" },
  { date: "2027-09-13", name: "Panchak Starts", nameHindi: "पंचक प्रारंभ" },
  { date: "2027-09-14", name: "Anant Chaturdashi", nameHindi: "अनंत चतुर्दशी" },
  { date: "2027-09-15", name: "Poornima", nameHindi: "पूर्णिमा" },
  { date: "2027-09-16", name: "Shradh Starts", nameHindi: "श्राद्ध प्रारंभ" },
  { date: "2027-09-17", name: "Sankranti", nameHindi: "संक्रांति" },
  { date: "2027-09-18", name: "Panchak Ends", nameHindi: "पंचक समाप्त" },
  { date: "2027-09-26", name: "Ekadashi (Indira)", nameHindi: "एकादशी (इंदिरा)" },
  { date: "2027-09-27", name: "Pradosh", nameHindi: "प्रदोष" },
  { date: "2027-09-29", name: "Shradh Ends", nameHindi: "श्राद्ध समाप्त" },
  { date: "2027-09-30", name: "Navratri Starts", nameHindi: "नवरात्रि प्रारंभ" },

  // OCTOBER — अक्टूबर

  { date: "2027-10-07", name: "Durga Ashtami", nameHindi: "दुर्गा अष्टमी" },
  { date: "2027-10-08", name: "Navami", nameHindi: "नवमी" },
  { date: "2027-10-10", name: "Vijaya Dashmi (Dushera)", nameHindi: "विजयादशमी (दशहरा)" },
  { date: "2027-10-11", name: "Ekadashi (Papmochini)", nameHindi: "एकादशी (पापमोचिनी)" },
  { date: "2027-10-11", name: "Panchak Starts", nameHindi: "पंचक प्रारंभ" },
  { date: "2027-10-12", name: "Pradosh", nameHindi: "प्रदोष" },
  { date: "2027-10-15", name: "Sharad Poornima", nameHindi: "शरद पूर्णिमा" },
  { date: "2027-10-15", name: "Panchak Ends", nameHindi: "पंचक समाप्त" },
  { date: "2027-10-16", name: "Kartik Month Starts", nameHindi: "कार्तिक मास प्रारंभ" },
  { date: "2027-10-18", name: "Sankranti", nameHindi: "संक्रांति" },
  { date: "2027-10-18", name: "Karva Chauth", nameHindi: "करवा चौथ" },
  { date: "2027-10-25", name: "Ekadashi (Rama)", nameHindi: "एकादशी (रमा)" },
  { date: "2027-10-27", name: "Pradosh", nameHindi: "प्रदोष" },
  { date: "2027-10-27", name: "Dhan Teras", nameHindi: "धनतेरस" },
  { date: "2027-10-28", name: "Roop Chaturdasi", nameHindi: "रूप चतुर्दशी" },
  { date: "2027-10-29", name: "Diwali", nameHindi: "दीपावली" },
  { date: "2027-10-30", name: "Ann Koot", nameHindi: "अन्नकूट" },
  { date: "2027-10-30", name: "Govardhan Poojan", nameHindi: "गोवर्धन पूजन" },
  { date: "2027-10-31", name: "Bhaiya Dooj", nameHindi: "भैया दूज" },

  // NOVEMBER — नवंबर

  { date: "2027-11-06", name: "Gopashtami", nameHindi: "गोपाष्टमी" },
  { date: "2027-11-08", name: "Panchak Starts", nameHindi: "पंचक प्रारंभ" },
  { date: "2027-11-10", name: "Ekadashi (Hari Prabodhini)", nameHindi: "एकादशी (हरि प्रबोधिनी)" },
  { date: "2027-11-11", name: "Pradosh", nameHindi: "प्रदोष" },
  { date: "2027-11-12", name: "Panchak Ends", nameHindi: "पंचक समाप्त" },
  { date: "2027-11-14", name: "Poornima (Kartik)", nameHindi: "पूर्णिमा (कार्तिक)" },
  { date: "2027-11-14", name: "Kartik Ends", nameHindi: "कार्तिक समाप्त" },
  { date: "2027-11-17", name: "Sankranti", nameHindi: "संक्रांति" },
  { date: "2027-11-24", name: "Ekadashi (Utpati)", nameHindi: "एकादशी (उत्पत्ति)" },
  { date: "2027-11-25", name: "Pradosh", nameHindi: "प्रदोष" },
  { date: "2027-11-28", name: "Amavasya", nameHindi: "अमावस्या" },

  // DECEMBER — दिसंबर

  { date: "2027-12-04", name: "Panchak Starts", nameHindi: "पंचक प्रारंभ" },
  { date: "2027-12-09", name: "Ekadashi (Mokshada)", nameHindi: "एकादशी (मोक्षदा)" },
  { date: "2027-12-09", name: "Gita Jayanti", nameHindi: "गीता जयंती" },
  { date: "2027-12-11", name: "Pradosh", nameHindi: "प्रदोष" },
  { date: "2027-12-13", name: "Poornima", nameHindi: "पूर्णिमा" },
  { date: "2027-12-16", name: "Sankranti", nameHindi: "संक्रांति" },
  { date: "2027-12-23", name: "Ekadashi (Safla)", nameHindi: "एकादशी (सफला)" },
  { date: "2027-12-25", name: "Pradosh", nameHindi: "प्रदोष" },
  { date: "2027-12-27", name: "Amavasya", nameHindi: "अमावस्या" },
];

// ======================================================
// UTTARAKHAND FESTIVALS 2027
// उत्तराखंड के लोक पर्व एवं त्योहार
// ======================================================

export const uttarakhandFestivals2027: Festival[] = [
  {
    date: "2027-01-14",
    name: "Uttarayani (Ghughutiya)",
    nameHindi: "उत्तरायणी (घुघुतिया)",
    category: "uttarakhand",
  },
  {
    date: "2027-03-15",
    name: "Phool Dei",
    nameHindi: "फूलदेई",
    category: "uttarakhand",
  },
  {
    date: "2027-07-17",
    name: "Harela",
    nameHindi: "हरेला",
    category: "uttarakhand",
  },
  {
    date: "2027-08-17",
    name: "Ghee Sankranti (Olgia)",
    nameHindi: "घी संक्रांति (ओलगिया)",
    category: "uttarakhand",
  },
  {
    date: "2027-09-08",
    name: "Nanda Ashtami",
    nameHindi: "नंदा अष्टमी",
    category: "uttarakhand",
  },
  {
    date: "2027-09-17",
    name: "Khatarua",
    nameHindi: "खतड़ुवा",
    category: "uttarakhand",
  },
  {
    date: "2027-11-10",
    name: "Igas Bagwal (Budhi Diwali)",
    nameHindi: "इगास बग्वाल (बूढ़ी दिवाली)",
    category: "uttarakhand",
  },
];

// ======================================================
// COMBINED INTERACTIVE FESTIVAL CALENDAR
// ======================================================

// Combine both calendars without modifying the original arrays.
// Maintain chronological ordering throughout the year.
// Preserve compatibility with existing calendar components.

export const festivals2027: Festival[] = [
  ...hinduFestivals2027,
  ...uttarakhandFestivals2027,
].sort((a, b) => a.date.localeCompare(b.date));