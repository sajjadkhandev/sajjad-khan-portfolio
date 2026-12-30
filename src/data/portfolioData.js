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
  tagline: "I build fast, mobile-friendly websites and custom web applications that help businesses grow online—from clean design to secure backend systems.",
  bio: [
    "Passionate MERN Stack Developer based in Karachi, Pakistan, with hands-on experience building reliable, user-friendly websites and full-stack web applications.",
    "I focus on clean design, smooth performance, and easy-to-use features that solve real business problems."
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
    badge: "Full-Stack Web Development",
    description:
      "Building complete, business-ready websites and web applications using React.js, Node.js, Express.js, and MongoDB—covering everything from responsive design to secure data management.",
    highlights: [
      "Built fast, mobile-friendly websites that work smoothly on phones, tablets, and desktops.",
      "Created secure backend systems so websites can safely save data, manage users, and process bookings.",
      "Structured clean databases in MongoDB for fast loading and reliable record keeping.",
      "Delivered clean, well-organized code using Git for smooth updates and maintenance."
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Tailwind CSS", "JavaScript (ES6+)", "Git"]
  }
];

export const skillCategories = [
  {
    title: "Website Design & Frontend",
    description: "Creating clean, fast, and mobile-friendly screens that visitors love to use.",
    gradient: "from-[#1DCD9F]/15 via-[#2a9d8f]/08 to-transparent",
    borderHover: "hover:border-[#1DCD9F]/70",
    glowColor: "group-hover:shadow-[0_12px_30px_-6px_rgba(29,205,159,0.2)]",
    icon: "Layout",
    skills: [
      { name: "React.js", level: "Interactive UI", iconName: "Atom" },
      { name: "JavaScript (ES6+)", level: "Modern Web Logic", iconName: "Code2" },
      { name: "Tailwind CSS", level: "Clean Responsive Design", iconName: "Palette" },
      { name: "HTML5", level: "Page Structure", iconName: "FileCode" },
      { name: "CSS3", level: "Styling & Animations", iconName: "Layers" }
    ]
  },
  {
    title: "Backend & Data Management",
    description: "Building secure servers and databases that keep your business data safe and fast.",
    gradient: "from-[#2a9d8f]/15 via-[#1DCD9F]/08 to-transparent",
    borderHover: "hover:border-[#1DCD9F]/70",
    glowColor: "group-hover:shadow-[0_12px_30px_-6px_rgba(29,205,159,0.2)]",
    icon: "Server",
    skills: [
      { name: "Node.js", level: "Server Runtime", iconName: "Cpu" },
      { name: "Express.js", level: "Backend APIs", iconName: "Network" },
      { name: "MongoDB", level: "Secure Database", iconName: "Database" },
      { name: "REST APIs", level: "Data Connections", iconName: "Workflow" }
    ]
  },
  {
    title: "Development & Launch Tools",
    description: "Reliable tools for code quality, testing, and fast online deployment.",
    gradient: "from-[#1DCD9F]/15 via-[#222222]/20 to-transparent",
    borderHover: "hover:border-[#1DCD9F]/70",
    glowColor: "group-hover:shadow-[0_12px_30px_-6px_rgba(29,205,159,0.2)]",
    icon: "Terminal",
    skills: [
      { name: "Git", level: "Version Control", iconName: "GitBranch" },
      { name: "GitHub", level: "Code Hosting", iconName: "GitPullRequest" },
      { name: "Postman", level: "API Testing", iconName: "Send" },
      { name: "Vite", level: "Fast Build Tool", iconName: "Zap" }
    ]
  }
];

export const projectsData = [
  {
    id: "hunarmand-pakistan",
    title: "Hunarmand Pakistan — Skilled Service Marketplace",
    category: "Service Marketplace",
    badge: "Live Production App",
    tagline: "Connecting customers in Pakistan with trusted electricians, plumbers, AC technicians, and home repair experts.",
    description:
      "A live service marketplace that helps households and businesses easily find verified local technicians by city and service category, with instant WhatsApp and phone contact.",
    highlights: [
      "Easy search by city and trade (electricians, plumbers, AC repair, carpenters, painters).",
      "One-tap WhatsApp chat and direct phone call for fast customer bookings.",
      "Clean, mobile-friendly design deployed live on Vercel for fast loading."
    ],
    technologies: ["React.js", "Node.js", "Tailwind CSS", "Vercel", "REST APIs"],
    liveUrl: "https://hunarmand-pakistan.vercel.app",
    githubUrl: "https://github.com/sajjadkhandev/Hunarmand-Pakistan-Frontend",
    accentColor: "from-[#1DCD9F]/20 via-[#2a9d8f]/10 to-transparent",
    borderHover: "hover:border-[#1DCD9F]/70",
    glowHover: "hover:shadow-[0_14px_35px_-6px_rgba(29,205,159,0.25)]",
    iconColor: "text-[#1DCD9F]"
  },
  {
    id: "wedding-management",
    title: "Wedding Management — Event Coordination System",
    category: "Event Management",
    badge: "Live Production App",
    tagline: "All-in-one wedding planning platform to manage venues, vendors, guest lists, and event budgets.",
    description:
      "A complete wedding and event management website built to simplify planning. Helps families and event organizers track venue availability, manage vendor bookings, organize guest RSVPs, and stay on budget.",
    highlights: [
      "Simple venue and vendor booking tracker with clear event schedules.",
      "Guest list & RSVP management with automatic budget calculation.",
      "Easy-to-use dashboard to track checklists and event milestones."
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    liveUrl: "https://wedding-managment-system.vercel.app",
    githubUrl: "https://github.com/sajjadkhandev",
    accentColor: "from-[#2a9d8f]/20 via-[#1DCD9F]/10 to-transparent",
    borderHover: "hover:border-[#1DCD9F]/70",
    glowHover: "hover:shadow-[0_14px_35px_-6px_rgba(29,205,159,0.25)]",
    iconColor: "text-[#1DCD9F]"
  },
  {
    id: "car-rental",
    title: "Car Rental Management — Fleet & Booking Portal",
    category: "Rental & Fleet",
    badge: "Live Production App",
    tagline: "Online car booking and fleet management system with instant availability and pricing.",
    description:
      "A complete car rental website where customers can browse available vehicles across Pakistani cities, pick rental dates without double-booking conflicts, and see clear total pricing upfront.",
    highlights: [
      "Clear vehicle catalog showing available cars, specs, and daily rates.",
      "Smart date selection that prevents double-booking and calculates total cost automatically.",
      "Customer booking summary with instant confirmation and rental history."
    ],
    technologies: ["React.js", "Node.js", "Tailwind CSS", "Vercel", "REST APIs"],
    liveUrl: "https://car-rent-managment.vercel.app",
    githubUrl: "https://github.com/sajjadkhandev",
    accentColor: "from-[#1DCD9F]/15 via-[#2a9d8f]/08 to-transparent",
    borderHover: "hover:border-[#1DCD9F]/70",
    glowHover: "hover:shadow-[0_14px_35px_-6px_rgba(29,205,159,0.25)]",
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
