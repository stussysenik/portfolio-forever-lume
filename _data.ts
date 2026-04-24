export const profile = {
  name: "Stüssy Senik",
  taglines: [
    { lang: "de", text: "Design Engineer · Creative Producer" },
    { lang: "ja", text: "クリエイティブ・テクノロジスト" },
  ],
  shortBio:
    "Building at the intersection of engineering, creative production, and design — from code to camera",
  longBio: `I'm a formally trained Software Engineer turned Artist & self-taught Designer with over 8 years of experience crafting delight through impactful interfaces, experiences & artifacts.

My practice focuses on the application of computational techniques as a tool to augment the design & art direction process. I'm a creator at heart & I'm deeply passionate about:

a) Building platforms & systems that enable creation, encourage tinkering while empowering businesses and individual creators

b) Designing novel, effective interactive experiences that challenge the status quo`,
  location: "NYC / PRAGUE",
  available: true,
  email: "itsmxzou@gmail.com",
  edition: "01",
  createdDate: "January 2026",
};

export const socialLinks = [
  {
    label: "soundcloud",
    url: "https://on.soundcloud.com/b7PpyyqCuScmugtNZc",
  },
  { label: "imdb", url: "https://www.imdb.com/name/nm14502866/" },
  { label: "github", url: "https://github.com/stussysenik" },
  { label: "linkedin", url: "https://www.linkedin.com/in/mxzou" },
  { label: "instagram", url: "https://instagram.com/mx.zou" },
  { label: "x", url: "https://x.com/mx_zou" },
  { label: "dribbble", url: "#" },
  { label: "behance", url: "#" },
  { label: "letterboxd", url: "#" },
  { label: "storygraph", url: "#" },
  { label: "email", url: `mailto:${profile.email}` },
];

export const works = [
  {
    year: 2026,
    month: 1,
    title: "mymind.com clone",
    links: [
      {
        label: "personal software",
        url: "https://curate-your-own-network.stussysenik.com",
      },
    ],
    featured: "orange",
    category: "personal software",
  },
  {
    year: 2026,
    month: 1,
    title: "iPod emulator",
    links: [{ label: "link", url: "https://ipod-music.vercel.app" }],
    featured: "cloud",
    category: "tool",
    tools: ["JavaScript", "WebGL", "ARKit"],
  },
  {
    year: 2026,
    month: 1,
    title: "spinning wheel AR face filter lottery",
    links: [
      { label: "try here", url: "https://spinning-wheel-filter.vercel.app" },
    ],
    featured: "ocean",
    category: "tool",
    tools: ["JavaScript", "WebGL", "ARKit"],
  },
  {
    year: 2025,
    month: 12,
    title: "uyr-problem",
    links: [{ label: "cooking", url: "https://uyr-problem.vercel.app" }],
    featured: "cloud",
    category: "tool",
    tools: ["JavaScript", "WebGL"],
  },
  {
    year: 2025,
    month: 12,
    title: "infinite checklist",
    links: [{ label: "todo", url: "https://infinite-checklist.vercel.app" }],
    category: "tool",
  },
  {
    year: 2025,
    month: 12,
    title: "typewriter that doesn't delete, or can't go back",
    links: [
      { label: "try here", url: "https://clean-writer.vercel.app" },
    ],
    featured: "gold",
    category: "tool",
  },
  {
    year: 2025,
    month: 12,
    title: "ARE YOU HAVING A CREATIVE BLOCK?",
    links: [{ label: "link", url: "https://creative-block.vercel.app" }],
    featured: "ocean",
    category: "art",
  },
  {
    year: 2025,
    month: 12,
    title: "AR b-boy filter",
    links: [{ label: "link", url: "https://bboy-filter.vercel.app" }],
    featured: "pink",
    category: "AR/XR",
  },
  {
    year: 2024,
    month: 11,
    title: "PH-213 - Electricity, Current and Magnetism concepts viz",
    links: [{ label: "https", url: "https://ph213.vercel.app" }],
    featured: "electric-green",
    category: "science",
  },
  {
    year: 2025,
    month: 2,
    title: "DVD corner video animation",
    links: [
      { label: "link", url: "https://dvd-video-animation.vercel.app" },
    ],
    category: "art",
    tools: ["Three.js", "WebGL"],
  },
  {
    year: 2024,
    month: 10,
    title: "@WAVELENGTH RADIO",
    links: [
      { label: "link", url: "https://wavelength-radio.vercel.app" },
    ],
    featured: "cloud",
    category: "music DJ",
  },
];

export const talks = [
  {
    year: 2025,
    month: 12,
    title: "26' season",
    links: [{ label: "info", url: "#" }],
  },
];

export const interviews = [
  {
    year: 2025,
    month: 12,
    title: "good things are coming (soon)",
    links: [{ label: "link", url: "#" }],
  },
];

export const skills = [
  { name: "Motion Design", category: "design", proficiency: 0.85, yearsUsed: 6 },
  { name: "UX & Product Design", category: "design", proficiency: 0.75, yearsUsed: 5 },
  { name: "Visual Design", category: "design", proficiency: 0.9, yearsUsed: 8 },
  { name: "Sound Design", category: "design", proficiency: 0.7, yearsUsed: 4 },
  { name: "3D & CGI", category: "design", proficiency: 0.8, yearsUsed: 5 },
  { name: "Unreal Engine", category: "technology", proficiency: 0.75, yearsUsed: 3 },
  { name: "Rhino & Grasshopper", category: "technology", proficiency: 0.7, yearsUsed: 4 },
  { name: "WebGPU & WASM", category: "technology", proficiency: 0.8, yearsUsed: 3 },
  { name: "Three.js & WebGL", category: "technology", proficiency: 0.85, yearsUsed: 5 },
  { name: "Hardware & Sensors", category: "technology", proficiency: 0.65, yearsUsed: 3 },
  { name: "Creative Coding", category: "technology", proficiency: 0.9, yearsUsed: 8 },
  { name: "Art Direction", category: "art", proficiency: 0.85, yearsUsed: 6 },
  { name: "Filmmaking", category: "art", proficiency: 0.8, yearsUsed: 5 },
  { name: "Lighting Design", category: "art", proficiency: 0.75, yearsUsed: 4 },
  { name: "Digital Fabrication", category: "art", proficiency: 0.6, yearsUsed: 2 },
  { name: "Illustration", category: "art", proficiency: 0.7, yearsUsed: 6 },
];

export const tools = [
  { name: "Unreal Engine 5", category: "software", expertise: "proficient", url: "https://unrealengine.com" },
  { name: "Rhino 3D", category: "software", expertise: "proficient" },
  { name: "Blender", category: "software", expertise: "expert" },
  { name: "Cinema 4D", category: "software", expertise: "proficient" },
  { name: "After Effects", category: "software", expertise: "expert" },
  { name: "DaVinci Resolve", category: "software", expertise: "proficient" },
  { name: "Figma", category: "software", expertise: "expert" },
  { name: "Ableton Live", category: "software", expertise: "proficient" },
  { name: "TouchDesigner", category: "software", expertise: "learning" },
  { name: "TypeScript", category: "language", expertise: "expert" },
  { name: "Python", category: "language", expertise: "proficient" },
  { name: "Rust", category: "language", expertise: "learning" },
  { name: "GLSL/WGSL", category: "language", expertise: "proficient" },
  { name: "C++", category: "language", expertise: "learning" },
  { name: "Three.js", category: "framework", expertise: "expert" },
  { name: "SvelteKit", category: "framework", expertise: "expert" },
  { name: "React", category: "framework", expertise: "proficient" },
  { name: "WebGPU", category: "framework", expertise: "proficient" },
  { name: "Arduino", category: "hardware", expertise: "proficient" },
  { name: "Raspberry Pi", category: "hardware", expertise: "proficient" },
  { name: "ARRI / RED Cameras", category: "hardware", expertise: "proficient" },
];

export const processSteps = [
  {
    number: "01",
    title: "Research & Discovery",
    description:
      "Deep dive into the problem space. Understand constraints, audit existing solutions, identify opportunities.",
    ascii: `
┌─────────┐
│ OBSERVE │
│  & MAP  │
└────┬────┘
     ↓`,
  },
  {
    number: "02",
    title: "Prototype & Explore",
    description:
      "Rapid iteration through code sketches, visual experiments, and technical proof-of-concepts.",
    ascii: `
┌─────────┐
│  BUILD  │
│  BREAK  │
│ REBUILD │
└────┬────┘
     ↓`,
  },
  {
    number: "03",
    title: "Refine & Polish",
    description:
      "Transform rough prototypes into production-ready artifacts. Details matter.",
    ascii: `
┌─────────┐
│ ITERATE │
│ ITERATE │
│ ITERATE │
└────┬────┘
     ↓`,
  },
  {
    number: "04",
    title: "Ship & Document",
    description:
      "Deploy to the world. Write about the journey. Share the source.",
    ascii: `
┌─────────┐
│ RELEASE │
│ & SHARE │
└─────────┘`,
  },
];

export const cvData = {
  name: 'MENGXUAN "SENIK" ZOU',
  jobTitle: "Design Engineer & Creative Producer",
  email: "itsmxzou@gmail.com",
  url: "https://www.stussysenik.com",
  sameAs: [
    "https://github.com/stussysenik",
    "https://www.linkedin.com/in/mxzou",
    "https://instagram.com/mx.zou",
    "https://www.imdb.com/name/nm14502866/",
    "https://mengxuanzou.com",
    "https://mxzou.com",
  ],
  summary:
    "Polymath engineer at the convergence of software, film, music, and design. Formally trained at Cooper Union and FAMU Prague, with production experience spanning B2B product engineering, simultaneous translation across 4 languages, community radio, and EU-funded filmmaking. Building tools and experiences for 1 billion people in mind.",
  languages: [
    { name: "EN", level: "Native / Fluent" },
    { name: "中文 ZH", level: "Native" },
    { name: "CZ", level: "Fluent" },
    { name: "DE", level: "Conversational" },
  ],
  knowsAbout: [
    { name: "Creative Coding", proficiency: 0.9 },
    { name: "Visual Design", proficiency: 0.9 },
    { name: "Three.js & WebGL", proficiency: 0.85 },
    { name: "Motion Design", proficiency: 0.85 },
    { name: "Art Direction", proficiency: 0.85 },
    { name: "WebGPU & WASM", proficiency: 0.8 },
    { name: "Filmmaking", proficiency: 0.8 },
    { name: "3D & CGI", proficiency: 0.8 },
    { name: "UX & Product Design", proficiency: 0.75 },
  ],
  workExperience: [
    {
      id: "exp-1",
      type: "work",
      title: "AI/ML Growth Product Design Engineer",
      organization: "Attendu",
      location: "Prague, Czechia",
      startDate: "2026-02",
      endDate: "present",
      description:
        "Shipping production-ready B2B features for high-trust coding scenarios; contributed to product reaching #1 Product of the Day on Product Hunt (Sep 2025)",
      highlights: [
        "Rapid-building production-ready software for B2B high-trust, risk, safety and resilience coding scenarios",
        "T-shaped development spanning QA assurance and product ownership",
        "Setting leadership in the Czech market for parallel agent development and DevOps",
      ],
      tools: ["TypeScript", "SvelteKit", "AI/ML", "DevOps"],
    },
    {
      id: "exp-2",
      type: "work",
      title: "Growth Hacker",
      organization: "@WAVELENGTH RADIO",
      location: "New York, United States",
      startDate: "2024-09",
      endDate: "present",
      description:
        'Founded and grew a global radio community platform inspired by Virgil Abloh\'s legacy, producing pocket-sized audio experiences',
      highlights: [
        "Built wavelengthradio.media — a global site for radio community listeners",
        'Produced "digital Letters" — a series of pocket-sized audio experiences tunneling past, present, and future',
      ],
      url: "https://www.wavelengthradio.media",
    },
    {
      id: "exp-3",
      type: "work",
      title: "Business Development Translator",
      organization: "Dahua Technology",
      location: "Budapest, Hungary",
      startDate: "2025-10",
      endDate: "2026-02",
      description:
        "Managed bilingual communication (Chinese to Czech) for 100+ attendees at a B2B event covering AI/ML camera monitoring and chip technology advancements",
      highlights: [
        "Facilitated smooth cross-cultural communication for B2B camera monitoring systems and AI/ML technology presentations",
      ],
    },
    {
      id: "exp-4",
      type: "work",
      title: "Simultaneous Translator",
      organization: "RIWAY International",
      location: "Singapore",
      startDate: "2021-01",
      endDate: "2022-03",
      description:
        "Simultaneously translated multi-day conference events (500+ attendees) across English, Chinese, and Czech — covering medical, business, and negotiation topics",
      highlights: [
        "Translated several multi-day conferences with 500+ attendees across EN/ZH/CZ",
        "Covered medical health, business sales, and negotiation subject matter",
      ],
    },
    {
      id: "exp-5",
      type: "work",
      title: "Project Program Coordinator",
      organization: "Flip Makers",
      location: "Remote",
      startDate: "2020-03",
      endDate: "2021-03",
      description:
        "Led a remote global team of designers and developers in response to COVID-19, polishing and redesigning NGO brand identities to support the global economy",
      highlights: [
        "Coordinated a global remote team of designers/developers during COVID-19",
        "Redesigned multiple NGO brand identities to support economic recovery",
      ],
    },
    {
      id: "exp-6",
      type: "work",
      title: "Junior Frontend Software Engineer",
      organization: "Attendu",
      location: "Prague, Czechia",
      startDate: "2019-05",
      endDate: "2019-08",
      description:
        "Built responsive event platforms for IKEA and Vodafone using Vue.js, serving internal team-building programmes",
      highlights: [
        "Worked with clients like IKEA and Vodafone on custom event website solutions",
        "Delivered responsive web design, Vue.js development, REST API integration, and content management",
      ],
      tools: ["Vue.js", "REST API", "Postman", "CSS"],
    },
    {
      id: "exp-7",
      type: "work",
      title: "Steadicam Operator & Location Scout",
      organization: "IMAGE.IN / EU-funded (OPU)",
      location: "Prague, Czechia",
      startDate: "2018-12",
      endDate: "2019-05",
      description:
        "Contributed to a UNICEF-funded humanitarian filmmaking project teaching audio-visual skills to children from migrant backgrounds in Czechia",
      highlights: [
        "Taught beginner filmmaking skills to children from migrant backgrounds",
        "Operated steadicam and scouted locations for EU-funded productions",
      ],
    },
  ],
  education: [
    {
      id: "edu-1",
      type: "education",
      title: "Engineering Technology",
      organization: "The Cooper Union for the Advancement of Science and Art",
      location: "New York, NY",
      startDate: "2022-09",
      endDate: "2025-05",
      description:
        "Dropped out junior year to self-learn advanced computer science topics — deep learning, computer vision, and systems engineering",
    },
    {
      id: "edu-2",
      type: "education",
      title: "AAS, Film Production & Creative Management",
      organization: "Academy of Performing Arts in Prague (FAMU)",
      location: "Prague, Czechia",
      startDate: "2021-07",
      endDate: "2022-07",
      description:
        "Film production and creative management at one of the oldest film schools in Europe",
    },
    {
      id: "edu-3",
      type: "education",
      title: "High School Diploma, Liberal Arts",
      organization: "Northfield Mount Hermon",
      location: "Gill, MA",
      startDate: "2019-08",
      endDate: "2021-05",
    },
    {
      id: "edu-4",
      type: "education",
      title: "High School Diploma, Liberal Arts",
      organization: "Gymnázium Altis",
      location: "Prague, Czechia",
      startDate: "2015-09",
      endDate: "2019-06",
    },
  ],
  awards: [
    {
      id: "award-1",
      type: "award",
      title: "#1 Product of the Day",
      organization: "Product Hunt",
      startDate: "2025-09",
      description: "Attendu — recognized as the top product launch of the day",
    },
  ],
};

export const navLinks = [
  { label: "works", url: "/works/" },
  { label: "talks", url: "/talks/" },
  { label: "cv", url: "/cv/" },
  { label: "process", url: "/process/" },
  { label: "terminal", url: "/terminal/" },
];

export const siteConfig = {
  name: profile.name,
  title: profile.name,
  tagline: profile.taglines[0].text,
};
