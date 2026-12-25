export type NavLink = { label: string; to: string };

export const mainNav: NavLink[] = [
  { label: "The mountain", to: "/mountain" },
  { label: "Ryokan", to: "/ryokan" },
  { label: "Onsen and dining", to: "/onsen" },
  { label: "Lift passes", to: "/lift-passes" },
  { label: "Journal", to: "/journal" },
];

/** Second list in the mobile menu */
export const moreNav: NavLink[] = [
  { label: "Snow report", to: "/snow-report" },
  { label: "Trail map", to: "/trail-map" },
  { label: "Ski school", to: "/ski-school" },
  { label: "Dining", to: "/dining" },
  { label: "Packages", to: "/packages" },
  { label: "Getting to Hakuba", to: "/getting-to-hakuba" },
  { label: "Our story", to: "/our-story" },
  { label: "Contact", to: "/contact" },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Mountain",
    links: [
      { label: "Snow report", to: "/snow-report" },
      { label: "Trail map", to: "/trail-map" },
      { label: "Lift passes", to: "/lift-passes" },
      { label: "Ski school", to: "/ski-school" },
    ],
  },
  {
    title: "Stay",
    links: [
      { label: "Rooms and suites", to: "/ryokan" },
      { label: "Onsen", to: "/onsen" },
      { label: "Dining", to: "/dining" },
      { label: "Packages", to: "/packages" },
    ],
  },
  {
    title: "Visit",
    links: [
      { label: "Getting to Hakuba", to: "/getting-to-hakuba" },
      { label: "Summer on the ridge", to: "/summer" },
      { label: "Journal", to: "/journal" },
      { label: "Contact", to: "/contact" },
    ],
  },
];

export const legalNav: NavLink[] = [
  { label: "Our story", to: "/our-story" },
  { label: "FAQ", to: "/faq" },
  { label: "Privacy", to: "/privacy" },
  { label: "Terms", to: "/terms" },
];

export const address = "Happo 5520, Hakuba Village, Kitaazumi District, Nagano 399-9301, Japan";
