import { ProfileSchema, type Profile } from "./schema";

const rawProfile = {
  name: "Lucky Immanuel Sitanggang",
  handle: "Youngstg",
  role: "Software Engineer · AI & Full-stack",
  tagline: "I build AI and full-stack apps with accessibility at the core.",
  summary:
    "Informatics Engineering graduate from Institut Teknologi Sumatera (ITERA), GPA 3.77/4.00. At Karla Bionic I built an AAC app for children with cerebral palsy, and I trained a VideoMAE model that recognises 10 Indonesian Sign Language (SIBI) gestures at 97.2% accuracy. Open to Software Engineer and AI Engineer roles, available immediately.",
  availability: "Available immediately",
  location: "Bukittinggi, West Sumatra, Indonesia",
  email: "immanuelsgt@gmail.com",
  phone: "+62 831-8156-8152",
  resumeUrl: "/cv.pdf",
  socials: [
    {
      id: "github",
      label: "GitHub",
      handle: "@Youngstg",
      url: "https://github.com/Youngstg",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "Lucky Immanuel",
      url: "https://linkedin.com/in/luckyimmanuel",
    },
    {
      id: "email",
      label: "Email",
      handle: "immanuelsgt@gmail.com",
      url: "mailto:immanuelsgt@gmail.com",
    },
    {
      id: "cv",
      label: "CV",
      handle: "Download PDF",
      url: "/cv.pdf",
    },
  ],
  quickStats: [
    { label: "GPA", value: "3.77" },
    { label: "Roles held", value: "6" },
    { label: "SIBI accuracy", value: "97.2%" },
  ],
  about: {
    paragraphs: [
      "I'm an Informatics Engineering graduate from ITERA (2022–2026, GPA 3.77/4.00) who cares about technology that people with different abilities can actually use. My work spans mobile apps, computer vision, web platforms, and networking labs.",
      "At Karla Bionic I built an AAC communication app for children with Level 3 cerebral palsy. In my thesis I trained a VideoMAE-based recogniser for Indonesian Sign Language. I have also built web products for KM ITERA with Laravel and REST APIs, and shipped full-stack tools with Next.js, PostGIS, Firebase, and self-hosted object storage.",
      "I focus on real-world problems through intelligent automation, pragmatic system design, and continuous testing. I'm looking for Software Engineer or AI Engineer roles where I can build impactful technology products with real users.",
    ],
    quote: "Technology should close capability gaps, not widen them.",
    cards: [
      {
        title: "How I build",
        body: "I start from the user's real constraints, then choose the simplest architecture that is reliable and accessible.",
      },
      {
        title: "What drives me",
        body: "Inclusive tools, intelligent automation, and software that works for real people in real conditions.",
      },
    ],
  },
  skillGroups: [
    {
      id: "frontend",
      title: "Frontend",
      kicker: "Interfaces that stay out of the way",
      skills: [
        { name: "React / Next.js", level: "Advanced", note: "KosMatch, CareCircle, portfolio" },
        { name: "TypeScript / JavaScript", level: "Advanced", note: "SIBI demo, CuteSnaps, DIGO" },
        { name: "Tailwind CSS", level: "Advanced", note: "KosMatch, KM ITERA, portfolio" },
        { name: "HTML & CSS", level: "Advanced", note: "AllAround, coursework archive" },
        { name: "Laravel Blade", level: "Intermediate", note: "KM ITERA" },
      ],
    },
    {
      id: "backend",
      title: "Backend & Data",
      kicker: "Boring where it matters",
      skills: [
        { name: "Laravel / PHP", level: "Intermediate", note: "KM ITERA" },
        { name: "Node.js APIs", level: "Intermediate", note: "DIGO, Next.js routes" },
        { name: "MySQL / PostgreSQL", level: "Intermediate", note: "CareCircle, KosMatch" },
        { name: "Prisma ORM", level: "Intermediate", note: "CareCircle" },
        { name: "PostGIS", level: "Intermediate", note: "KosMatch" },
        { name: "Firebase", level: "Advanced", note: "Karla AAC, DIGO, Hoax Detection" },
      ],
    },
    {
      id: "mobile",
      title: "Mobile",
      kicker: "Built for thumbs, tested with users",
      skills: [
        { name: "React Native / Expo", level: "Advanced", note: "Karla AAC, FaceControl" },
        { name: "Expo Router", level: "Advanced", note: "Karla AAC" },
        { name: "Kotlin / Compose", level: "Elementary", note: "CoffeeOS ERP" },
        { name: "Flutter / Dart", level: "Elementary", note: "Cendikiawan" },
      ],
    },
    {
      id: "ai",
      title: "AI & Vision",
      kicker: "Models that meet messy reality",
      skills: [
        { name: "Python", level: "Advanced", note: "SIBI, FaceFit, EDA" },
        { name: "PyTorch / Transformers", level: "Intermediate", note: "SIBI Recognition" },
        { name: "OpenCV", level: "Advanced", note: "GERAKIN, FaceFit, CuteSnaps" },
        { name: "MediaPipe", level: "Intermediate", note: "FaceFit, CuteSnaps" },
        { name: "scikit-learn", level: "Intermediate", note: "EDA, SmartFit, XGBoost" },
        { name: "Google Gemini API", level: "Intermediate", note: "DIGO" },
      ],
    },
    {
      id: "tools",
      title: "Tools & Accessibility",
      kicker: "Ship it, then make it usable",
      skills: [
        { name: "Git / GitHub", level: "Advanced", note: "Every project" },
        { name: "Linux / Ubuntu", level: "Advanced", note: "VPS, MinIO, Postfix labs" },
        { name: "VPS / Nginx", level: "Intermediate", note: "KosMatch, CareCircle" },
        { name: "Cisco Packet Tracer", level: "Intermediate", note: "Network lab assistant" },
        { name: "Postfix / SMTP", level: "Intermediate", note: "Network lab assistant" },
        { name: "Accessible UI & UX", level: "Advanced", note: "Karla AAC, portfolio" },
      ],
    },
  ],
  experience: [
    {
      id: "karla-bionic",
      role: "Mobile Developer Intern",
      org: "Karla Bionic",
      period: "Jun 2025 — Aug 2025",
      location: "Indonesia · Internship",
      type: "work",
      summary:
        "Built an AAC mobile application for children with Level 3 cerebral palsy using React Native and Firebase.",
      highlights: [
        "Designed a landscape interface with large communication buttons shaped around the child's motor and visual comfort.",
        "Implemented real-time parent monitoring with push notifications and role-based parent/child flows.",
        "Configured EAS builds and delivered a production-ready app tailored to the child and guardian.",
      ],
    },
    {
      id: "km-itera",
      role: "Specialist Staff — Web & IT Development",
      org: "KM ITERA",
      period: "Feb 2025 — Dec 2025",
      location: "Bandar Lampung, Indonesia",
      type: "work",
      summary:
        "Improved the university and organisation web presence while leading digitalisation initiatives.",
      highlights: [
        "Built interactive Laravel interfaces and integrated REST APIs for campus products.",
        "Improved UX, accessibility, and search visibility across public-facing pages.",
        "Led digitalisation of inter-organisation activities and technical seminars.",
      ],
    },
    {
      id: "network-lab",
      role: "Computer Network Laboratory Assistant",
      org: "ITERA",
      period: "Sep 2025 — Dec 2025",
      location: "Bandar Lampung, Indonesia",
      type: "work",
      summary:
        "Guided 30–50 students through practical networking configurations.",
      highlights: [
        "Coached VLAN, DHCP, and wireless access point configuration with Cisco technologies.",
        "Helped students deploy Linux mail servers with SMTP and Postfix.",
      ],
    },
    {
      id: "tbfo",
      role: "Teaching Assistant — Formal Languages & Automata Theory",
      org: "ITERA",
      period: "Sep 2024 — Dec 2024",
      location: "Bandar Lampung, Indonesia",
      type: "work",
      summary:
        "Connected lecturers and students for one of the department's most theoretical courses.",
      highlights: [
        "Managed substitute classes and assessment coordination.",
        "Ran tutoring sessions on DFA/NFA, grammars, and formal computation models.",
      ],
    },
    {
      id: "pks-lab",
      role: "Laboratory Assistant — PKS 1 & 2",
      org: "ITERA",
      period: "Aug 2023 — Dec 2024",
      location: "Bandar Lampung, Indonesia",
      type: "work",
      summary:
        "Supported introductory computing and software practicums for 70–120 students.",
      highlights: [
        "Prepared instructional materials and owned grading for tasks, practicums, and quizzes across semesters.",
        "Designed programming assessments together with faculty using C++ and Python.",
      ],
    },
    {
      id: "hmif",
      role: "Staff PPK",
      org: "HMIF ITERA",
      period: "Aug 2023 — Dec 2024",
      location: "Bandar Lampung, Indonesia",
      type: "organization",
      summary:
        "Organised academic and industry-facing events for the informatics student association.",
      highlights: [
        "Led Thesis Expo as Head of Event for 100+ attendees.",
        "Coordinated FTI Expo and seminars with industry and academic speakers.",
      ],
    },
  ],
  education: {
    id: "itera",
    institution: "Institut Teknologi Sumatera (ITERA)",
    degree: "Bachelor of Informatics Engineering",
    period: "Aug 2022 — Jun 2026",
    location: "Bandar Lampung, Indonesia",
    grade: "3.77 / 4.00",
    honors: "Cum Laude",
    coursework: [
      "Artificial Intelligence",
      "Computer Vision",
      "Database Systems",
      "Computer Networks",
      "Object-Oriented Software Engineering",
    ],
  },
  achievements: [
    {
      id: "aws",
      title: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      description:
        "Foundational certification covering cloud concepts, AWS services, security, architecture, pricing, and support.",
      kind: "certificate",
      url: "/certificates/aws-cloud-practitioner.pdf",
    },
    {
      id: "toefl",
      title: "TOEFL ITP — 513",
      issuer: "ITERA Language Center",
      description:
        "English proficiency score of 513 on the ITP assessment.",
      kind: "certificate",
      url: "/certificates/toefl-itp.pdf",
    },
    {
      id: "cum-laude",
      title: "Cum Laude",
      issuer: "Institut Teknologi Sumatera",
      description:
        "Graduated with a 3.77/4.00 GPA in Informatics Engineering.",
      kind: "milestone",
      url: "",
    },
    {
      id: "gerakin-award",
      title: "3rd Place — Campus Prototype Competition",
      issuer: "ITERA",
      description:
        "Awarded for GERAKIN, a computer-vision game that encourages children to exercise through motion detection.",
      kind: "award",
      url: "",
    },
    {
      id: "sibi-milestone",
      title: "97.18% SIBI Recognition Accuracy",
      issuer: "Undergraduate Thesis",
      description:
        "Best experiment across a 1,000-video dataset and 10 Indonesian Sign Language gesture classes.",
      kind: "milestone",
      url: "https://github.com/Youngstg/SIBI-Classification-VideoMAE",
    },
    {
      id: "thesis-expo",
      title: "Head of Event — Thesis Expo",
      issuer: "HMIF ITERA",
      description:
        "Directed planning through execution for a 100+ attendee academic expo.",
      kind: "milestone",
      url: "",
    },
  ],
} satisfies Profile;

export const profile: Profile = ProfileSchema.parse(rawProfile);
export const skillLevelValue: Record<(typeof profile.skillGroups)[number]["skills"][number]["level"], number> = {
  Beginner: 1,
  Elementary: 2,
  Intermediate: 3,
  Advanced: 4,
  Expert: 5,
};
