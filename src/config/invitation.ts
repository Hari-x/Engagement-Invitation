export interface PhotoSlot {
  id: string;
  src?: string;
  alt: string;
  placeholderLabel: string;
  recommendedRatio: string;
  caption?: string;
}

export const EVENT_CONFIG = {
  groom: "Ananthanunni",
  bride: "Gayathri",
  coupleNames: "Ananthanunni & Gayathri",
  eventTitle: "Engagement Ceremony",
  dateDisplay: "17 February 2027",
  timeRangeDisplay: "11:00 AM – 12:00 PM",
  startTimeDisplay: "11:00 AM",
  /**
   * ISO 8601 timestamp in Asia/Kolkata (+05:30) for 17 February 2027, 11:00 AM IST.
   */
  targetIsoDate: "2027-02-17T11:00:00+05:30",
  timeZone: "Asia/Kolkata",
  venue: {
    name: "Le Grand Convention Centre",
    locality: "Njeezhoor, Kerala, India",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Le+Grand+Convention+Centre+Njeezhoor+Kerala",
  },
} as const;

export const HERO_PHOTO: PhotoSlot = {
  id: "hero-portrait",
  src: "/images/hero.jpeg",
  alt: "Ananthanunni and Gayathri — Engagement Portrait",
  placeholderLabel: "Couple Hero Photograph",
  recommendedRatio: "4 : 5 Portrait (1200 × 1500 px)",
};

export const COUPLE_GALLERY_PHOTOS: PhotoSlot[] = [
  {
    id: "couple-portrait-1",
    src: "/images/gallery-1.jpeg",
    alt: "Ananthanunni and Gayathri together",
    placeholderLabel: "Couple Photograph I",
    recommendedRatio: "3 : 4 Portrait (1000 × 1333 px)",
    caption: "A quiet moment together",
  },
  {
    id: "couple-portrait-2",
    src: "/images/gallery-2.jpeg",
    alt: "Ananthanunni and Gayathri candid portrait",
    placeholderLabel: "Couple Photograph II",
    recommendedRatio: "4 : 5 Portrait (1000 × 1250 px)",
    caption: "Rooted in tradition",
  },
  {
    id: "couple-portrait-3",
    src: "/images/gallery-3.jpeg",
    alt: "Ananthanunni and Gayathri celebration portrait",
    placeholderLabel: "Couple Photograph III",
    recommendedRatio: "1 : 1 Square (1000 × 1000 px)",
    caption: "Beginning our forever",
  },
];
