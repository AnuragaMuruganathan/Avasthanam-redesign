import type { ArticleBlock, Faq, Img, Item, Section, Teacher, Testimonial } from "./types";

// Content for the standalone pages: about, teachers, counselling, FAQ, contact, affiliations and legal.
// Condensed from the live avasthanam.com pages; facts are only those the source pages state.

export type Seo = { title: string; description: string };
export type PageIntro = { seo: Seo; title: string; lede: string };
export type Stat = { value: string; label: string };
export type Rating = { platform: string; score: string; reviews: string };
export type LegalPage = { seo: Seo; title: string; blocks: ArticleBlock[] };

/* ------------------------------------------------------------------ About */

export const about: PageIntro & {
  hero: Img;
  meaning: string;
  mission: string;
  vision: string;
  story: { heading: string; body: string[]; quote: string };
  symbolism: Item[];
  whomWeHelp: Item[];
  founder: {
    name: string;
    role: string;
    image: Img;
    bio: string[];
    points: Item[];
    stats: Stat[];
  };
  testimonials: Testimonial[];
  videoId: string;
} = {
  seo: {
    title: "About Avasthanam Bali | Story, Logo & Yoga Lineage",
    description:
      "The story behind Avasthanam Yoga Retreat Center in Ubud, Bali: our mission, vision, 12-petalled logo symbolism and Himalayan yoga lineage.",
  },
  title: "About Avasthanam",
  lede: "An inner journey in Ubud, Bali: from seeking outside oneself to becoming established in one’s own true nature.",
  hero: {
    src: "/assets/images/home2/about2.webp",
    alt: "Students seated with hands in prayer during a group practice",
    focus: "50% 35%",
  },
  meaning:
    "Avasthanam means resting, abiding or becoming established. In Patanjali’s Yoga Sutras (1.3) it names the state in which the Seer abides in its own true nature.",
  mission:
    "To help people realise their highest potential through yoga, meditation and holistic wellness, in a nurturing space guided by the Himalayan lineage.",
  vision:
    "A global community of people connected with themselves and with nature, living in balance of mind, body and soul.",
  story: {
    heading: "The story behind Avasthanam",
    body: [
      "Avasthanam was envisioned as a place where ancient yogic traditions become a living experience rather than intellectual knowledge.",
      "Through yoga, Kriya Yoga, meditation, self-inquiry and daily sadhana, practitioners explore the link between body, breath, mind and consciousness.",
    ],
    quote: "The journey is not about becoming someone else. It is about discovering what is already present within.",
  },
  symbolism: [
    { title: "12-petalled lotus", text: "The Anahata, or heart chakra: inner awakening and the unfolding of deeper knowledge." },
    { title: "Seated yogi", text: "The seeker at the centre, turning inward through yoga, meditation and kriya." },
    { title: "Infinity", text: "Infinite knowledge, the infinite universe and the limitless possibilities within oneself." },
    { title: "Heart centre", text: "Where inner and outer worlds meet, and awareness expands beyond the self." },
  ],
  whomWeHelp: [
    { title: "Anxiety and depression", text: "A supportive environment for healing and personal growth." },
    { title: "Sleep disorders", text: "Practice and routine that help restore rest." },
    { title: "Physical imbalances", text: "Consistent practice that can ease high or low blood pressure and abdominal imbalances." },
    { title: "Energy blockages", text: "Vipassana practice that works on the chakras, breath and energy channels." },
    { title: "Kundalini seekers", text: "Glimpses of awakening that build focus, confidence, vigour and enthusiasm." },
  ],
  founder: {
    name: "Siddha Yogi Raj",
    role: "Yogi and philosopher, 18 Siddha Parampara",
    image: {
      src: "/assets/images/home2/guruji1new.webp",
      alt: "Siddha Yogi Raj smiling, seated outdoors",
      focus: "50% 30%",
    },
    bio: [
      "Siddha Yogi Raj began his spiritual journey at the age of 11. A natural pull toward meditation and yoga grew into a lifelong path of sadhana, self-discipline and inner exploration.",
      "He follows the 18 Siddha Parampara and received Diksha in the lineage of Siddha Karuvurar. He teaches yoga as lived experience: the subtle link between breath, energy, mind and awareness.",
    ],
    points: [
      { title: "Authentic tradition", text: "Classic yogic philosophy, RYT 500 certification and 10+ years of teaching worldwide." },
      { title: "Proven transformation", text: "Holistic programmes for 900+ clients, with a 95% satisfaction rate." },
      { title: "Integrative health", text: "Yoga joined with nutrition, breathwork and self-care, alongside therapists and fitness professionals." },
      { title: "Immersive retreats", text: "Specialised retreats, mindfulness workshops and deep-dive sessions focused on long-term vitality." },
    ],
    stats: [
      { value: "RYT 500", label: "Certified yoga teacher" },
      { value: "10+", label: "Years teaching" },
      { value: "900+", label: "Practitioners guided" },
      { value: "95%", label: "Satisfaction rate" },
    ],
  },
  testimonials: [
    {
      quote:
        "The 10-day Kundalini Retreat was life-changing. The teaching and the yoga sessions guided me to a deep inner transformation. I left renewed, peaceful and connected to my higher self.",
      name: "Clarice Turner",
    },
    {
      quote:
        "The Vipassana Retreat was deeply meditative. The tranquil setting and expert guidance brought a new level of mindfulness. I left centred, refreshed and closer to my true self.",
      name: "Brian Moten",
    },
  ],
  videoId: "z1mpSrE2M2Y",
};

/* ------------------------------------------------------------ Home extras */

export const homeTestimonials: Testimonial[] = [
  {
    quote:
      "My time at Avasthanam was truly transformative. The peaceful environment and dedicated instructors made it an unforgettable journey.",
    name: "Sarah Jenkins",
    place: "London, UK",
  },
  {
    quote:
      "An incredible meditation retreat. The program structure provided deep relaxation and mental clarity that I still carry with me daily.",
    name: "Michael Chen",
    place: "California, USA",
  },
  {
    quote:
      "Authentic teachings, nourishing food, and a wonderfully warm community. Highly recommend Avasthanam to anyone seeking balance.",
    name: "Elena Rostova",
    place: "Berlin, Germany",
  },
];

export const ratings: Rating[] = [
  { platform: "Tripadvisor", score: "5.0", reviews: "120+" },
  { platform: "Google", score: "4.9", reviews: "250+" },
  { platform: "BookYogaRetreats", score: "5.0", reviews: "85" },
  { platform: "BookMeditation", score: "4.9", reviews: "40" },
  { platform: "BookRetreats", score: "5.0", reviews: "95" },
];

export const founderQuote =
  "Rooted in the wisdom of the 18 Siddhas, the journey continues from practice to presence, from knowledge to experience, and from seeking to inner realisation.";

/* --------------------------------------------------------------- Teachers */

export const teachersPage: PageIntro = {
  seo: {
    title: "Our Teachers & Guides | Avasthanam Bali",
    description:
      "Meet the teachers and guides at Avasthanam Bali who bring practice, culture, discipline and lived experience into your yoga journey.",
  },
  title: "Teachers & guides",
  lede: "The people who bring practice, culture, discipline and lived experience into the Avasthanam yoga journey.",
};

export const teachers: Teacher[] = [
  {
    name: "Desak",
    role: "Yoga teacher, Balinese tradition",
    image: { src: "/assets/images/teachers/desak.webp", alt: "Portrait of Desak, yoga teacher at Avasthanam" },
    bio: [
      "Raised in a traditional Balinese family, Desak grew up with culture, spirituality and ancestral wisdom as part of daily life. Learning early that discipline comes from patient, consistent practice led her to yoga.",
      "For her, yoga is a daily discipline that brings body, breath, mind and spirit into harmony, and she uses Balinese wisdom to bridge ancient practice with modern life.",
    ],
    approach: [
      "Tradition with simplicity",
      "Practice over theory",
      "Discipline with compassion",
      "Connection to culture",
      "Yoga as a lifestyle",
    ],
    quote:
      "Yoga, for me, is not about becoming someone else. It is about returning to ourselves—one practice, one breath, and one day at a time.",
  },
  {
    name: "Latif Soemosoediro",
    role: "Yoga practitioner & teacher",
    image: { src: "/assets/images/teachers/latif.webp", alt: "Portrait of Latif Soemosoediro, yoga teacher at Avasthanam" },
    bio: [
      "Latif’s philosophy is simple: show up, breathe, practise, and let the journey unfold with patience. His own practice is rooted in discipline, presence and an open heart.",
      "He sees yoga not as competition or perfect postures but as a deeper connection with body, breath and mind, and teaches in a warm, approachable way.",
    ],
    approach: [
      "Mindful movement",
      "Breath awareness",
      "Patience",
      "Discipline",
      "Self-awareness",
      "Accessible yoga",
    ],
    quote: "Come to the mat with patience, practise with discipline, and leave with a more open heart.",
  },
];

/* ------------------------------------------------------------ Counselling */

export const counselling: PageIntro & { hero: Img; sections: Section[] } = {
  seo: {
    title: "Spiritual Counselling & Cosmic Healing in Bali | Avasthanam",
    description:
      "Spiritual Counselling and Cosmic Healing at Avasthanam in Ubud, Bali, guided by Siddha Yogi Raj through Diksha initiation and Siddha lineage wisdom.",
  },
  title: "Spiritual counselling",
  lede: "One-to-one guidance with Siddha Yogi Raj in Ubud, rooted in Diksha and the lineage of Siddha Karuvurar.",
  hero: {
    src: "/assets/images/home2/spiritualcounselling.webp",
    alt: "Siddha Yogi Raj seated in meditation in the counselling room at Avasthanam",
    focus: "50% 60%",
  },
  sections: [
    {
      kind: "prose",
      heading: "What spiritual counselling is",
      body: [
        "Spiritual means knowing your true identity: the Atman, the awareness that lies beyond your roles, work, family and passing emotions.",
        "Conventional education prepares us for material survival. Spiritual counselling addresses what it leaves out: inner peace, morality and lasting fulfilment.",
      ],
    },
    {
      kind: "list",
      heading: "Core benefits",
      style: "rows",
      items: [
        { title: "Self-realisation", text: "Reconnect with your Atman to clarify your life purpose and path." },
        { title: "Inner peace", text: "Resolve inner conflict, stress and anxiety at their root." },
        { title: "Moral and ethical growth", text: "Develop a strong spiritual compass for harmonious living." },
        { title: "Yogic wisdom, applied", text: "Practical tools for mindfulness and clarity in everyday situations." },
        { title: "Enhanced awareness", text: "Heightened mindfulness of thoughts, emotions and actions." },
      ],
    },
    {
      kind: "list",
      heading: "How to book",
      style: "rows",
      items: [
        { title: "Contact the studio", text: "Reach our Ubud centre to check session availability." },
        { title: "Make an appointment", text: "Send an enquiry or schedule your session through the contact page." },
        { title: "Personal consultation", text: "Share your goals or areas of inner struggle at the first session." },
        { title: "Combine with a retreat", text: "Pair counselling with a Kundalini retreat or silent meditation workshop." },
      ],
    },
    {
      kind: "prose",
      heading: "Initiation and the master",
      body: [
        "Diksha, or initiation, is a direct transmission of spiritual energy and wisdom from a self-realised master. It gives the inner stability to live higher wisdom day to day.",
        "Yogi Raj received Diksha in the lineage of Siddha Karuvurar, and guides each seeker safely through the subtle stages of awakening.",
      ],
    },
    {
      kind: "prose",
      heading: "The 18 Siddhas legacy",
      body: [
        "The 18 Siddhas of the Tamil Siddha tradition hold an ancient body of knowledge on enlightenment, yoga and healing. Siddha Karuvurar shaped its science of initiation and cosmic healing.",
        "Sessions draw on this lineage to explore deeper states of consciousness, clear karmic blockages and bring timeless principles into daily life.",
      ],
    },
    {
      kind: "download",
      heading: "25 best yoga tips",
      text: "A free guide to support your daily practice.",
      href: "/assets/images/blog/25_Best_Yoga_Tips_avasthanam.pdf",
      label: "Download the PDF",
    },
  ],
};

/* -------------------------------------------------------------------- FAQ */

export const faqPage: PageIntro = {
  seo: {
    title: "FAQs | Yoga Teacher Training & Retreats Bali | Avasthanam",
    description:
      "Answers about Yoga Teacher Training (YTTC), Kundalini Yoga, silent retreats, food, accommodation and travel at Avasthanam in Ubud, Bali.",
  },
  title: "Frequently asked questions",
  lede: "Courses, retreats, food, rooms and travel: what people most often ask before joining us in Ubud.",
};

export const faqs: Faq[] = [
  // General & courses
  {
    topic: "General & courses",
    q: "What is Avasthanam?",
    a: "A yoga and spiritual learning space in Bali offering Kundalini Yoga Teacher Training, meditation courses, retreats and traditional practices: asana, pranayama, meditation, mantra, kriya, philosophy and self-awareness.",
  },
  {
    topic: "General & courses",
    q: "Where are the courses held?",
    a: "In Ubud, Bali, Indonesia, in an immersive setting for yoga practice, meditation, self-exploration and teacher training.",
  },
  {
    topic: "General & courses",
    q: "Are the teacher training courses certified?",
    a: "Yes. Our YTTC programmes (100, 200, 300 and 500-hour) are certified through the International Yoga Organisation (IYO). On completion you receive an internationally recognised certificate.",
  },
  {
    topic: "General & courses",
    q: "Who can join the teacher training?",
    a: "Yoga practitioners, aspiring teachers, meditators, spiritual seekers and anyone who wants to deepen their understanding of Kundalini Yoga and traditional yogic practice.",
  },
  {
    topic: "General & courses",
    q: "Do I need prior experience?",
    a: "Not for the 100-hour and 200-hour courses, which welcome beginners. Advanced trainings may recommend previous practice; we can guide you to the right programme for your level.",
  },
  {
    topic: "General & courses",
    q: "What is the difference between the 100-hour and 200-hour YTTC?",
    a: "The 100-hour course is an introductory foundation, for personal development or limited time. The 200-hour course is a complete foundational certification that qualifies you to teach yoga professionally.",
  },
  {
    topic: "General & courses",
    q: "Do you offer a 200-hour Kundalini Yoga Teacher Training?",
    a: "Yes. It builds a strong foundation in Kundalini Yoga, meditation, pranayama, kriya, philosophy, anatomy, teaching methodology, sequencing and practicum.",
  },
  {
    topic: "General & courses",
    q: "Do you offer a 300-hour Kundalini Yoga Teacher Training?",
    a: "Not in Kundalini: our Kundalini YTTC runs at 100, 200 and 500 hours. For 300 hours, see the 300-Hour Hatha YTTC, which follows a 200-hour training.",
  },
  {
    topic: "General & courses",
    q: "What is the difference between 200-hour and 300-hour training?",
    a: "A 200-hour training establishes a foundation in practice and teaching. A 300-hour training is for deeper, more advanced study. The right choice depends on your previous training and goals.",
  },
  {
    topic: "General & courses",
    q: "What will I learn in teacher training?",
    a: "Asana, pranayama, meditation, mantra, kriya, chakras, nadis, yoga philosophy, anatomy, teaching methodology, sequencing and practical teaching skills, along with personal discipline and self-awareness.",
  },
  {
    topic: "General & courses",
    q: "Can I become a yoga teacher after the training?",
    a: "The programmes build the knowledge and skills to teach. Registration with external yoga organisations depends on the programme and on each organisation’s requirements.",
  },
  {
    topic: "General & courses",
    q: "Do I receive a certificate?",
    a: "Yes, once you meet the programme’s requirements. Certification depends on the course, its duration, attendance, assessment and completion.",
  },
  {
    topic: "General & courses",
    q: "How do I apply?",
    a: "Contact us for upcoming dates, fees, accommodation, curriculum, eligibility and registration. Please confirm all course details before making travel arrangements.",
  },

  // Kundalini & practice
  {
    topic: "Kundalini & practice",
    q: "What is Kundalini Yoga?",
    a: "A yogic approach using asana, pranayama, meditation, mantra, concentration and kriya to cultivate awareness, discipline and an understanding of how body, breath, mind and consciousness relate.",
  },
  {
    topic: "Kundalini & practice",
    q: "What is Kriya Yoga in your programmes?",
    a: "Systematic practices that cultivate awareness, concentration, breath regulation and inner discipline, including traditional approaches to breath, mantra, meditation and yogic purification.",
  },
  {
    topic: "Kundalini & practice",
    q: "Do you teach meditation?",
    a: "Yes. Meditation is central to every programme: breath awareness, concentration, mindfulness, mantra meditation and chakra-focused practice, depending on the course.",
  },
  {
    topic: "Kundalini & practice",
    q: "Which yoga styles are included?",
    a: "Depending on the course: Kundalini Yoga, Hatha Yoga, meditation, pranayama, Kriya practices, mantra and traditional yoga philosophy.",
  },
  {
    topic: "Kundalini & practice",
    q: "Do you focus on traditional practices?",
    a: "Yes. Traditional concepts such as chakras, nadis, kriya, mantra and yogic discipline are taught alongside structured, modern teacher-training methods.",
  },
  {
    topic: "Kundalini & practice",
    q: "What makes Avasthanam different from a regular yoga course?",
    a: "We treat yoga as a practice of body, breath, mind and awareness, integrating asana, pranayama, meditation, mantra, kriya, philosophy, self-inquiry and teaching methodology.",
  },

  // Retreats & lifestyle
  {
    topic: "Retreats & lifestyle",
    q: "Can I join a yoga retreat in Bali?",
    a: "Yes. We run immersive yoga and meditation retreats that may include yoga, meditation, pranayama, breathwork, self-reflection and traditional yogic learning.",
  },
  {
    topic: "Retreats & lifestyle",
    q: "What should I expect on a silent Vipassana retreat?",
    a: "Complete mental detox and inner stillness. You observe noble silence, disconnect from devices and follow daily guided meditation, gentle pranayama and introspective nature walks.",
  },
  {
    topic: "Retreats & lifestyle",
    q: "Are excursions included?",
    a: "Yes, depending on programme length: sacred Balinese water temples (Melukat purification ceremony), rice terraces and local spiritual sites in Ubud.",
  },
  {
    topic: "Retreats & lifestyle",
    q: "Why choose Bali for teacher training?",
    a: "Bali combines a strong international wellness community with a natural setting suited to yoga, meditation, retreat and personal reflection.",
  },

  // Food & accommodation
  {
    topic: "Food & accommodation",
    q: "What food is served?",
    a: "Three freshly cooked vegetarian and vegan meals a day, made with organic, locally sourced ingredients and balanced to support practice, digestion and energy.",
  },
  {
    topic: "Food & accommodation",
    q: "Can you accommodate dietary restrictions?",
    a: "Yes: gluten-free, dairy-free, nut-free or specific allergies. Please tell us in advance on your enrolment form.",
  },
  {
    topic: "Food & accommodation",
    q: "What rooms are available?",
    a: "Private suites and twin-shared rooms with comfortable bedding, private bathrooms, hot water and views of lush nature.",
  },

  // Travel & logistics
  {
    topic: "Travel & logistics",
    q: "How do I get to Avasthanam from the airport?",
    a: "Fly into Ngurah Rai International Airport (DPS) in Denpasar. We provide complimentary airport pick-up for all course and retreat participants.",
  },
  {
    topic: "Travel & logistics",
    q: "What visa do I need for Bali?",
    a: "Most travellers can get a 30-day Visa on Arrival at the airport or online (e-VoA), extendable once by 30 days. For longer stays, a B21A tourist visa is recommended.",
  },
  {
    topic: "Travel & logistics",
    q: "Can international students join?",
    a: "Yes. Students from many countries join our programmes. Please confirm course details, accommodation, travel and participation requirements before booking.",
  },
  {
    topic: "Travel & logistics",
    q: "What should I bring?",
    a: "Comfortable yoga clothing, toiletries, a reusable water bottle, a notebook and any personal yoga or meditation equipment you prefer. We send a detailed packing list before the course.",
  },
];

/* ---------------------------------------------------------------- Contact */

export const contact: PageIntro & { image: Img; mapEmbed: string } = {
  seo: {
    title: "Contact Us | Avasthanam Yoga Retreats Bali",
    description:
      "Contact Avasthanam in Ubud, Bali about 100hr/200hr Kundalini Yoga Teacher Training, silent Vipassana retreats and spiritual counselling.",
  },
  title: "Contact us",
  lede: "Your spiritual journey is unique, and you don’t have to walk it alone. We’re here whenever you’re ready to connect.",
  image: {
    src: "/assets/images/home2/contactus.webp",
    alt: "A teacher offering a blessing to a student during a ceremony",
    focus: "50% 40%",
  },
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31568.269074367574!2d115.2454398070823!3d-8.496110608897899!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x25060faeacd6857f%3A0xa7d69a815d9245fd!2sAvasthanam%20%7C%20Best%20Yoga%20Retreats%20In%20Bali%20Indonesia!5e0!3m2!1sen!2sin!4v1751100263510!5m2!1sen!2sin",
};

/* ----------------------------------------------------------- Affiliations */

export const affiliationsPage: PageIntro & {
  registration: { label: string; value: string }[];
  certificates: Img[];
  sections: Section[];
} = {
  seo: {
    title: "Affiliations & IYS® Registration | Avasthanam Bali",
    description:
      "Avasthanam’s registration as an IYS® International Yoga School with the International Yoga Organisation (IYO): certificate and IYT® pathways.",
  },
  title: "Affiliations & recognition",
  lede: "Avasthanam is registered as an IYS® International Yoga School by the International Yoga Organisation (IYO).",
  registration: [
    { label: "Certifying organisation", value: "International Yoga Organisation (IYO)" },
    { label: "School designation", value: "IYS® International Yoga School" },
    { label: "Registration number", value: "IYS1181" },
    { label: "Issued", value: "12 December 2025" },
    { label: "Valid until", value: "12 December 2030" },
    { label: "Referenced courses", value: "IYT® courses (International Yoga Teacher)" },
  ],
  certificates: [
    { src: "/assets/images/Certifications/Certificate1.webp", alt: "IYS® registration certificate for Avasthanam, no. IYS1181" },
    { src: "/assets/images/affiliations/iyo-certificate.webp", alt: "International Yoga Organisation certificate" },
    { src: "/assets/images/affiliations/iyo-school-certificate.webp", alt: "IYO registered school certificate" },
    { src: "/assets/images/Certifications/IYT3.webp", alt: "IYS® International Yoga School emblem" },
    { src: "/assets/images/Certifications/IYT4.webp", alt: "IYO registration record" },
  ],
  sections: [
    {
      kind: "prose",
      heading: "What registration means",
      body: [
        "The International Yoga Organisation (IYO) has formally recognised Avasthanam as an IYS® International Yoga School, registration no. IYS1181, valid from 12 December 2025 to 12 December 2030.",
        "As a registered school we are authorised to run certified IYT® teacher training courses and specialised workshops that follow international guidelines.",
      ],
      image: { src: "/assets/images/Certifications/Certificate1.webp", alt: "IYS® registration certificate for Avasthanam, no. IYS1181" },
    },
    {
      kind: "list",
      heading: "A commitment to education",
      style: "rows",
      intro: "Recognition is not a badge to display. It is a promise to create a place where students can:",
      items: [
        { title: "Learn", text: "Understand the foundations and philosophy behind yoga." },
        { title: "Practise", text: "Develop a consistent and conscious personal practice." },
        { title: "Experience", text: "Explore different dimensions and traditions of yoga." },
        { title: "Teach", text: "Gain the confidence and understanding to share yoga responsibly." },
        { title: "Transform", text: "Carry the lessons of yoga beyond the classroom into daily life." },
      ],
    },
    {
      kind: "list",
      heading: "Recognised yoga styles",
      style: "rows",
      items: [
        { title: "Ashtanga Yoga", text: "Discipline, strength, awareness and consistency." },
        { title: "Hatha Yoga", text: "Traditional postures, breath, alignment and movement." },
        { title: "Kundalini Yoga", text: "Energetic awareness, meditation, breath and inner exploration." },
        { title: "Vinyasa Yoga", text: "The dynamic relationship between breath and movement." },
        { title: "Iyengar Yoga", text: "Precision, alignment, stability and mindful engagement." },
        { title: "Yin Yoga", text: "Stillness, patience and deeper physical awareness." },
        { title: "Jivamukti Yoga", text: "Movement, philosophy, awareness and conscious living." },
        { title: "Restorative Yoga", text: "Relaxation, recovery and deep presence." },
        { title: "Prenatal & postnatal", text: "Specialised approaches for important stages of motherhood." },
        { title: "Meditation & Kriya", text: "Concentration, inner stillness, breath control and observation." },
      ],
    },
  ],
};

/* ------------------------------------------------------------------ Legal */

export const legal: { terms: LegalPage; privacy: LegalPage } = {
  terms: {
    seo: {
      title: "Terms and Conditions | Avasthanam Yoga Retreat Bali",
      description:
        "Payment, cancellation, conduct, meals, health and refund terms for yoga teacher training and retreats at Avasthanam in Ubud, Bali.",
    },
    title: "Terms and conditions",
    blocks: [
      { p: "General information, terms and conditions of Avasthanam, Bali." },

      { h: "Payment" },
      {
        ul: [
          "Once you make the transfer, please send us the payment receipt so we can confirm and keep track of your payment.",
          "If you cannot pay by bank transfer, we can send a payment link to your email address. Please contact us for details.",
          "To book your seat in a Yoga Teacher Training or short-term retreat programme, the fee has to be paid. Seats are booked in the order payments are received (first come, first served).",
          "All transaction fees are covered by the student/applicant, including fees taken by PayPal, Western Union, banks, etc.",
          "We will move your seat to another date only for unavoidable reasons. The amount paid can be used for any future course with us within one year from the date of booking.",
        ],
      },

      { h: "Cancellation policy" },
      {
        ul: [
          "The course fee, including any initial deposit, is strictly non-refundable and non-transferable. If you must cancel for unavoidable reasons, the booking amount can be used for any future course with us within one year from the date of booking.",
          "To reschedule, you must inform us at least two weeks before your course start date; otherwise you may lose your entire fee.",
          "100% cancellation charges apply, with no refund, in case of cancellation or no-show.",
          "Avasthanam is not responsible for any mishaps before the course schedule.",
          "Avasthanam reserves the right to cancel any booking it considers necessary.",
          "If Avasthanam cancels a course before it begins, the student receives a 100% refund of the amount paid.",
          "Avasthanam is not liable for any expenses the student may have incurred, including travel expenses (e.g. flight and train tickets), even if the training is cancelled by the participant or by Avasthanam.",
          "Payment of the fee implies consent to all the information, rules, regulations, terms and conditions of Avasthanam.",
          "The student is free to leave the course at any time. In that case there is no refund and readmission will not be granted.",
        ],
      },

      { h: "Etiquette" },
      {
        ul: [
          "Positive energy and attitude: your energy affects the people around you. Please keep a positive and happy attitude during your training.",
          "Studying and practising here may differ from what you are used to at home. We appreciate your open mind and way of learning.",
          "Respect the teacher and your fellow students. Practise as instructed and do not practise your own series during class.",
          "Do not argue or disagree with your teachers based on past experience. Come ready to learn with an open mind and a new perspective.",
          "We expect students to follow the Yamas and Niyamas (according to Patanjali) to the best of their ability.",
          "Practise patience and kindness on the premises. Treat all teachers, staff and volunteers of Avasthanam with respect and courtesy at all times.",
          "The services of staff and volunteers shall not be used for private or personal work.",
          "Set times for silence must be observed.",
          "Do not give tips in cash or kind directly to staff or volunteers. A box is kept at the office for anyone who would like to show appreciation.",
          "Phone use in class is prohibited.",
          "Observe silence during classes and especially during meals, when you integrate what you have absorbed in class.",
          "Physical relationships with other students or staff are strictly prohibited.",
          "The schedule is subject to change. We appreciate your flexibility and willingness to adapt.",
          "Clean up your space at the end of class and return mats to the designated areas as instructed by the teacher.",
        ],
      },

      { h: "Rooms and property" },
      {
        ul: [
          "Please treat everything in the room as your own. Any damage to the room or equipment will be charged accordingly.",
          "Students/participants are asked to take care of their belongings. Management is not responsible for any loss.",
          "Any damage to Avasthanam’s property or course material will be charged accordingly.",
          "No visitors are allowed in the rooms.",
          "The room/bed is non-transferable.",
          "The student/participant bears full material and legal responsibility for any loss, damage or destruction of furnishings, appliances or other property caused by them or their visitors.",
          "Children must be under the constant care and supervision of adults. Damage or loss caused by children is the responsibility of their guardians.",
          "No room service is provided.",
        ],
      },

      { h: "Campus hours and conduct" },
      {
        ul: [
          "Visitors of students/participants are allowed only between 10:30 am and 6:30 pm.",
          "Avasthanam’s entry gates close at 10:00 pm daily. No one may enter or exit after 10:00 pm; being outside the campus after this time is a violation of Avasthanam’s discipline.",
          "Students/participants must sign the logbook when entering and leaving Avasthanam.",
          "Residential members may not stay overnight outside Avasthanam.",
          "All lights must be turned off by 10:30 pm at the latest.",
          "No loud music is allowed on the premises.",
          "Swimming pool rules must be strictly followed. Management may deny use of the pool without explanation.",
          "Possessing or consuming non-vegetarian food, alcohol or tobacco (smoking or chewing), and using illicit drugs, is strictly prohibited on the premises.",
          "Eating in class is prohibited.",
          "If any of these rules are violated, management may ask the person to leave the premises without any claim to a refund.",
          "We are not responsible for activities outside our premises, such as rafting, swimming in rivers, sightseeing tours or bird sanctuary trips.",
        ],
      },

      { h: "Dress code" },
      {
        ul: [
          "Students/participants must be decently and appropriately dressed on the premises. Tight body-hugging clothes, short tops, shorts, revealing clothes, tank tops, low-cut shirts and short T-shirts are strictly prohibited. Ideally wear trousers, track pants, sleeved T-shirts, shirts, salwar kameez or kurta pyjama.",
          "Avasthanam may refuse entry to anyone inappropriately dressed. Avasthanam’s decision is final and binding.",
        ],
      },

      { h: "Attendance" },
      {
        ul: [
          "All classes are mandatory.",
          "You are excused from class only in case of illness. Even then, if you are able, come to class to observe and take notes.",
          "Be in class on time. If you are 10 minutes late, you will not be permitted to join the class.",
          "Repeatedly being late or missing classes without an excuse is grounds for dismissal from the course.",
        ],
      },

      { h: "Meals" },
      {
        ul: [
          "During your training you will be served simple but delicious sattvic food.",
          "The menu consists of four simple vegetarian meals and is not open to discussion or exceptions, unless you have allergies (please let us know in advance).",
          "A yogic lifestyle does not demand a high-protein diet. Lentils and vegetables in our meals supply enough protein.",
          "If you need to supplement your diet, you may buy nuts, vitamins, etc. from local shops at your own expense. Please do not eat unhealthy or non-vegetarian food.",
          "Apart from food served at Avasthanam, no outside food may be brought onto the premises, except dry or fresh fruit.",
          "Food may be eaten only in the designated dining area.",
          "Please avoid outside food, for reasons of cleanliness and because the energy it was cooked with is unknown.",
        ],
      },

      { h: "Evaluation and certification" },
      {
        ul: [
          "Admission to a course does not guarantee a certificate. You are evaluated on your teaching practicums, behaviour, progress and full attendance.",
        ],
      },

      { h: "Health" },
      {
        ul: [
          "Health-related advice or suggestions given at Avasthanam should not be used for diagnosis or as a substitute for medical advice.",
          "Always consult your doctor or a qualified health professional on any health matter, and before changing your diet or starting an exercise (yoga) programme.",
          "It is the sole responsibility of students/participants to consult a physician before and about their participation in Avasthanam’s programmes.",
          "Students/participants are responsible for their own well-being in class and should practise at their own pace, within their limitations. Inform your teacher of any change in your medical or health condition that might affect your participation.",
        ],
      },

      { h: "Pregnancy" },
      {
        ul: [
          "Our classes are not suitable for pregnant students/participants by default, except the Pregnancy Camp. Anyone pregnant who wishes to join another programme must first discuss their options with us.",
        ],
      },

      { h: "Indemnity" },
      {
        ul: [
          "Avasthanam does not provide liability insurance for children, parents, visitors or others who take part in any of our programmes.",
          "In consideration for their participation in any programme, participants release and forever discharge Avasthanam and its directors, teachers, office bearers and employees, jointly and severally, from any and all actions, causes of action, claims and demands for, upon or by reason of any damage, loss or injury that may be sustained by participating in our programmes.",
          "This release extends to all unknown, unforeseen, unanticipated and unsuspected injuries, damages, loss and liability and their consequences, as well as those now disclosed and known to exist.",
        ],
      },

      { h: "Course material and photography" },
      {
        ul: [
          "Handouts, notes and reading material given during our programmes are for the personal use of students/participants only. They may not be circulated, distributed, printed, exploited, exhibited, transmitted, reproduced, broadcast, adapted or posted in any public domain. Any such use is copyright infringement and will be dealt with strictly.",
          "Teaching material is the sole property of Avasthanam and will not be shared.",
          "Students may not take photos or videos during classes.",
        ],
      },

      { h: "No-refund policy" },
      {
        ul: [
          "Avasthanam has a no-refund policy for all its programmes.",
          "Notwithstanding anything written above, the right of rejection or termination from the course rests solely with the management of the institute.",
        ],
      },

      { h: "Contact" },
      { p: "If you have any questions about these terms and conditions, please contact us at avasthanam1@gmail.com." },
    ],
  },

  privacy: {
    seo: {
      title: "Privacy Policy | Avasthanam Yoga Academy Bali",
      description:
        "How Avasthanam Yoga Academy in Bali collects, uses, discloses and protects personal data when you use avasthanam.com, including cookies and analytics.",
    },
    title: "Privacy policy",
    blocks: [
      {
        p: "Avasthanam Yoga Academy (“us”, “we” or “our”) operates the https://avasthanam.com/ website (the “Service”). This page explains our policies on the collection, use and disclosure of personal data when you use the Service, and the choices you have.",
      },
      {
        p: "We use your data to provide and improve the Service. By using the Service, you agree to the collection and use of information in line with this policy. Unless defined here, terms used in this policy have the same meanings as in our Terms and Conditions.",
      },

      { h: "Information collection and use" },
      { p: "We collect several types of information for various purposes to provide and improve our Service to you." },

      { h: "Types of data collected" },
      {
        p: "Personal data: while using our Service, we may ask you for personally identifiable information that can be used to contact or identify you (“Personal Data”). This may include, but is not limited to:",
      },
      {
        ul: [
          "Email address",
          "First name and last name",
          "Phone number",
          "Address, state, province, ZIP/postal code, city",
          "Cookies and usage data",
        ],
      },
      {
        p: "Usage data: we may also collect information on how the Service is accessed and used (“Usage Data”). This may include your computer’s Internet Protocol (IP) address, browser type and version, the pages you visit, the time and date of your visit, the time spent on those pages, unique device identifiers and other diagnostic data.",
      },

      { h: "Tracking and cookies data" },
      {
        p: "We use cookies and similar tracking technologies to track activity on our Service and hold certain information.",
      },
      {
        p: "Cookies are files with a small amount of data, which may include an anonymous unique identifier. They are sent to your browser from a website and stored on your device. We also use beacons, tags and scripts to collect and track information and to improve and analyse our Service.",
      },
      {
        p: "You can instruct your browser to refuse all cookies or to tell you when a cookie is being sent. If you do not accept cookies, you may not be able to use some parts of our Service.",
      },

      { h: "Examples of cookies we use" },
      {
        ul: [
          "Session cookies: we use session cookies to operate our Service.",
          "Preference cookies: we use preference cookies to remember your preferences and settings.",
          "Security cookies: we use security cookies for security purposes.",
        ],
      },

      { h: "Use of data" },
      { p: "Avasthanam Yoga Academy uses the collected data:" },
      {
        ul: [
          "To provide and maintain the Service",
          "To notify you about changes to our Service",
          "To let you take part in interactive features of our Service when you choose to do so",
          "To provide customer care and support",
          "To provide analysis or valuable information so we can improve the Service",
          "To monitor the usage of the Service",
          "To detect, prevent and address technical issues",
        ],
      },

      { h: "Disclosure of data" },
      {
        p: "Legal requirements: Avasthanam Yoga Academy may disclose your Personal Data in the good-faith belief that such action is necessary to:",
      },
      {
        ul: [
          "Comply with a legal obligation",
          "Protect and defend the rights or property of Avasthanam Yoga Academy",
          "Prevent or investigate possible wrongdoing in connection with the Service",
          "Protect the personal safety of users of the Service or the public",
          "Protect against legal liability",
        ],
      },

      { h: "Security of data" },
      {
        p: "The security of your data is important to us, but no method of transmission over the Internet or of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security.",
      },

      { h: "Service providers" },
      {
        p: "We may employ third-party companies and individuals to facilitate our Service (“Service Providers”), to provide the Service on our behalf, to perform Service-related services or to help us analyse how our Service is used.",
      },
      {
        p: "These third parties have access to your Personal Data only to perform these tasks on our behalf and are obligated not to disclose or use it for any other purpose.",
      },

      { h: "Analytics" },
      { p: "We may use third-party Service Providers to monitor and analyse the use of our Service." },

      { h: "Google Analytics" },
      {
        p: "Google Analytics is a web analytics service offered by Google that tracks and reports website traffic. Google uses the data collected to track and monitor the use of our Service. This data is shared with other Google services, and Google may use it to contextualise and personalise the ads of its own advertising network.",
      },
      {
        p: "You can opt out of making your activity on the Service available to Google Analytics by installing the Google Analytics opt-out browser add-on, which prevents the Google Analytics JavaScript (ga.js, analytics.js and dc.js) from sharing visit information with Google Analytics.",
      },
      { p: "For more information on Google’s privacy practices, please see the Google Privacy & Terms page." },

      { h: "Links to other sites" },
      {
        p: "Our Service may contain links to sites we do not operate. If you click a third-party link, you will be directed to that site. We strongly advise you to review the privacy policy of every site you visit.",
      },
      {
        p: "We have no control over and assume no responsibility for the content, privacy policies or practices of any third-party sites or services.",
      },

      { h: "Children’s privacy" },
      {
        p: "Our Service does not address anyone under the age of 10 (“Children”). We do not knowingly collect personally identifiable information from anyone under 10.",
      },
      {
        p: "If you are a parent or guardian and know that your child has provided us with Personal Data, please contact us. If we learn that we have collected Personal Data from children without verified parental consent, we take steps to remove it from our servers.",
      },

      { h: "Changes to this policy" },
      {
        p: "We may update our Privacy Policy from time to time. We will post any new Privacy Policy on this page and let you know by email and/or a prominent notice on our Service before the change takes effect, updating the “effective date” at the top of this policy.",
      },
      {
        p: "Please review this Privacy Policy periodically. Changes are effective when they are posted on this page.",
      },

      { h: "Contact us" },
      { p: "If you have any questions about this Privacy Policy, please contact us:" },
      {
        ul: ["By email: avasthanam1@gmail.com", "By visiting this page on our website: https://avasthanam.com/"],
      },
    ],
  },
};
