// All invitation content lives here — edit this file to personalise the template.

export const C = {
  bg: "#FBF8F1",
  ink: "#3A4039",
  green: "#4A6151",
  greenDark: "#2F4137",
  greenMid: "#587261",
  greenDeep: "#3E5341",
  sage: "#8FA58B",
  gold: "#C7A24B",
  goldLight: "#D8BE84",
  muted: "#79817A",
  card: "#FFFDF8",
  cream: "#F6EFDD",
};

export const F = {
  body: 'var(--font-sn-body), "Cormorant Garamond", Georgia, serif',
  script: 'var(--font-mea), "Mea Culpa", cursive',
  sans: 'var(--font-montserrat), "Montserrat", sans-serif',
  deco: 'var(--font-cinzel-decorative), "Cinzel Decorative", serif',
  serif: 'var(--font-serif), "Playfair Display", serif',
  marcellus: 'var(--font-marcellus), "Marcellus", serif',
};

export const invitation = {
  bride: "Malithi",
  groom: "Malindu",
  initials: ["M", "M"] as const,
  // Hosts: the bride's parents, then the groom's
  parents: [
    "Mr. B.K. Maithree Priyawardhana Rodrigo & Mrs. H.M.D. Niranjala Darshani",
    "Mr. K. Pradeep Samantha & Mrs. A.A. Nilanthi Kumari Manike",
  ],
  // ISO date-time with Sri Lanka offset — drives the countdown & calendar links
  weddingStart: "2027-01-14T08:30:00+05:30",
  weddingEnd: "2027-01-14T10:30:00+05:30", // assumed end time, only used by "add to calendar"
  dateLong: "Thursday, 14 January 2027",
  dateShort: "14 . 01 . 2027",
  rsvpBy: "Kindly respond at your earliest convenience",
  maxGuests: 4,

  // Google Apps Script web app URL (ends in /exec). RSVPs and wishes are saved through it.
  // If this is empty or wrong, both forms show guests an error instead of sending.
  sheetUrl: "https://script.google.com/macros/s/AKfycbzFYLklOJvFVT52w7G6Bx4qh2eTfD2ZrUwTrWx1c3f0g-cAJ5Vy9vEqs2Iiy5jBrBVy/exec",

  // Photos (set to null to show the "Your photo" placeholder)
  heroPhoto: "/photos/hero.webp" as string | null,
  storyPhoto: "/photos/story.webp" as string | null,


  events: [
    { icon: "rings", title: "SACRAMENT OF HOLY MATRIMONY", time: "8:30 AM", place: "St. Nicholas Church – Bopitiya", detail: "" },
  ],

  dressCode: {
    title: "Formal / Traditional",
    text: "Sarees, osariyas and suits in soft sage, olive green, ivory or gold would be lovely.",
    palette: ["#4A6151", "#8FA58B", "#F8F3EA", "#D8BE84", "#C7A24B"],
  },

  venue: {
    name: "St. Nicholas Church",
    address: "Bopitiya, Sri Lanka",
  },

};
