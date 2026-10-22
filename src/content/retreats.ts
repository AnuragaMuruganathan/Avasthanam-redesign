import type { Batch, ProgramPage } from "./types";

/** Silent (Vipassana) retreat lengths, as named on the source page. */
export const batchLengths = [
  { days: 4, name: "Weekend Reset" },
  { days: 7, name: "Core Holistic Cleanse" },
  { days: 10, name: "Deep Himalayan Mastery" },
] as const;

/** Vipassana start dates 2026–2027 with the matching 4, 7 and 10-day end dates. */
export const batches: Batch[] = [
  { start: "2026-10-21", end4: "2026-10-24", end7: "2026-10-27", end10: "2026-10-30" },
  { start: "2026-11-12", end4: "2026-11-15", end7: "2026-11-18", end10: "2026-11-21" },
  { start: "2026-11-21", end4: "2026-11-24", end7: "2026-11-27", end10: "2026-11-30" },
  { start: "2026-12-12", end4: "2026-12-15", end7: "2026-12-18", end10: "2026-12-21" },
  { start: "2026-12-21", end4: "2026-12-24", end7: "2026-12-27", end10: "2026-12-30" },
  { start: "2027-01-12", end4: "2027-01-15", end7: "2027-01-18", end10: "2027-01-21" },
  { start: "2027-02-12", end4: "2027-02-15", end7: "2027-02-18", end10: "2027-02-21" },
  { start: "2027-03-12", end4: "2027-03-15", end7: "2027-03-18", end10: "2027-03-21" },
];

const kundaliniHero = {
  src: "/assets/images/home2/kr.webp",
  alt: "Two students meditating cross-legged in an open bamboo pavilion in Ubud",
  focus: "50% 45%",
};

const workshopHero = {
  src: "/assets/images/home2/f1.webp",
  alt: "Students in marigold garlands offering flowers around a sacred fire ritual",
  focus: "50% 40%",
};

const vipassanaHero = {
  src: "/assets/images/Slider2.webp",
  alt: "Students in seated meditation inside the bamboo shala in Ubud",
  focus: "50% 55%",
};

const spiritualHero = {
  src: "/assets/images/Slider1.webp",
  alt: "Students meditating on mats in an open-air shala surrounded by tropical greenery",
  focus: "40% 55%",
};

const kriyaHero = {
  src: "/assets/images/Slider3.webp",
  alt: "A teacher guiding a small group through practice in an open shala",
  focus: "50% 40%",
};

export const retreats: ProgramPage[] = [
  {
    slug: "kundalini-retreat",
    group: "retreat",
    seo: {
      title: "Kundalini Yoga Retreat Bali | Avasthanam",
      description:
        "Experience a Kundalini Yoga Retreat in Ubud, Bali. Explore Karma, Kriya and Kaya-kalpam, with our 10-day 3-K Kundalini workshop.",
    },
    title: "Kundalini Yoga Retreat",
    lede: "An immersive retreat in Ubud to awaken dormant Kundalini energy through pranayama, meditation and chakra alignment.",
    hero: kundaliniHero,
    facts: [
      { label: "Location", value: "Ubud, Bali" },
      { label: "Focus", value: "Kundalini awakening" },
      { label: "Practices", value: "Pranayama, meditation, energy healing" },
      { label: "Lineage", value: "18 Siddha Parampara" },
    ],
    sections: [
      {
        kind: "prose",
        heading: "What Kundalini awakening is",
        body: [
          "Kundalini is a divine energy lying dormant at the base of the spine.",
          "Awakened through meditation, yogic technique and pranayama, it rises through the chakras, bringing spiritual detox, chakra alignment and deep peace.",
        ],
      },
      {
        kind: "list",
        heading: "Key practices",
        style: "chips",
        items: [
          { title: "Kundalini energy healing" },
          { title: "Pranayama for Kundalini" },
          { title: "Chakra alignment" },
          { title: "Spiritual detox" },
          { title: "Meditation" },
          { title: "Breathwork" },
          { title: "Ancient rituals" },
        ],
      },
      {
        kind: "list",
        heading: "What you will gain",
        style: "rows",
        items: [
          { title: "Inner peace", text: "Deep spiritual awareness and a steady, quiet mind." },
          { title: "Chakra activation", text: "Kundalini energy healing that balances all seven chakras." },
          { title: "Mental clarity", text: "Clearer thinking and freedom from emotional blockages." },
          { title: "Higher consciousness", text: "A lived connection to enlightenment and higher awareness." },
          { title: "Powerful breathwork", text: "Pranayama techniques that cleanse and steady your energy." },
        ],
      },
      {
        kind: "list",
        heading: "Why Avasthanam",
        style: "split",
        items: [
          { title: "Authentic guidance", text: "An authentic Kundalini Yoga retreat guided by experienced teachers." },
          { title: "Serene setting", text: "A transformative experience amid the calm of Ubud, Bali." },
          { title: "Clear focus", text: "Enlightenment, spiritual detox and chakra healing at the centre of every day." },
        ],
        image: {
          src: "/assets/images/home2/Home1.webp",
          alt: "Retreat participants sitting with eyes closed and palms joined in prayer",
          focus: "50% 40%",
        },
      },
      {
        kind: "links",
        heading: "Go deeper",
        links: [
          {
            title: "3-K Kundalini Workshop",
            text: "10 days of Karma Yoga, Kriya Yoga and Kaya-kalpam.",
            href: "/3-k-kundalini-workshop-in-bali",
            image: workshopHero,
          },
          {
            title: "Kriya Yoga Retreat",
            text: "Master the breath to master the mind.",
            href: "/kriya-yoga-retreat",
            image: kriyaHero,
          },
          {
            title: "Silent Vipassana Retreat",
            text: "Four, seven or ten days of noble silence.",
            href: "/vipassana-retreat",
            image: vipassanaHero,
          },
        ],
      },
    ],
    card: {
      name: "Kundalini Retreat",
      format: "Residential retreat",
      length: "On enquiry",
      image: kundaliniHero,
    },
  },

  {
    slug: "3-k-kundalini-workshop-in-bali",
    group: "retreat",
    seo: {
      title: "10-Day 3-K Kundalini Yoga Workshop in Bali | Avasthanam",
      description:
        "Attend our 10-day Kundalini yoga workshop in Bali. Includes breathwork, yoga, kriya, and spiritual practices in Ubud. Enquire now.",
    },
    title: "3-K Kundalini Workshop",
    lede: "10 days in Ubud uniting Karma Yoga, Kriya Yoga and Kaya-kalpam, guided by Siddha Yogi Raj.",
    hero: workshopHero,
    facts: [
      { label: "Location", value: "Ubud, Bali" },
      { label: "Duration", value: "10 days" },
      { label: "Pillars", value: "Karma · Kriya · Kaya-kalpam" },
      { label: "Meals", value: "Sattvic, included" },
      { label: "Lineage", value: "Himalayan Siddhas" },
    ],
    sections: [
      {
        kind: "list",
        heading: "The three pillars",
        style: "rows",
        items: [
          { title: "Karma Yoga", text: "Selfless service and action without attachment to results, rooted in the Bhagavad Gita." },
          { title: "Kriya Yoga", text: "Kundalini kriyas, asanas and pranayama to awaken and channel inner energy." },
          { title: "Kaya-kalpam", text: "Rejuvenation and longevity through breath, diet, detox and physical practice." },
        ],
      },
      {
        kind: "list",
        heading: "Abhyasa: the practices",
        style: "chips",
        items: [
          { title: "Hatha Yoga" },
          { title: "Kundalini Asana" },
          { title: "Kundalini Kriya" },
          { title: "Yoga Nidra" },
          { title: "Kundalini philosophy" },
          { title: "Kaya-kalpam Yogam" },
          { title: "Karma Yogam" },
        ],
      },
      {
        kind: "list",
        heading: "Benefits",
        style: "rows",
        items: [
          { title: "Mental health", text: "Tools for anxiety, depression and sleep problems." },
          { title: "Spiritual growth", text: "A heightened sense of purpose, inner peace and awakening." },
          { title: "Physical health", text: "May help blood pressure, abdominal complaints and overall vitality." },
          { title: "Energy balance", text: "Chakras healed and balanced, blockages cleared from the energy channels." },
          { title: "Personal development", text: "More focus, confidence, strength and enthusiasm." },
          { title: "Emotional healing", text: "Release of held emotions and trauma, bringing calm." },
        ],
      },
      {
        kind: "schedule",
        heading: "Sample daily schedule",
        note: "Each day balances practice, meditation, study and reflection.",
        rows: [
          { time: "4:30 AM", activity: "Wake up" },
          { time: "5:30 – 6:30 AM", activity: "Self-observance and manifestation" },
          { time: "7:30 – 9:00 AM", activity: "Kundalini Kriya" },
          { time: "9:30 AM", activity: "Sattvic breakfast" },
          { time: "11:30 AM – 12:30 PM", activity: "Kundalini Asana" },
          { time: "1:30 PM", activity: "Lunch" },
          { time: "2:00 – 3:00 PM", activity: "Kundalini philosophy" },
          { time: "3:00 – 4:00 PM", activity: "Self-introspection through writing" },
          { time: "4:30 – 5:15 PM", activity: "Pooja and ritual" },
          { time: "5:45 – 7:00 PM", activity: "Meditation" },
          { time: "7:30 PM", activity: "Dinner" },
          { time: "8:30 PM", activity: "Lights off" },
        ],
      },
      {
        kind: "prose",
        heading: "Who can join",
        body: [
          "Open to all ages and backgrounds. No prior Kundalini experience is needed, only an openness to your inner world and a commitment to engage deeply.",
        ],
      },
      {
        kind: "list",
        heading: "What’s included",
        style: "split",
        items: [
          { title: "Sattvic food", text: "Pure, balanced meals that support practice." },
          { title: "Accommodation", text: "Comfortable lodging suited to an intensive workshop." },
          { title: "Guidance from a Himalayan master", text: "Personal counselling and guidance from an experienced Himalayan master." },
          { title: "Siddha rituals", text: "Traditional rituals of the Himalayan Siddhas lineage." },
          { title: "Physical and psychic practice", text: "Body work and inner development, practised together." },
          { title: "Natural setting", text: "A serene environment for rest and reflection." },
        ],
        image: {
          src: "/assets/images/home2/Home2.webp",
          alt: "Siddha Yogi Raj seated before a ceremonial fire, palms joined in blessing",
          focus: "50% 30%",
        },
      },
      {
        kind: "video",
        heading: "Inside the workshop",
        youtubeId: "UEYq12nMW-8",
      },
    ],
    card: {
      name: "3-K Kundalini Workshop",
      format: "Residential workshop",
      length: "10 days",
      image: workshopHero,
    },
  },

  {
    slug: "vipassana-retreat",
    group: "retreat",
    seo: {
      title: "Silent Retreat Bali | Vipassana Meditation | Avasthanam",
      description:
        "Join a silent Vipassana retreat in Bali. 4, 7 or 10-day Himalayan silent meditation with Kriya Yoga and introspective practice at Avasthanam, Ubud.",
    },
    title: "Silent Vipassana Retreat",
    lede: "Noble silence, breath observation and Kriya Yoga in Ubud: four, seven or ten days to turn your energy inward.",
    hero: vipassanaHero,
    facts: [
      { label: "Location", value: "Ubud, Bali" },
      { label: "Duration", value: "4, 7 or 10 days" },
      { label: "Format", value: "Residential · noble silence" },
      { label: "Daily practice", value: "5-hour contemplative core" },
      { label: "Meals", value: "Sattvic, included" },
    ],
    sections: [
      {
        kind: "prose",
        heading: "Healing through silence",
        body: [
          "Vipassana heals mind, body and soul through the discipline of noble silence. Away from daily demands, you turn your energy inward and quiet the mental chatter.",
          "For anyone carrying trauma, anxiety, exhaustion or physical tension, it offers a structured, compassionate path rooted in Himalayan practice.",
        ],
        image: {
          src: "/assets/images/home2/about2.webp",
          alt: "Students sitting together with hands joined in prayer",
          focus: "50% 35%",
        },
      },
      {
        kind: "list",
        heading: "Core practices",
        style: "chips",
        items: [
          { title: "Breath observation" },
          { title: "Hatha Yoga" },
          { title: "Pranayama" },
          { title: "Saya Purusham" },
          { title: "Guru Chintan" },
          { title: "Shavasana self-observation" },
          { title: "Sukshma Sharira" },
          { title: "Silent nature walk" },
          { title: "Sound healing" },
          { title: "Kriya Yoga sadhana" },
        ],
      },
      {
        kind: "list",
        heading: "Key benefits",
        style: "rows",
        items: [
          { title: "Calmer nervous system", text: "Relieves anxiety, depression, insomnia and nervous exhaustion." },
          { title: "Spiritual grounding", text: "Deepens self-inquiry and a sense of inner stability." },
          { title: "Physical balance", text: "Supports blood pressure management and digestive health." },
          { title: "Clear channels", text: "Clears energetic blockages in the nadis and chakras." },
          { title: "Mental vitality", text: "Sharper focus, confidence and inner peace." },
          { title: "Kundalini awareness", text: "Safe glimpses into traditional Kundalini energy awareness." },
        ],
      },
      {
        kind: "schedule",
        heading: "Daily sadhana routine",
        note: "A five-hour contemplative core, held in silence.",
        rows: [
          { time: "5:00 AM", activity: "Wake up, cleansing and preparation" },
          { time: "5:30 – 7:00 AM", activity: "Morning dhyaana: observing the natural breath" },
          { time: "7:00 – 8:00 AM", activity: "Hatha Yoga and pranayama" },
          { time: "8:00 – 9:00 AM", activity: "Sattvic breakfast in silence" },
          { time: "9:00 – 9:30 AM", activity: "Saya Purusham: shadow observation" }, // taste-skill-ignore (practice name)
          { time: "9:30 – 10:30 AM", activity: "Guru Chintan / Upasana" },
          { time: "10:30 – 11:30 AM", activity: "Shavasana self-observation" },
          { time: "11:30 AM – 1:00 PM", activity: "Lunch and rest" },
          { time: "1:00 – 2:00 PM", activity: "Sukshma Sharira: subtle body awareness" },
          { time: "2:00 – 3:00 PM", activity: "Mindful nature walk" },
          { time: "3:00 – 4:00 PM", activity: "Sound healing with singing bowls" },
          { time: "4:00 – 5:00 PM", activity: "Kriya Yoga sadhana" },
          { time: "5:30 – 6:30 PM", activity: "Dinner and mindful eating" },
          { time: "6:30 – 8:30 PM", activity: "Silence, reflection and rest" },
        ],
      },
      {
        kind: "batches",
        heading: "Upcoming batches",
      },
      {
        kind: "list",
        heading: "Code of conduct",
        style: "rows",
        items: [
          { title: "Noble silence", text: "Complete silence from the outside world for the whole retreat." },
          { title: "Digital detox", text: "Phones are put away; unplug fully from digital distractions." },
          { title: "White clothing", text: "Comfortable white attire for energetic purity." },
          { title: "Silent meals", text: "Sattvic meals are eaten in silence." },
        ],
      },
      {
        kind: "list",
        heading: "All-inclusive stay",
        style: "split",
        items: [
          { title: "Accommodation", text: "Your room for the full retreat." },
          { title: "Sattvic dining", text: "Fresh plant-based meals with healing herbs and mild spices." },
          { title: "Tuition and materials", text: "Every session and resource included." },
          { title: "Lineage guidance", text: "Facilitators trained in Rishikesh under Himalayan masters." },
        ],
        image: {
          src: "/assets/images/home2/Home3.webp",
          alt: "A teacher giving hands-on guidance to students during meditation",
          focus: "50% 35%",
        },
      },
    ],
    card: {
      name: "Silent Vipassana Retreat",
      format: "Residential · noble silence",
      length: "4 · 7 · 10 days",
      image: vipassanaHero,
    },
  },

  {
    slug: "spiritual-retreat",
    group: "retreat",
    seo: {
      title: "Spiritual Retreat Bali | Kriya & Meditation at Avasthanam",
      description:
        "Deepen your practice in Bali with spiritual retreats, kriya yoga, meditation, breathwork, and inner healing at Avasthanam.",
    },
    title: "Spiritual Retreat in Bali",
    lede: "A sacred space in Ubud to heal, reconnect and awaken Kundalini through Kriya Yoga, meditation and breathwork.",
    hero: spiritualHero,
    facts: [
      { label: "Location", value: "Ubud, Bali" },
      { label: "Focus", value: "Kundalini awakening" },
      { label: "Practices", value: "Kriya Yoga, meditation, breathwork" },
      { label: "Group size", value: "Intentionally limited" },
    ],
    sections: [
      {
        kind: "prose",
        heading: "More than a holiday",
        body: [
          "A spiritual retreat is an immersive journey of self-discovery. Stepping away from everyday distractions makes room for genuine healing and awakening.",
          "Ours centres on Kundalini awakening through Kriya Yoga, meditation, breathwork and spiritual healing, amid Bali’s lush, deeply spiritual landscape.",
        ],
      },
      {
        kind: "list",
        heading: "Our focus",
        style: "chips",
        items: [
          { title: "Kundalini awakening" },
          { title: "Kriya Yoga" },
          { title: "Pranayama" },
          { title: "Meditation" },
          { title: "Chakra balancing" },
          { title: "Energy healing" },
          { title: "Spiritual detox" },
        ],
      },
      {
        kind: "list",
        heading: "Benefits",
        style: "rows",
        items: [
          { title: "Spiritual transformation", text: "Profound shifts in how you see yourself and the world." },
          { title: "Physical health", text: "Kundalini Yoga and pranayama improve vitality and flexibility." },
          { title: "Mental clarity", text: "Less stress, sharper focus and a clearer mind." },
          { title: "Emotional healing", text: "Release past trauma and build emotional resilience." },
          { title: "Chakra balancing", text: "Aligned chakras for health and spiritual well-being." },
        ],
      },
      {
        kind: "schedule",
        heading: "A day on retreat",
        note: "Structured yet flexible.",
        rows: [
          { activity: "Morning meditation and breathwork" },
          { activity: "Kundalini Yoga session" },
          { activity: "Energy healing workshop" },
          { activity: "Spiritual discussion and teaching" },
          { activity: "Evening reflection and meditation" },
        ],
      },
      {
        kind: "list",
        heading: "Preparing for your retreat",
        style: "split",
        intro: "A few simple steps in the weeks before you arrive help you settle in from the first day.",
        items: [
          { title: "Set clear intentions", text: "Reflect on what you hope to receive from the retreat." },
          { title: "Prepare body and mind", text: "Begin gentle yoga and meditation before you arrive." },
          { title: "Eat lightly", text: "A healthy, detoxifying diet in the weeks before helps." },
          { title: "Pack mindfully", text: "Comfortable practice clothing and a journal for insights." },
        ],
        image: {
          src: "/assets/images/home2/contactus.webp",
          alt: "A teacher offering a blessing to a student during a ceremony",
          focus: "50% 40%",
        },
      },
      {
        kind: "testimonials",
        items: [
          {
            quote:
              "Attending the spiritual retreat at Avasthanam transformed my life. Kundalini Yoga sessions opened my heart and mind.",
            name: "Sarah M.",
          },
          {
            quote:
              "The spiritual detox and energy healing techniques brought clarity, peace, and a profound sense of balance back into my life.",
            name: "Mark D.",
          },
        ],
      },
      {
        kind: "video",
        heading: "Watch the retreat",
        youtubeId: "rwHxGExpyTY",
      },
    ],
    card: {
      name: "Spiritual Retreat",
      format: "Residential retreat · small group",
      length: "On enquiry",
      image: spiritualHero,
    },
  },

  {
    slug: "kriya-yoga-retreat",
    group: "retreat",
    seo: {
      title: "Kriya Yoga Retreat in Bali, Indonesia | Avasthanam Ubud",
      description:
        "Kriya Yoga Retreat in Ubud, Bali: daily kriya, breathwork, meditation and nature at Avasthanam, a retreat yoga center for spiritual growth.",
    },
    title: "Kriya Yoga Retreat",
    lede: "Master the breath to master the mind: an immersive Kriya Yoga retreat in Ubud for beginners and seasoned practitioners.",
    hero: kriyaHero,
    facts: [
      { label: "Location", value: "Ubud, Bali" },
      { label: "Level", value: "Beginners to seasoned practitioners" },
      { label: "Practices", value: "Kriya, pranayama, asana, meditation" },
      { label: "Lineage", value: "Authentic Kriya Yoga lineage" },
    ],
    sections: [
      {
        kind: "prose",
        heading: "What is Kriya Yoga?",
        body: [
          "Kriya Yoga is an ancient, powerful meditation technique that accelerates spiritual growth. Simple and effective, it is open to everyone, whatever their background.",
          "“Kriya” unites action and divinity: any everyday act becomes sacred when performed with mindfulness and devotion.",
        ],
      },
      {
        kind: "quote",
        text: "Controlling the breath is the key to controlling the mind. Mastery of breath is mastery of oneself.",
      },
      {
        kind: "list",
        heading: "What makes it unique",
        style: "split",
        items: [
          { title: "Experienced teachers", text: "Seasoned yogis rooted in the authentic Kriya lineage, with personal attention." },
          { title: "Holistic approach", text: "Breathwork, meditation and postures woven into one balanced practice." },
          { title: "Supportive environment", text: "A nurturing setting for deep relaxation, healing and inner change." },
          { title: "All levels welcome", text: "Foundational techniques alongside advanced meditation." },
        ],
        image: {
          src: "/assets/images/home2/Home3.webp",
          alt: "A teacher giving hands-on guidance to students during meditation",
          focus: "50% 35%",
        },
      },
      {
        kind: "list",
        heading: "Benefits",
        style: "rows",
        items: [
          { title: "Mindfulness", text: "Greater awareness and presence in everyday life." },
          { title: "Less stress", text: "Breathing and meditation soothe mental tension and anxiety." },
          { title: "Energy and vitality", text: "Regular practice boosts energy and physical health." },
          { title: "Spiritual insight", text: "Deeper inner wisdom and self-awareness." },
          { title: "Emotional healing", text: "Releases blockages, making room for joy, peace and compassion." },
        ],
      },
      {
        kind: "schedule",
        heading: "A day on retreat",
        note: "Structured yet flexible.",
        rows: [
          { activity: "Morning meditation and Kriya practice" },
          { activity: "Breathwork and pranayama" },
          { activity: "Yoga asanas" },
          { activity: "Spiritual discourse on Kriya philosophy" },
          { activity: "Evening meditation" },
        ],
      },
      {
        kind: "list",
        heading: "Before you arrive",
        style: "chips",
        items: [
          { title: "Set your intentions" },
          { title: "Practise basic meditation" },
          { title: "Eat mindfully" },
          { title: "Keep gentle exercise" },
          { title: "Comfortable practice clothing" },
          { title: "A journal" },
          { title: "Spiritual texts you love" },
        ],
      },
      {
        kind: "testimonials",
        items: [
          {
            quote:
              "My experience at the Kriya Yoga Retreat at Avasthanam was profoundly healing. It brought immense peace and clarity to my life.",
            name: "Emma R.",
          },
          {
            quote:
              "The teachings and meditations were powerful and deeply transformative. This Kriya Yoga Retreat completely changed my outlook on life.",
            name: "Daniel P.",
          },
        ],
      },
    ],
    card: {
      name: "Kriya Yoga Retreat",
      format: "Residential retreat",
      length: "On enquiry",
      image: kriyaHero,
    },
  },
];
