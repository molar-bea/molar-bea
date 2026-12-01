export interface ProjectItem {
  id: string;
  number: string;
  monogram: string;
  title: string;
  tagline: string;
  cardBg: string;
  tapeBg: string;
  tilt: number;
  codeUrl: string;
}

export interface SkillNote {
  number: string;
  title: string;
  items: string[];
  bg: string;
  tilt: number;
}

export interface ContactLink {
  number: string;
  label: string;
  href: string;
  copyable?: boolean;
}

export const HERO_DATA = {
  eyebrow: "a little corner of the internet",
  firstName: "BEA",
  lastName: "MOLAR",
  bio: "Computer Science student and junior software developer crafting thoughtful web and mobile experiences. I love blending clean engineering with warm, approachable interfaces—from local community hubs to interactive tools and campus apps.",
  monogram: "BM",
  monogramCaption: "made of little ideas",
  scrollHint: "keep wandering...",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "neighborhood",
    number: "PROJECT / 01",
    monogram: "N",
    title: "Neighborhood",
    tagline: "Interactive local business directory hub built with Next.js, Supabase, and Leaflet maps.",
    cardBg: "#C7D6C8",
    tapeBg: "rgba(235, 224, 198, 0.78)",
    tilt: -1.5,
    codeUrl: "https://github.com/molar-bea",
  },
  {
    id: "building-classifier",
    number: "PROJECT / 02",
    monogram: "BC",
    title: "Building Classifier",
    tagline: "Kotlin Android app using TensorFlow and image processing to identify campus buildings.",
    cardBg: "#CFDCEB",
    tapeBg: "rgba(186, 212, 228, 0.75)",
    tilt: 1.5,
    codeUrl: "https://github.com/molar-bea",
  },
  {
    id: "versatula",
    number: "PROJECT / 03",
    monogram: "V",
    title: "VersaTula",
    tagline: "Language classification desktop game powered by a Python neural network and C# WinForms.",
    cardBg: "#E8DFC8",
    tapeBg: "rgba(235, 224, 198, 0.78)",
    tilt: -1.2,
    codeUrl: "https://github.com/molar-bea",
  },
  {
    id: "studiuus",
    number: "PROJECT / 04",
    monogram: "S",
    title: "Studiuus",
    tagline: "Student productivity companion designed to keep coursework, goals, and study sessions organized.",
    cardBg: "#ECD2C8",
    tapeBg: "rgba(184, 214, 200, 0.75)",
    tilt: 1.3,
    codeUrl: "https://github.com/molar-bea",
  },
];

export const SKILL_NOTES: SkillNote[] = [
  {
    number: "01",
    title: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "Kotlin", "C#", "Java", "SQL"],
    bg: "#F7F4EC",
    tilt: -1.4,
  },
  {
    number: "02",
    title: "Design & development",
    items: ["Next.js & React", "Vue & Nuxt", "Tailwind CSS", "React Native", "UI/UX Prototyping"],
    bg: "#F0D5CE",
    tilt: 1.1,
  },
  {
    number: "03",
    title: "Tools & workflow",
    items: ["Git & GitHub", "Figma", "Supabase & Firebase", "PostgreSQL", "Vercel & Expo"],
    bg: "#EDE4C9",
    tilt: -0.9,
  },
];

export const JOURNEY_DATA = {
  eyebrow: "LEARNING, BUILDING, GROWING",
  heading: "Education & experience",
  paragraphs: [
    "Currently pursuing a B.S. in Computer Science at Visayas State University, focusing on full-stack web engineering, mobile development, and human-centered software design.",
    "Beyond coursework, I work on university and community web/mobile systems as a Junior Software Developer, previously supported municipal database and mapping projects at the Baybay City MPDO, and actively lead student tech and game development initiatives on campus.",
  ],
  certifications: [
    {
      title: "Space Business Innovation Camp (SBIC)",
      issuer: "Philippine Space Agency (PhilSA)",
    },
    {
      title: "Full-Stack Web & Mobile Development",
      issuer: "Academic & Applied Project Releases",
    },
    {
      title: "Add your next certificate here",
      issuer: "Issuing Organization · Year",
    },
  ],
};

export const CONTACT_LINKS: ContactLink[] = [
  {
    number: "01",
    label: "beamolar125@gmail.com",
    href: "mailto:beamolar125@gmail.com",
    copyable: true,
  },
  {
    number: "02",
    label: "molar-bea",
    href: "https://github.com/molar-bea",
  },
  {
    number: "03",
    label: "Bea Molar",
    href: "https://linkedin.com",
  },
  {
    number: "04",
    label: "Bea Riña Molar",
    href: "https://facebook.com",
  },
];