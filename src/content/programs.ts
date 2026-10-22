import type { Img, ProgramPage, Section } from "./types";

// Shared images ------------------------------------------------------------

const img = {
  hub: {
    src: "/assets/images/home2/Home1.webp",
    alt: "Students with eyes closed and hands in prayer during an open-air Kundalini practice",
    focus: "50% 35%",
  },
  k100: {
    src: "/assets/images/Slider2.webp",
    alt: "Small group meditating cross-legged in a bamboo shala in Ubud",
    focus: "50% 55%",
  },
  k200: {
    src: "/assets/images/Slider3.webp",
    alt: "A teacher guiding trainees through a standing posture in the shala",
    focus: "50% 40%",
  },
  k500: {
    src: "/assets/images/home2/Home3.webp",
    alt: "Teacher touching a student’s brow point during a guided energy practice",
    focus: "50% 30%",
  },
  h100: {
    src: "/assets/images/home2/100ttc.webp",
    alt: "Three students meditating with hands in prayer in a garden shala",
    focus: "50% 45%",
  },
  h200: {
    src: "/assets/images/home2/kr.webp",
    alt: "Trainees in seated meditation in a bamboo pavilion",
    focus: "50% 45%",
  },
  h300: {
    src: "/assets/images/Slider1.webp",
    alt: "Advanced trainees meditating on mats in a bright open-sided shala",
    focus: "50% 55%",
  },
  kriya: {
    src: "/assets/images/home2/f1.webp",
    alt: "Initiation ceremony with garlanded students around a sacred fire and flower mandala",
    focus: "50% 50%",
  },
  teacher: {
    src: "/assets/images/home2/Home2.webp",
    alt: "Teacher seated beside a small fire ritual, hands joined in greeting",
    focus: "50% 35%",
  },
  online: {
    src: "/assets/images/home2/spiritualcounselling.webp",
    alt: "Siddha Yogi Raj seated in meditation in a quiet room",
    focus: "50% 60%",
  },
  yttc: {
    src: "/assets/images/home2/yttc.webp",
    alt: "Teacher giving a hands-on adjustment during a training session in an open-air shala",
    focus: "40% 40%",
  },
  shala: {
    src: "/assets/images/Slider1.webp",
    alt: "Students meditating on mats in a bright open-sided shala surrounded by trees",
    focus: "50% 55%",
  },
  workshop: {
    src: "/assets/images/home2/workshop.webp",
    alt: "Trainees sitting together in a circle during a group discussion",
    focus: "50% 40%",
  },
  kr: {
    src: "/assets/images/home2/kr.webp",
    alt: "Practitioners in seated meditation in a bamboo pavilion",
    focus: "50% 45%",
  },
  satsang: {
    src: "/assets/images/home2/about2.webp",
    alt: "Students in white with hands in prayer during satsang",
    focus: "50% 35%",
  },
} satisfies Record<string, Img>;

const IYO = "IYO certified";
const LOCATION = "Ubud, Bali";

const accreditation: Section = { kind: "accreditation" };

// Pages ----------------------------------------------------------------------

export const programs: ProgramPage[] = [
  // Kundalini YTTC hub --------------------------------------------------------
  {
    slug: "kundalini-yoga-teacher-training",
    group: "kundalini-yttc",
    seo: {
      title: "Kundalini Yoga Teacher Training Bali | Avasthanam",
      description:
        "Kundalini Yoga Teacher Training in Ubud, Bali: 100, 200 and 500 hours. Master sacred Kriyas, pranayama and chakra balancing. IYO certified.",
    },
    title: "Kundalini Yoga Teacher Training",
    lede: "Learn to awaken and guide Kundalini energy through traditional Kriyas, breath and mantra, then teach it safely. Trainings run in Ubud, Bali.",
    hero: img.hub,
    facts: [
      { label: "Levels", value: "100, 200 and 500 hours" },
      { label: "Location", value: LOCATION },
      { label: "Setting", value: "Ashram-style residential" },
      { label: "Certification", value: IYO },
    ],
    sections: [
      {
        kind: "links",
        heading: "Choose your level",
        links: [
          {
            title: "100-Hour Kundalini YTTC",
            text: "A focused foundation in Kriyas, breath and meditation, with your first teaching practice.",
            href: "/100-hours-kundalini-yoga-teacher-training-in-bali",
            image: img.k100,
          },
          {
            title: "200-Hour Kundalini YTTC",
            text: "The full teacher certification: chakras, mantra, asana and guiding Kundalini awakening.",
            href: "/200-hours-kundalini-yoga-teacher-training-in-bali",
            image: img.k200,
          },
          {
            title: "500-Hour Kundalini YTTC",
            text: "Advanced kriyas, sacred texts and a teaching practicum for experienced practitioners.",
            href: "/500-hours-kundalini-yoga-teacher-training-in-bali",
            image: img.k500,
          },
        ],
      },
      {
        kind: "list",
        heading: "Why train with us",
        style: "split",
        image: img.shala,
        items: [
          { title: "Lineage methods", text: "Authentic, traditional Kundalini Kriya practices passed down within the lineage." },
          { title: "Experienced masters", text: "Guidance from Kundalini teachers and spiritual mentors." },
          { title: "Energy anatomy", text: "Chakras, nadis and the flow of prana, studied in depth." },
          { title: "Recognised certificate", text: "IYO certification to teach internationally." },
          { title: "Ashram setting", text: "A quiet, ashram-style environment in Ubud." },
        ],
      },
      {
        kind: "list",
        heading: "Curriculum highlights",
        style: "rows",
        items: [
          { title: "Kundalini Kriyas", text: "Sequences of posture, breath and sound that circulate prana." },
          { title: "Chakra alignment", text: "Methods to balance the energy body and subtle channels." },
          { title: "Mantras and mudras", text: "Sound vibration and hand gestures to steady and lift the mind." },
          { title: "Pranayama", text: "Advanced breath techniques for regulating energy." },
          { title: "Meditation", text: "Practices for stillness, clarity and wider awareness." },
          { title: "Teaching and ethics", text: "Sequencing, voice, hands-on adjustments and student safety." },
        ],
      },
      { kind: "video", heading: "Inside the training", youtubeId: "E0sv_m_S-84" },
      accreditation,
    ],
    card: {
      name: "Kundalini YTTC",
      format: "Teacher certification",
      length: "100, 200 or 500 hours",
      image: img.hub,
    },
  },

  // 100h Kundalini --------------------------------------------------------------
  {
    slug: "100-hours-kundalini-yoga-teacher-training-in-bali",
    group: "kundalini-yttc",
    seo: {
      title: "100-Hour Kundalini Yoga Teacher Training in Bali",
      description:
        "A short 100-hour Kundalini Yoga Teacher Training in Ubud, Bali. A foundational yoga and meditation course for beginners and short-term practitioners.",
    },
    title: "100-Hour Kundalini YTTC",
    lede: "A compact foundation in Kundalini Kriyas, breath and meditation, for practitioners who want to deepen their practice and begin teaching.",
    hero: img.k100,
    facts: [
      { label: "Hours", value: "100" },
      { label: "Level", value: "Foundation" },
      { label: "Location", value: LOCATION },
      { label: "Certification", value: IYO },
    ],
    sections: [
      {
        kind: "prose",
        heading: "Is this level for you?",
        body: [
          "Brief, but complete. It suits practitioners short on time who want a strong personal practice and the basic skills to teach Kundalini Yoga safely.",
        ],
      },
      {
        kind: "list",
        heading: "What you will learn",
        style: "rows",
        items: [
          { title: "Philosophy and theory", text: "The roots of Kundalini Yoga and Tantra, and the science of awakening." },
          { title: "Kriyas", text: "Breath, sound and movement sets to cleanse, energise and heal." },
          { title: "Meditation", text: "Several methods, and how to lead them with confidence." },
          { title: "Pranayama", text: "Breathwork and retention to bring clarity, energy and calm." },
          { title: "Anatomy and energy", text: "Body systems, nadis and chakras, for safe and suitable classes." },
          { title: "Teaching skills", text: "Clear cues, alignment, hands-on adjustments and managing a class." },
        ],
      },
      {
        kind: "schedule",
        heading: "A training day",
        rows: [
          { time: "Early morning", activity: "Dynamic kriyas, breathwork and meditation" },
          { time: "Day", activity: "Theory: Kundalini philosophy, anatomy and methodology" },
          { time: "Afternoon", activity: "Practical teaching workshops" },
          { time: "Evening", activity: "Reflection and meditation" },
        ],
      },
      {
        kind: "list",
        heading: "Before you arrive",
        style: "rows",
        items: [
          { title: "Practise regularly", text: "Build a steady routine of yoga, meditation and breathwork." },
          { title: "Look after yourself", text: "Eat well and rest well so your body is ready." },
          { title: "Set intentions", text: "Know what you want from the training, personally and professionally." },
        ],
      },
      {
        kind: "testimonials",
        items: [
          {
            quote:
              "Completing the 100 Hours Kundalini Teacher Training at Avasthanam was life-changing. It greatly enhanced my confidence and teaching abilities.",
            name: "Maria S.",
          },
          {
            quote:
              "The comprehensive curriculum and supportive environment at Avasthanam made this the best yoga training I’ve attended.",
            name: "Lucas R.",
          },
        ],
      },
      {
        kind: "links",
        heading: "Continue your training",
        links: [
          {
            title: "200-Hour Kundalini YTTC",
            text: "Go on to the full teacher certification.",
            href: "/200-hours-kundalini-yoga-teacher-training-in-bali",
            image: img.k200,
          },
          {
            title: "500-Hour Kundalini YTTC",
            text: "The advanced path to teaching mastery.",
            href: "/500-hours-kundalini-yoga-teacher-training-in-bali",
            image: img.k500,
          },
        ],
      },
      accreditation,
    ],
    card: {
      name: "100-Hour Kundalini YTTC",
      format: "Teacher certification",
      length: "100 hours",
      image: img.k100,
    },
  },

  // 200h Kundalini --------------------------------------------------------------
  {
    slug: "200-hours-kundalini-yoga-teacher-training-in-bali",
    group: "kundalini-yttc",
    seo: {
      title: "200-Hour Kundalini Yoga Teacher Training Bali | Avasthanam",
      description:
        "Join our 200-hour Kundalini Yoga Teacher Training in Ubud, Bali. Master sacred Kriyas, pranayama and chakra balancing, and earn IYO certification.",
    },
    title: "200-Hour Kundalini YTTC",
    lede: "The full Kundalini teacher certification: awaken the energy in your own practice, then learn to guide others through it safely.",
    hero: img.k200,
    facts: [
      { label: "Hours", value: "200" },
      { label: "Level", value: "Teacher certification" },
      { label: "Location", value: LOCATION },
      { label: "Certification", value: IYO },
    ],
    sections: [
      {
        kind: "list",
        heading: "What you will learn",
        style: "rows",
        items: [
          { title: "Kundalini Kriyas", text: "Techniques to awaken and work with Kundalini energy." },
          { title: "Chakra activation", text: "The seven chakras and how to balance and align them." },
          { title: "Mantras and mudras", text: "Sacred chants and hand gestures for spiritual practice." },
          { title: "Pranayama", text: "Advanced breathwork for transforming energy." },
          { title: "Meditation", text: "Deep practices that support Kundalini awakening." },
          { title: "Kundalini asanas", text: "Postures that prepare the body for energy flow." },
          { title: "Teaching methodology", text: "How to teach and share Kundalini Yoga effectively." },
        ],
      },
      {
        kind: "list",
        heading: "Why train with us",
        style: "split",
        image: img.workshop,
        items: [
          { title: "Traditional methods", text: "Authentic Kundalini Yoga teaching, true to its roots." },
          { title: "Experienced masters", text: "Learn from long-practising Kundalini Yoga teachers." },
          { title: "Energy transformation", text: "In-depth study of Kundalini awakening and energy healing." },
          { title: "Recognised certificate", text: "IYO certification in Kundalini Yoga." },
          { title: "Retreat setting", text: "A quiet environment in Ubud for deep practice." },
        ],
      },
      {
        kind: "prose",
        heading: "Guiding others safely",
        body: [
          "By the end of the course you can lead students through the Kundalini awakening process safely and with care, and you have deepened your own practice too.",
        ],
      },
      { kind: "video", heading: "See the training", youtubeId: "E0sv_m_S-84" },
      {
        kind: "links",
        heading: "Other levels",
        links: [
          {
            title: "100-Hour Kundalini YTTC",
            text: "A shorter foundation course.",
            href: "/100-hours-kundalini-yoga-teacher-training-in-bali",
            image: img.k100,
          },
          {
            title: "500-Hour Kundalini YTTC",
            text: "Advanced training once your foundation is in place.",
            href: "/500-hours-kundalini-yoga-teacher-training-in-bali",
            image: img.k500,
          },
        ],
      },
      accreditation,
    ],
    card: {
      name: "200-Hour Kundalini YTTC",
      format: "Teacher certification",
      length: "200 hours",
      image: img.k200,
    },
  },

  // 500h Kundalini --------------------------------------------------------------
  {
    slug: "500-hours-kundalini-yoga-teacher-training-in-bali",
    group: "kundalini-yttc",
    seo: {
      title: "500-Hour Kundalini Yoga Teacher Training Bali | Avasthanam",
      description:
        "Certified 500-hour advanced Kundalini Yoga Teacher Training in Bali at Avasthanam Yoga Academy. Master advanced kriyas, meditation and chakra activation.",
    },
    title: "500-Hour Kundalini YTTC",
    lede: "Advanced training for practitioners who have completed foundational training: deeper kriyas, sacred texts and a supervised teaching practicum.",
    hero: img.k500,
    facts: [
      { label: "Hours", value: "500" },
      { label: "Level", value: "Advanced" },
      { label: "Prerequisite", value: "Foundational training" },
      { label: "Location", value: LOCATION },
      { label: "Certification", value: IYO },
    ],
    sections: [
      {
        kind: "prose",
        heading: "Who it is for",
        body: [
          "Dedicated students who have completed foundational training and want teaching mastery, with deeper insight into Kundalini philosophy and energy transformation.",
        ],
      },
      {
        kind: "list",
        heading: "Advanced curriculum",
        style: "rows",
        items: [
          { title: "Advanced kriyas", text: "Powerful awakening practices that clear the subtle channels." },
          { title: "Chakra activation", text: "In-depth study and experience of the seven main energy centres." },
          { title: "Mantras and mudras", text: "Sound and gesture to direct the flow of energy." },
          { title: "Advanced pranayama", text: "High-level breathwork for vital energy control and focus." },
          { title: "Kundalini meditation", text: "Deep meditation for expanded consciousness." },
          { title: "Yoga philosophy", text: "Close study of classical yogic wisdom and sacred texts." },
          { title: "Teaching methodology", text: "Professional class structure, alignment and adjustment skills." },
          { title: "Practicum", text: "Real teaching practice with constructive feedback." },
        ],
      },
      {
        kind: "list",
        heading: "What sets it apart",
        style: "split",
        image: img.kr,
        items: [
          { title: "Master teachers", text: "Long experience in traditional Kundalini practice." },
          { title: "Energy healing", text: "Advanced chakra activation and energy healing work." },
          { title: "Teach professionally", text: "Prepared to teach Kundalini Yoga anywhere in the world." },
          { title: "Retreat setting", text: "A quiet spiritual environment in Ubud." },
        ],
      },
      {
        kind: "links",
        heading: "Earlier levels",
        links: [
          {
            title: "100-Hour Kundalini YTTC",
            text: "A short foundation in Kriyas, breath and meditation.",
            href: "/100-hours-kundalini-yoga-teacher-training-in-bali",
            image: img.k100,
          },
          {
            title: "200-Hour Kundalini YTTC",
            text: "The full teacher certification.",
            href: "/200-hours-kundalini-yoga-teacher-training-in-bali",
            image: img.k200,
          },
        ],
      },
      accreditation,
    ],
    card: {
      name: "500-Hour Kundalini YTTC",
      format: "Advanced certification",
      length: "500 hours",
      image: img.k500,
    },
  },

  // 100h Hatha / multi-style ----------------------------------------------------
  {
    slug: "100-hrs-yoga-teacher-training-in-bali-indonesia",
    group: "hatha-yttc",
    seo: {
      title: "100-Hour Yoga Teacher Training in Bali | Avasthanam",
      description:
        "A 100-hour Yoga Teacher Training in Ubud, Bali. Deepen your practice and begin teaching. The first half of our 200-hour course.",
    },
    title: "100-Hour Hatha YTTC",
    lede: "A solid foundation in practice and teaching for beginners, and the first half of our 200-hour certification.",
    hero: img.h100,
    facts: [
      { label: "Hours", value: "100" },
      { label: "Level", value: "Beginner" },
      { label: "Location", value: LOCATION },
      { label: "Certification", value: IYO },
    ],
    sections: [
      {
        kind: "list",
        heading: "What the course covers",
        style: "rows",
        items: [
          { title: "Foundational immersion", text: "Core practice and alignment skills to build your confidence." },
          { title: "Multi-style yoga", text: "Several traditional styles brought together in one curriculum." },
          { title: "Anatomy and Ayurveda", text: "The basics of how the body works, and Ayurvedic principles." },
          { title: "Self-study and silence", text: "Guided self-study and periods of noble silence." },
        ],
      },
      {
        kind: "list",
        heading: "A step toward 200 hours",
        style: "split",
        image: img.hub,
        items: [
          { title: "Same curriculum", text: "Matches the first 100 hours of the 200-hour course." },
          { title: "Finish later", text: "Complete the remaining hours whenever it suits you." },
          { title: "Short on time", text: "Ideal if you cannot stay for the full training." },
        ],
      },
      {
        kind: "prose",
        heading: "Who it suits",
        body: [
          "Beginners who want to deepen their practice and start teaching, and practitioners who want a structured foundation before going further.",
        ],
      },
      {
        kind: "links",
        heading: "Next steps",
        links: [
          {
            title: "200-Hour Hatha YTTC",
            text: "Complete your full teaching certification.",
            href: "/200-hours-yoga-teacher-training-in-bali",
            image: img.h200,
          },
          {
            title: "300-Hour Hatha YTTC",
            text: "Advanced study once you hold a 200-hour certificate.",
            href: "/300-hours-yoga-teacher-training-in-bali",
            image: img.h300,
          },
        ],
      },
      accreditation,
    ],
    card: {
      name: "100-Hour Hatha YTTC",
      format: "Teacher certification",
      length: "100 hours",
      image: img.h100,
    },
  },

  // 200h Hatha / multi-style ----------------------------------------------------
  {
    slug: "200-hours-yoga-teacher-training-in-bali",
    group: "hatha-yttc",
    seo: {
      title: "200 Hours Yoga Teacher Training in Bali | Avasthanam",
      description:
        "A 200-hour Yoga Teacher Training in Ubud, Bali. Deepen your practice, master traditional asana, pranayama and meditation, and teach with IYO certification.",
    },
    title: "200-Hour Hatha YTTC",
    lede: "Complete international teaching certification in asana, pranayama, meditation, anatomy and philosophy, in an inclusive, non-religious setting.",
    hero: img.h200,
    facts: [
      { label: "Hours", value: "200" },
      { label: "Level", value: "Teacher certification" },
      { label: "Location", value: LOCATION },
      { label: "Certification", value: IYO },
    ],
    sections: [
      {
        kind: "list",
        heading: "What you will learn",
        style: "rows",
        items: [
          { title: "Asana", text: "Postures that build strength and flexibility." },
          { title: "Pranayama", text: "Breath control for balanced energy." },
          { title: "Meditation and Yoga Nidra", text: "Ways to quiet the mind and rest deeply." },
          { title: "Mantras and mudras", text: "Sacred practices for focus and healing." },
          { title: "Functional anatomy", text: "How the body moves, so you can teach safely." },
          { title: "Philosophy and satsang", text: "Classical yogic thought, with open Q&A sessions." },
          { title: "Teaching methodology", text: "Instruct safely and professionally across several styles." },
        ],
      },
      {
        kind: "prose",
        heading: "Traditions we draw on",
        body: [
          "Teachings inspired by Swami Rama, the precise alignment of Iyengar Yoga and the holistic practices of the Bihar School of Yoga.",
        ],
      },
      {
        kind: "list",
        heading: "Why train with us",
        style: "split",
        image: img.satsang,
        items: [
          { title: "Authentic methods", text: "Traditional teaching rooted in Indian yoga." },
          { title: "Certified teachers", text: "Experienced yoga masters guide every session." },
          { title: "Thorough practice", text: "A full study of asana, pranayama and meditation." },
          { title: "Recognised certificate", text: "IYO certification to teach internationally." },
        ],
      },
      {
        kind: "links",
        heading: "Other levels",
        links: [
          {
            title: "100-Hour Hatha YTTC",
            text: "Take the first half now and return to finish.",
            href: "/100-hrs-yoga-teacher-training-in-bali-indonesia",
            image: img.h100,
          },
          {
            title: "300-Hour Hatha YTTC",
            text: "The advanced follow-on after your 200 hours.",
            href: "/300-hours-yoga-teacher-training-in-bali",
            image: img.h300,
          },
        ],
      },
      accreditation,
    ],
    card: {
      name: "200-Hour Hatha YTTC",
      format: "Teacher certification",
      length: "200 hours",
      image: img.h200,
    },
  },

  // 300h Hatha / multi-style ----------------------------------------------------
  {
    slug: "300-hours-yoga-teacher-training-in-bali",
    group: "hatha-yttc",
    seo: {
      title: "300 Hours Yoga Teacher Training in Bali | Avasthanam",
      description:
        "Advance your practice with the 300-hour Yoga Teacher Training in Ubud, Bali. Deepen your skills, complete 500 hours of training and teach worldwide.",
    },
    title: "300-Hour Hatha YTTC",
    lede: "Advanced training for certified 200-hour teachers: refine your practice, deepen your knowledge and teach workshops and retreats worldwide.",
    hero: img.h300,
    facts: [
      { label: "Hours", value: "300" },
      { label: "Level", value: "Advanced" },
      { label: "Prerequisite", value: "200-hour YTTC" },
      { label: "Location", value: LOCATION },
      { label: "Certification", value: IYO },
    ],
    sections: [
      {
        kind: "list",
        heading: "Course overview",
        style: "rows",
        items: [
          { title: "Advanced asana", text: "Complex sequencing and refined alignment." },
          { title: "Pranayama and kriya", text: "Advanced breath and kriya techniques, and subtle energy." },
          { title: "Meditation and silence", text: "Deeper silence and contemplative study." },
          { title: "Philosophy", text: "Classical yogic philosophy beyond the physical practice." },
          { title: "Applied physiology", text: "Anatomy and physiology applied to advanced teaching." },
          { title: "Yoga therapy and Ayurveda", text: "Therapeutic tools and Ayurvedic principles for holistic healing." },
          { title: "Shatkarma", text: "Traditional cleansing techniques." },
          { title: "Practicum", text: "Daily sadhana, practice labs and supervised teaching." },
        ],
      },
      {
        kind: "list",
        heading: "What you will gain",
        style: "split",
        image: img.workshop,
        items: [
          { title: "Your 500 hours", text: "Together with your 200-hour training, completes 500 hours." },
          { title: "Lead retreats", text: "Design and teach advanced workshops and retreats." },
          { title: "Therapeutic classes", text: "Build therapeutic and specialised yoga programmes." },
          { title: "A stronger voice", text: "More confidence and leadership as a teacher." },
          { title: "Intensive sadhana", text: "Personal transformation through daily practice." },
        ],
      },
      {
        kind: "list",
        heading: "Who can join",
        style: "chips",
        items: [
          { title: "Certified 200-hour teachers" },
          { title: "Serious practitioners" },
          { title: "Wellness professionals" },
        ],
      },
      {
        kind: "list",
        heading: "How to prepare",
        style: "rows",
        items: [
          { title: "Keep practising", text: "Maintain a consistent daily yoga practice." },
          { title: "Start a journal", text: "Set intentions and track your progress." },
          { title: "Build discipline", text: "Steady habits in diet, sleep and meditation." },
        ],
      },
      accreditation,
    ],
    card: {
      name: "300-Hour Hatha YTTC",
      format: "Advanced certification",
      length: "300 hours",
      image: img.h300,
    },
  },

  // Kriya initiation ------------------------------------------------------------
  {
    slug: "kriya-yoga-initiation",
    group: "kriya",
    seo: {
      title: "48-Day Kriya Yoga Initiation & Sadhana in Bali | Avasthanam",
      description:
        "A 48-day residential Kriya Yoga initiation in Ubud, Bali, led by Siddha Yogi Raj of the Siddha Yoga Parampara. Daily sadhana, pranayama, meditation.",
    },
    title: "48-Day Kriya Yoga Initiation",
    lede: "A residential immersion for sincere practitioners who want to establish a disciplined daily sadhana of Kriya, breath and meditation.",
    hero: img.kriya,
    facts: [
      { label: "Length", value: "48 days / 47 nights" },
      { label: "Teacher", value: "Siddha Yogi Raj" },
      { label: "Lineage", value: "Siddha Yoga Parampara, Tamil Nadu" },
      { label: "Format", value: "Residential immersion" },
      { label: "Location", value: LOCATION },
    ],
    sections: [
      {
        kind: "prose",
        heading: "Guided by Yogi Raj",
        body: [
          "Siddha Yogi Raj, of the Siddha Yoga Parampara of Tamil Nadu, leads the initiation. He explains each practice and helps you build a steady personal sadhana.",
          "Initiation and the level of instruction are given according to the tradition and each practitioner’s readiness.",
        ],
        image: img.teacher,
      },
      {
        kind: "phases",
        heading: "The 48-day journey",
        phases: [
          {
            label: "Days 1–7",
            title: "Preparation and foundation",
            text: "Orientation, breath awareness, preparatory Hatha Yoga, pranayama, mantra and Kriya principles.",
          },
          {
            label: "Days 8–14",
            title: "Initiation",
            text: "Guided initiation and step-by-step instruction in the foundational Kriya, then supervised practice.",
          },
          {
            label: "Days 15–28",
            title: "Deepening sadhana",
            text: "Daily Kriya, pranayama, meditation, mantra, mudra and bandha, with philosophy and concentration.",
          },
          {
            label: "Days 29–40",
            title: "Inner observation",
            text: "Continuity of practice, mauna and self-observation of breath, prana and mind.",
          },
          {
            label: "Days 41–48",
            title: "Integration",
            text: "Refine your personal practice, plan your sadhana at home, closing meditation and satsang.",
          },
        ],
      },
      {
        kind: "list",
        heading: "Core areas of practice",
        style: "rows",
        items: [
          { title: "Kriya Yoga", text: "Guided practice, principles and progressive personal sadhana." },
          { title: "Meditation", text: "Concentration, awareness and seated contemplative practice." },
          { title: "Pranayama", text: "Breath awareness and traditional pranayama, taught step by step." },
          { title: "Hatha Yoga", text: "Preparatory asana for stability, mobility, breath and meditation." },
          { title: "Mantra, mudra and bandha", text: "Traditional energy practices, introduced as you are ready." },
          { title: "Yogic philosophy", text: "Study of traditional principles and the purpose of sadhana." },
          { title: "Mauna", text: "Periods of silence, reflection, journaling and mindful living." },
          { title: "Sattvic lifestyle", text: "Simple routine, mindful eating, rest and cleanliness." },
          { title: "Satsang", text: "Spiritual discourses and ongoing guidance from the teacher." },
        ],
      },
      {
        kind: "schedule",
        heading: "Sample daily rhythm",
        note: "The schedule may change with the group’s progress and the practices being taught.",
        rows: [
          { time: "5:00", activity: "Wake up and personal preparation" },
          { time: "5:30", activity: "Morning silence and cleansing" },
          { time: "6:00", activity: "Meditation" },
          { time: "6:45", activity: "Kriya Yoga sadhana" },
          { time: "8:00", activity: "Pranayama and subtle awareness" },
          { time: "8:30", activity: "Sattvic breakfast" },
          { time: "10:30", activity: "Hatha Yoga and preparatory practice" },
          { time: "12:00", activity: "Kriya theory and yogic philosophy" },
          { time: "13:00", activity: "Sattvic lunch" },
          { time: "14:00", activity: "Rest, self-study or journaling" },
          { time: "15:30", activity: "Guided Kriya practice" },
          { time: "16:30", activity: "Meditation, mantra or contemplation" },
          { time: "17:30", activity: "Satsang and spiritual discourse" },
          { time: "18:30", activity: "Evening meditation" },
          { time: "19:30", activity: "Sattvic dinner" },
          { time: "20:30", activity: "Mauna and personal reflection" },
          { time: "21:00", activity: "Silence and rest" },
        ],
      },
      {
        kind: "list",
        heading: "Who is this for?",
        style: "split",
        image: img.satsang,
        intro:
          "For sincere practitioners ready for extended discipline. The teacher decides suitability for initiation.",
        items: [
          { title: "A structured daily schedule" },
          { title: "Regular meditation and Kriya practice" },
          { title: "Periods of silence (mauna)" },
          { title: "Mindful, sattvic living" },
          { title: "Respect for the residential community" },
          { title: "Consistent personal discipline" },
        ],
      },
      {
        kind: "list",
        heading: "What’s included",
        style: "chips",
        items: [
          { title: "48-day residential immersion" },
          { title: "Kriya Yoga initiation and instruction" },
          { title: "Daily meditation and sadhana" },
          { title: "Pranayama and Hatha Yoga" },
          { title: "Yogic philosophy" },
          { title: "Mantra and contemplative practice" },
          { title: "Satsang and teacher guidance" },
          { title: "Periods of mauna" },
          { title: "Daily sattvic meals" },
          { title: "Accommodation at Avasthanam" },
          { title: "Guidance for home sadhana" },
        ],
      },
      { kind: "video", heading: "Programme introduction", youtubeId: "4QFJ2n_ziMk" },
    ],
    card: {
      name: "Kriya Yoga Initiation",
      format: "Residential initiation",
      length: "48 days",
      image: img.kriya,
    },
  },

  // Online ---------------------------------------------------------------------
  {
    slug: "online-yoga-classes",
    group: "online",
    seo: {
      title: "Online Yoga Classes | Avasthanam Bali Yoga Retreat",
      description:
        "Expert-led online yoga classes from Avasthanam: 12-week and 6-week Kundalini Kriya Yoga courses with lifetime video access, plus Hatha, Yin and more.",
    },
    title: "Online Kundalini Kriya Yoga",
    lede: "Practise with Avasthanam from anywhere: structured Kundalini Kriya courses with four classes a week and lifetime video access.",
    hero: img.online,
    facts: [
      { label: "Format", value: "Online" },
      { label: "Courses", value: "12 weeks or 6 weeks" },
      { label: "Classes", value: "4 per week" },
      { label: "Access", value: "Lifetime video" },
    ],
    sections: [
      {
        kind: "variants",
        heading: "Kundalini Kriya courses",
        variants: [
          {
            title: "12-week course",
            facts: [
              { label: "Length", value: "12 weeks" },
              { label: "Classes", value: "4 per week" },
              { label: "Access", value: "Lifetime video" },
            ],
            items: [
              "15 mental-body Sukshma Kriyas for clarity, focus and emotional release",
              "7 physical-body Sukshma Kriyas to detox and energise",
              "3 Chakra Asanas to activate and align the energy centres",
              "Tattva Dhyaanam meditation",
              "Beeja mantra chanting with sacred seed sounds",
              "Kriya Yoga Darshanam: yogic philosophy and spiritual science",
            ],
          },
          {
            title: "6-week course",
            facts: [
              { label: "Length", value: "6 weeks" },
              { label: "Classes", value: "4 per week" },
              { label: "Access", value: "Lifetime video" },
            ],
            items: [
              "9 mental-body Sukshma Kriyas for mental and emotional clarity",
              "5 physical-body Sukshma Kriyas to detox and strengthen",
              "1 Chakra Asana to align your core energy centre",
              "Tattva Dhyaanam meditation",
              "Beeja mantra chanting for spiritual purification",
            ],
          },
        ],
      },
      {
        kind: "list",
        heading: "Both courses include",
        style: "rows",
        items: [
          { title: "Four classes a week", text: "Guided kriyas, asanas, mantras and meditation." },
          { title: "Lifetime video access", text: "Full video guidance to revisit at any time." },
          { title: "Notes and support", text: "Comprehensive notes and ongoing practice support." },
          { title: "Daily sadhana", text: "A clear structure for your daily practice." },
        ],
      },
      {
        kind: "list",
        heading: "Other online classes",
        style: "chips",
        intro: "Every class includes modifications for beginners through to advanced students.",
        items: [
          { title: "Hatha Yoga" },
          { title: "Vinyasa Flow" },
          { title: "Yin Yoga" },
          { title: "Power Yoga" },
          { title: "Prenatal Yoga" },
          { title: "Chair Yoga" },
        ],
      },
      {
        kind: "list",
        heading: "What regular practice supports",
        style: "split",
        image: img.k100,
        items: [
          { title: "Posture and flexibility" },
          { title: "Strength and stamina" },
          { title: "Less stress and anxiety" },
          { title: "Immunity and energy" },
          { title: "Focus and better sleep" },
        ],
      },
      { kind: "video", heading: "Connect with videos", youtubeId: "fSbfGMDUXwY" },
    ],
    card: {
      name: "Online Kundalini Kriya",
      format: "Online course",
      length: "6 or 12 weeks",
      image: img.online,
    },
  },
];

// /yttc index ----------------------------------------------------------------

export const yttcIndex: {
  seo: { title: string; description: string };
  title: string;
  lede: string;
  hero: Img;
  sections: Section[];
} = {
  seo: {
    title: "Yoga Teacher Training in Bali | 100–500 Hour YTTC",
    description:
      "Certified 100, 200, 300 and 500-hour Yoga Teacher Training in Bali with Avasthanam: Hatha, Kundalini and Kriya, rooted in traditional Indian yoga.",
  },
  title: "Yoga Teacher Training in Bali",
  lede: "Hatha, Kundalini and Kriya trainings in Ubud, with personal mentorship and IYO certification to teach worldwide.",
  hero: img.yttc,
  sections: [
    {
      kind: "links",
      heading: "Choose your training",
      links: [
        {
          title: "100-Hour Hatha YTTC",
          text: "A multi-style foundation with anatomy, Ayurveda basics and noble silence.",
          href: "/100-hrs-yoga-teacher-training-in-bali-indonesia",
          image: img.h100,
        },
        {
          title: "200-Hour Hatha YTTC",
          text: "Full certification: asana, pranayama, meditation, Yoga Nidra and philosophy.",
          href: "/200-hours-yoga-teacher-training-in-bali",
          image: img.h200,
        },
        {
          title: "300-Hour Hatha YTTC",
          text: "Advanced training for 200-hour graduates, including shatkarma and applied physiology.",
          href: "/300-hours-yoga-teacher-training-in-bali",
          image: img.h300,
        },
        {
          title: "100-Hour Kundalini YTTC",
          text: "A short foundation in Kundalini Kriyas, breath and meditation.",
          href: "/100-hours-kundalini-yoga-teacher-training-in-bali",
          image: img.k100,
        },
        {
          title: "200-Hour Kundalini YTTC",
          text: "Full Kundalini teacher certification with chakras, mantra and asana.",
          href: "/200-hours-kundalini-yoga-teacher-training-in-bali",
          image: img.k200,
        },
        {
          title: "500-Hour Kundalini YTTC",
          text: "Advanced kriyas, sacred texts and a teaching practicum.",
          href: "/500-hours-kundalini-yoga-teacher-training-in-bali",
          image: img.k500,
        },
        {
          title: "Kriya Yoga Initiation",
          text: "A 48-day residential immersion with Siddha Yogi Raj.",
          href: "/kriya-yoga-initiation",
          image: img.kriya,
        },
      ],
    },
    {
      kind: "prose",
      heading: "A traditional yoga academy",
      body: [
        "We teach authentic Indian yoga, inspired by Swami Rama, the alignment of Iyengar Yoga and the holistic practices of the Bihar School of Yoga.",
      ],
    },
    {
      kind: "list",
      heading: "The path to 500 hours",
      style: "rows",
      items: [
        { title: "Start with 100 hours", text: "The first half of the 200-hour course; finish the rest later." },
        { title: "Certify at 200 hours", text: "Complete international certification to teach." },
        { title: "Advance with 300 hours", text: "Requires a 200-hour training first." },
        { title: "Reach 500 hours", text: "200 and 300 hours combined, with accommodation, yogic meals and mentorship." },
      ],
    },
    {
      kind: "download",
      heading: "Programme brochure",
      text: "Course curricula, daily schedules, accommodation options and pricing in one PDF.",
      href: "/assets/images/Avasthanam_Bali_Brochure.pdf",
      label: "Download PDF",
    },
    accreditation,
  ],
};
