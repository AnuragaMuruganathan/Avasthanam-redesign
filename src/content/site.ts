export const site = {
  name: "Avasthanam",
  tagline: "Awaken the Divine Within",
  url: "https://avasthanam.com",
  email: "info@avasthanam.com",
  phone: "+62 877 896 39325",
  phoneHref: "tel:+6287789639325",
  whatsapp: "https://wa.me/6287789639325",
  address: "Ubud, Bali, Indonesia 80571",
  hours: "Always open",
  registration: "IYS1181",
  social: [
    { label: "Instagram", href: "https://www.instagram.com/baliavasthanam" },
    { label: "YouTube", href: "https://www.youtube.com/channel/UCRlN8G_IIIlSLw7b1-O1Ihw" },
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61573024289776" },
  ],
  youtubePlaylist: "UURlN8G_IIIlSLw7b1-O1Ihw",
  offer: {
    lines: ["30% off Silent Vipassana Retreats", "10% off Yoga Teacher Training"],
    short: "30% off retreats · 10% off YTTC",
  },
} as const;

export function whatsappLink(message: string) {
  return `${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export type NavLink = { label: string; href: string; note?: string };
export type NavGroup = { label: string; href?: string; links: NavLink[] };

export const nav: NavGroup[] = [
  {
    label: "About",
    href: "/about-us",
    links: [
      { label: "Our story", href: "/about-us", note: "The meaning behind Avasthanam" },
      { label: "Teachers & guides", href: "/ourteachers", note: "Who you will practise with" },
      { label: "The 18 Siddhas", href: "/18-siddhas", note: "Our lineage" },
      { label: "Spiritual counselling", href: "/spiritual-counselling", note: "One-to-one guidance" },
      { label: "Affiliations", href: "/affiliations", note: "IYO registered school" },
      { label: "Journal", href: "/blog", note: "Articles and stories" },
      { label: "FAQs", href: "/faqs", note: "Before you arrive" },
    ],
  },
  {
    label: "Retreats",
    links: [
      { label: "Silent Vipassana Retreat", href: "/vipassana-retreat", note: "4, 7 or 10 days" },
      { label: "3-K Kundalini Workshop", href: "/3-k-kundalini-workshop-in-bali", note: "10 days" },
      { label: "Kundalini Retreat", href: "/kundalini-retreat", note: "Awakening and chakra work" },
      { label: "Spiritual Retreat", href: "/spiritual-retreat", note: "Meditation and breathwork" },
      { label: "Kriya Yoga Retreat", href: "/kriya-yoga-retreat", note: "Siddha Kriya practice" },
    ],
  },
  {
    label: "Teacher training",
    href: "/yttc",
    links: [
      { label: "Kundalini teacher training", href: "/kundalini-yoga-teacher-training", note: "100, 200 and 500 hours" },
      { label: "Hatha teacher training", href: "/yttc", note: "100, 200 and 300 hours" },
      { label: "Kriya Yoga Initiation", href: "/kriya-yoga-initiation", note: "48-day residential" },
    ],
  },
  { label: "Online classes", href: "/online-yoga-classes", links: [] },
];

export const footerLinks: NavLink[] = [
  { label: "About us", href: "/about-us" },
  { label: "Teachers", href: "/ourteachers" },
  { label: "Silent Vipassana Retreat", href: "/vipassana-retreat" },
  { label: "3-K Kundalini Workshop", href: "/3-k-kundalini-workshop-in-bali" },
  { label: "Spiritual Retreat", href: "/spiritual-retreat" },
  { label: "Kundalini YTTC", href: "/kundalini-yoga-teacher-training" },
  { label: "Hatha YTTC", href: "/yttc" },
  { label: "Journal", href: "/blog" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
];
