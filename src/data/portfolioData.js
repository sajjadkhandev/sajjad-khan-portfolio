export const personalInfo = {
  name: "Sajjad Khan",
  firstName: "Sajjad",
  lastName: "Khan",
  role: "Full-Stack MERN Developer",
  status: "Available for Projects & Roles",
  location: {
    current: "Karachi, Pakistan",
    origin: "Waziristan, Pakistan",
    display: "Karachi, Pakistan (Orig. Waziristan)"
  },
  avatar: "/images/sajjad-portrait.jpg",
  tagline:
    "I build modern, responsive, and scalable web applications that transform ideas into meaningful digital experiences.",
  aboutSummary:
    "I'm a Full-Stack MERN Developer and Saylani Mass IT Training (SMIT) graduate, currently pursuing Computer Science studies. Based in Karachi, Pakistan with roots in Waziristan, I focus on building clean, responsive, real-world web applications using React.js, Node.js, Express.js, and MongoDB.",
  interests: [
    "Full-Stack Web Architecture",
    "Modern UI/UX & Interactive Design",
    "Scalable REST APIs",
    "Continuous Learning & Problem Solving"
  ],
  careerObjective:
    "To contribute to innovative software teams, startups, and international clients by building fast, maintainable, and user-centric MERN stack web applications.",
  social: {
    github: "https://github.com/sajjadkhandev",
    githubUsername: "sajjadkhandev",
    linkedin: "https://www.linkedin.com/in/sajjad-wazir-251a20361/",
    email: "sajjadwazir4459@gmail.com",
    phone: "03069122770",
    phoneDisplay: "+92 306 9122770",
    whatsapp: "https://wa.me/923069122770",
    whatsappDirect:
      "https://wa.me/923069122770?text=Hi%20Sajjad,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!"
  }
};

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" }
];

export const skillCategories = [
  {
    title: "Frontend Development",
    description: "Building responsive, accessible, and interactive user interfaces.",
    icon: "Layout",
    skills: [
      { name: "HTML5", iconName: "FileCode" },
      { name: "CSS3", iconName: "Layers" },
      { name: "JavaScript ES6+", iconName: "Code2" },
      { name: "React.js", iconName: "Atom" },
      { name: "Tailwind CSS", iconName: "Palette" },
      { name: "Bootstrap", iconName: "Grid" },
      { name: "GSAP", iconName: "Sparkles" }
    ]
  },
  {
    title: "Backend Development",
    description: "Architecting secure server-side APIs and authentication flows.",
    icon: "Server",
    skills: [
      { name: "Node.js", iconName: "Cpu" },
      { name: "Express.js", iconName: "Network" },
      { name: "REST APIs", iconName: "Workflow" },
      { name: "JWT Authentication", iconName: "ShieldCheck" }
    ]
  },
  {
    title: "Database",
    description: "Structuring reliable schemas and real-time cloud data layers.",
    icon: "Database",
    skills: [
      { name: "MongoDB", iconName: "Database" },
      { name: "Mongoose", iconName: "Layers" },
      { name: "Firebase", iconName: "Flame" }
    ]
  },
  {
    title: "Development Tools",
    description: "Modern version control, testing, and build tooling.",
    icon: "Terminal",
    skills: [
      { name: "Git", iconName: "GitBranch" },
      { name: "GitHub", iconName: "GitPullRequest" },
      { name: "VS Code", iconName: "Code2" },
      { name: "Postman", iconName: "Send" },
      { name: "Vite", iconName: "Zap" }
    ]
  }
];

export const marqueeTechs = [
  "React.js",
  "Next.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Mongoose",
  "JavaScript ES6+",
  "Tailwind CSS",
  "GSAP",
  "Firebase",
  "REST APIs",
  "JWT Auth",
  "Git",
  "GitHub",
  "Postman",
  "Bootstrap"
];

export const timelineData = [
  {
    title: "Web Development Graduation — Saylani Mass IT Training (SMIT)",
    organization: "Saylani Mass IT Training (SMIT)",
    type: "Education & Training",
    description:
      "Completed intensive hands-on Full-Stack MERN Web Development training covering modern frontend engineering, RESTful backend APIs, database design, and real-world project delivery."
  },
  {
    title: "Saylani Bootcamp & Hackathons",
    organization: "Saylani SMIT",
    type: "Bootcamp & Events",
    description:
      "Participated in Saylani Bootcamp and coding hackathons, collaborating under time constraints to build functional full-stack web applications and sharpen practical problem-solving."
  },
  {
    title: "Computer Science Studies",
    organization: "Karachi, Pakistan",
    type: "Academic",
    description:
      "Pursuing Computer Science studies to strengthen core foundations in algorithms, data structures, software engineering, and system design."
  },
  {
    title: "Certificate in Information Technology (CIT)",
    organization: "IT Certification",
    type: "Certification",
    description:
      "Completed foundational Certificate in Information Technology covering computing fundamentals, web basics, and practical productivity tools."
  },
  {
    title: "School Education",
    organization: "Waziristan & Karachi, Pakistan",
    type: "Foundation",
    description:
      "Completed school education with a strong interest in mathematics, logic, and computer technology."
  }
];

export const projectsData = [
  {
    id: "hunarmand-pakistan",
    title: "Hunarmand Pakistan",
    fullTitle: "Hunarmand Pakistan — Skilled Service Marketplace",
    category: "Full-Stack",
    stackGroup: "MERN Stack",
    status: "Live Production",
    image: "/images/projects/hunarmand-pakistan.png",
    tagline:
      "Connecting customers in Pakistan with trusted electricians, plumbers, AC technicians, and home repair experts.",
    description:
      "A live service marketplace bridging households and businesses in Pakistan with verified local technicians by city and trade, featuring instant WhatsApp and phone contact.",
    overview:
      "Hunarmand Pakistan is a digital service marketplace built to make finding reliable skilled tradespeople simple, transparent, and mobile-friendly across Pakistani cities.",
    problem:
      "Customers often struggle to quickly find trustworthy local technicians like electricians, plumbers, or AC mechanics with direct contact options.",
    solution:
      "Built a categorized, city-aware service directory with clean mobile-first navigation and one-tap WhatsApp and phone call actions.",
    challenges:
      "Ensuring fast mobile page loads and clear service categorization across multiple trades and cities.",
    highlights: [
      "Easy search by city and trade (electricians, plumbers, AC repair, carpenters, painters).",
      "One-tap WhatsApp chat and direct phone call for fast customer bookings.",
      "Clean, mobile-friendly design deployed live on Vercel."
    ],
    technologies: ["React.js", "Node.js", "Tailwind CSS", "REST APIs", "Vercel"],
    liveUrl: "https://hunarmand-pakistan.vercel.app",
    githubUrl: "https://github.com/sajjadkhandev/Hunarmand-Pakistan-Frontend"
  },
  {
    id: "wedding-management",
    title: "WedPlan / Wedding Management",
    fullTitle: "Wedding Management — Event Coordination System",
    category: "MERN Stack",
    stackGroup: "MERN Stack",
    status: "Live Production",
    image: "/images/projects/wedding-management.png",
    tagline:
      "All-in-one wedding planning platform to manage venues, vendors, guest lists, and event budgets.",
    description:
      "A complete wedding and event management web application designed to organize venue bookings, vendor coordination, guest RSVP lists, and dynamic budget tracking.",
    overview:
      "An end-to-end event coordination portal helping families and planners manage marriage celebrations with organized schedules and budget clarity.",
    problem:
      "Managing multiple venues, vendors, guest RSVPs, and expenses manually leads to scheduling conflicts and budget overruns.",
    solution:
      "Created a centralized dashboard combining vendor booking coordination, guest list RSVP tracking, and automated budget calculation.",
    challenges:
      "Structuring clean data relationships between events, vendors, and guest lists while keeping the UI intuitive.",
    highlights: [
      "Simple venue and vendor booking tracker with clear event schedules.",
      "Guest list & RSVP management with automatic budget calculation.",
      "Easy-to-use dashboard to track checklists and event milestones."
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    liveUrl: "https://wedding-managment-system.vercel.app",
    githubUrl: "https://github.com/sajjadkhandev"
  },
  {
    id: "car-rental",
    title: "Car Rent Management System",
    fullTitle: "Car Rental Management — Fleet & Booking Portal",
    category: "MERN Stack",
    stackGroup: "MERN Stack",
    status: "Live Production",
    image: "/images/projects/car-rental.png",
    tagline:
      "Online car booking and fleet management system with instant availability and pricing.",
    description:
      "An end-to-end car rental portal where customers browse available vehicles across Pakistani cities, select rental dates without overlap conflicts, and view transparent pricing.",
    overview:
      "A modern fleet reservation system built to streamline vehicle browsing, date-based availability checks, and customer booking confirmations.",
    problem:
      "Manual car rental bookings frequently suffer from double-booking conflicts and unclear duration pricing.",
    solution:
      "Implemented date-based booking validation with overlap prevention, clear vehicle specs, and automatic duration pricing.",
    challenges:
      "Handling date-range overlap checks cleanly and keeping the booking flow fast on mobile devices.",
    highlights: [
      "Clear vehicle catalog showing available cars, specs, and daily rates.",
      "Smart date selection that prevents double-booking and calculates total cost automatically.",
      "Customer booking summary with instant confirmation and rental history."
    ],
    technologies: ["React.js", "Node.js", "Tailwind CSS", "REST APIs", "Vercel"],
    liveUrl: "https://car-rent-managment.vercel.app",
    githubUrl: "https://github.com/sajjadkhandev"
  }
];

export const servicesData = [
  {
    title: "Frontend Development",
    description: "Modern, interactive React.js & Next.js interfaces with clean component architecture.",
    icon: "Layout"
  },
  {
    title: "Full-Stack MERN Development",
    description: "Complete web applications powered by MongoDB, Express.js, React.js, and Node.js.",
    icon: "Layers"
  },
  {
    title: "Responsive Website Development",
    description: "Pixel-accurate layouts that adapt seamlessly across mobile, tablet, and desktop.",
    icon: "Smartphone"
  },
  {
    title: "REST API Development",
    description: "Well-structured, scalable Node.js & Express.js endpoints for web and mobile apps.",
    icon: "Workflow"
  },
  {
    title: "Database Integration",
    description: "Reliable MongoDB & Mongoose schemas and Firebase integration for fast data access.",
    icon: "Database"
  },
  {
    title: "Authentication Systems",
    description: "Secure JWT authentication, protected routes, and role-based user access control.",
    icon: "ShieldCheck"
  },
  {
    title: "Website Optimization",
    description: "Performance tuning, SEO metadata, Core Web Vitals, and clean semantic markup.",
    icon: "Zap"
  },
  {
    title: "Portfolio Website Development",
    description: "Custom developer and business portfolios designed to impress clients and recruiters.",
    icon: "Sparkles"
  }
];

export const whyWorkWithMeData = [
  "Clean and maintainable code",
  "Responsive design for all devices",
  "Practical problem-solving mindset",
  "Full-Stack MERN development knowledge",
  "Clear & continuous communication",
  "Always eager to learn & deliver quality"
];
