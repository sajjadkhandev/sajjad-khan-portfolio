export const personalInfo = {
  name: "Sajjad Khan",
  role: "MERN Stack Developer",
  status: "Available for work",
  experienceLevel: "~1 Year",
  location: {
    current: "Karachi, Pakistan",
    origin: "Waziristan, Pakistan",
    display: "Karachi, Pakistan (Orig. Waziristan)"
  },
  avatar: "/images/sajjad-khan.jpg",
  tagline: "MERN Stack Developer with 1 year of experience building modern and responsive web applications. I create clean, user-friendly, and scalable solutions using React.js, Node.js, Express.js, and MongoDB.",
  bio: [
    "Passionate MERN Stack Developer based in Karachi, originally from Waziristan, Pakistan. With roughly one year of focused, hands-on engineering experience, I specialize in architecting responsive user interfaces and robust server-side APIs.",
    "My development philosophy centers on writing clean, modular code, crafting predictable database structures, and building seamless digital experiences that solve real-world problems."
  ],
  social: {
    github: "https://github.com/sajjadkhandev",
    linkedin: "https://www.linkedin.com/in/sajjad-wazir-251a20361/",
    email: "sajjadwazir4459@gmail.com",
    phone: "03069122770",
    phoneDisplay: "+92 306 9122770",
    whatsapp: "https://wa.me/923069122770",
    whatsappDirect: "https://wa.me/923069122770?text=Hi%20Sajjad,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!"
  }
};

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" }
];

export const experienceData = [
  {
    role: "MERN Stack Developer",
    period: "1 Year",
    badge: "Full-Stack Engineering",
    description:
      "Developing full-stack web applications with React.js, Node.js, Express.js, and MongoDB. Creating reusable components, RESTful endpoints, database schemas, and maintainable codebases.",
    highlights: [
      "Engineered responsive, accessible single-page web applications utilizing modern React.js patterns and Tailwind CSS.",
      "Constructed RESTful HTTP APIs and middleware using Express.js and Node.js for reliable client-server communication.",
      "Designed and queried NoSQL database schemas using MongoDB and Mongoose, prioritizing data integrity and efficient queries.",
      "Employed modular component architecture and Git-based collaborative workflows for clean version control."
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Tailwind CSS", "JavaScript (ES6+)", "Git"]
  }
];

export const skillCategories = [
  {
    title: "Frontend Engineering",
    description: "Crafting fluid, pixel-perfect, and accessible user interfaces.",
    gradient: "from-[#1DCD9F]/20 via-[#2a9d8f]/10 to-transparent",
    borderHover: "hover:border-[#1DCD9F]/70",
    glowColor: "group-hover:shadow-[0_12px_30px_-6px_rgba(29,205,159,0.25)]",
    icon: "Layout",
    skills: [
      { name: "React.js", level: "Core Framework", iconName: "Atom" },
      { name: "JavaScript (ES6+)", level: "Modern Standards", iconName: "Code2" },
      { name: "Tailwind CSS", level: "Utility-First Styling", iconName: "Palette" },
      { name: "HTML5", level: "Semantic Markup", iconName: "FileCode" },
      { name: "CSS3", level: "Responsive Layouts", iconName: "Layers" }
    ]
  },
  {
    title: "Backend & Database",
    description: "Architecting resilient RESTful APIs and optimized database layers.",
    gradient: "from-[#2a9d8f]/25 via-[#1DCD9F]/10 to-transparent",
    borderHover: "hover:border-[#1DCD9F]/70",
    glowColor: "group-hover:shadow-[0_12px_30px_-6px_rgba(29,205,159,0.25)]",
    icon: "Server",
    skills: [
      { name: "Node.js", level: "Runtime Engine", iconName: "Cpu" },
      { name: "Express.js", level: "API Framework", iconName: "Network" },
      { name: "MongoDB", level: "NoSQL Database", iconName: "Database" },
      { name: "REST APIs", level: "HTTP Architecture", iconName: "Workflow" }
    ]
  },
  {
    title: "Tools & Workflow",
    description: "Modern development toolchains ensuring efficient delivery and versioning.",
    gradient: "from-[#1DCD9F]/20 via-[#222222]/30 to-transparent",
    borderHover: "hover:border-[#1DCD9F]/70",
    glowColor: "group-hover:shadow-[0_12px_30px_-6px_rgba(29,205,159,0.25)]",
    icon: "Terminal",
    skills: [
      { name: "Git", level: "Version Control", iconName: "GitBranch" },
      { name: "GitHub", level: "Code Collaboration", iconName: "GitPullRequest" },
      { name: "Postman", level: "API Verification", iconName: "Send" },
      { name: "Vite", level: "Modern Bundler", iconName: "Zap" }
    ]
  }
];

export const projectsData = [
  {
    id: "hunarmand-pakistan",
    title: "Hunarmand Pakistan — Skilled Service Marketplace",
    category: "Service Marketplace",
    badge: "Live Production App",
    tagline: "Digital marketplace connecting customers with verified skilled tradespeople across Pakistan.",
    description:
      "A production-ready digital service marketplace bridging Pakistani households and businesses with verified tradespeople—including electricians, plumbers, AC technicians, carpenters, and painters. Features categorized service directories, city-based technician browsing, direct WhatsApp inquiries, and fast phone dialing.",
    highlights: [
      "Verified tradespeople directory across major Pakistani cities with direct booking inquiries.",
      "Instant customer-to-artisan communication via WhatsApp direct chat and one-tap phone dialing.",
      "Mobile-first, lightning-fast UI deployed live on Vercel with clean responsive layouts."
    ],
    technologies: ["React.js", "Node.js", "Tailwind CSS", "Vercel", "REST APIs"],
    liveUrl: "https://hunarmand-pakistan.vercel.app",
    githubUrl: "https://github.com/sajjadkhandev/Hunarmand-Pakistan-Frontend",
    accentColor: "from-[#1DCD9F]/25 via-[#2a9d8f]/15 to-transparent",
    borderHover: "hover:border-[#1DCD9F]/70",
    glowHover: "hover:shadow-[0_14px_35px_-6px_rgba(29,205,159,0.3)]",
    iconColor: "text-[#1DCD9F]"
  },
  {
    id: "wedding-management",
    title: "Wedding Management — Event Coordination System",
    category: "Event Management",
    badge: "Full-Stack System",
    tagline: "End-to-end wedding coordination and event planning platform with vendor, venue, and guest RSVP tracking.",
    description:
      "A full-stack wedding planning and event management solution designed to organize marriage celebrations and banquets with precision. Manages vendor bookings, venue availability scheduling, interactive guest RSVP lists, and dynamic budget estimation.",
    highlights: [
      "Vendor and banquet booking coordination with interactive scheduling and availability tracking.",
      "Guest RSVP management, seating arrangements, and automated budget calculation module.",
      "Comprehensive dashboard with event milestones, checklist tracking, and administrative controls."
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    liveUrl: "https://wedding-managment-system.vercel.app",
    githubUrl: "https://github.com/sajjadkhandev",
    accentColor: "from-[#2a9d8f]/30 via-[#1DCD9F]/15 to-transparent",
    borderHover: "hover:border-[#1DCD9F]/70",
    glowHover: "hover:shadow-[0_14px_35px_-6px_rgba(29,205,159,0.3)]",
    iconColor: "text-[#1DCD9F]"
  },
  {
    id: "car-rental",
    title: "Car Rental Management — Fleet & Booking Portal",
    category: "Rental & Fleet",
    badge: "Live Production App",
    tagline: "Automated vehicle fleet reservation and rental operations platform with date collision prevention.",
    description:
      "An end-to-end car rental operations and booking management portal engineered to streamline vehicle fleet reservations. Features detailed vehicle catalogs across Pakistani cities, date-based booking workflows with conflict prevention, and transparent duration pricing calculation.",
    highlights: [
      "Real-time fleet inventory tracking with vehicle availability statuses and detailed specs.",
      "Date-based booking workflow with overlap prevention and automatic duration pricing calculation.",
      "Customer reservation dashboard with booking confirmation, rental history, and invoice generation."
    ],
    technologies: ["React.js", "Node.js", "Tailwind CSS", "Vercel", "REST APIs"],
    liveUrl: "https://car-rent-managment.vercel.app",
    githubUrl: "https://github.com/sajjadkhandev",
    accentColor: "from-[#1DCD9F]/20 via-[#2a9d8f]/10 to-transparent",
    borderHover: "hover:border-[#1DCD9F]/70",
    glowHover: "hover:shadow-[0_14px_35px_-6px_rgba(29,205,159,0.3)]",
    iconColor: "text-[#1DCD9F]"
  }
];

export const terminalCodeSnippets = [
  { line: "const developer = {", color: "text-indigo-400" },
  { line: '  name: "Sajjad Khan",', color: "text-slate-300" },
  { line: '  role: "MERN Stack Developer",', color: "text-cyan-400" },
  { line: '  location: "Karachi, Pakistan",', color: "text-emerald-400" },
  { line: '  roots: "Waziristan, Pakistan",', color: "text-emerald-400" },
  { line: '  experience: "~1 Year Full-Stack",', color: "text-amber-300" },
  { line: "  stack: ['MongoDB', 'Express', 'React', 'Node'],", color: "text-sky-300" },
  { line: '  status: "Available for high-impact opportunities",', color: "text-teal-300" },
  { line: "};", color: "text-indigo-400" }
];
