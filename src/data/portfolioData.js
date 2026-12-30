export const personalInfo = {
  name: "Sajjad Khan",
  firstName: "Sajjad",
  lastName: "Khan",
  role: "Full-Stack MERN Developer",
  status: "Full-Stack Developer",
  experienceLevel: "~1 Year",
  location: {
    current: "Karachi, Pakistan",
    origin: "Waziristan, Pakistan",
    display: "Karachi, Pakistan (Orig. Waziristan)"
  },
  avatar: "/images/sajjad-portrait.jpg",
  tagline:
    "I'm a passionate Full-Stack MERN Developer from Karachi, Pakistan. I build modern, responsive and scalable web applications.",
  aboutSummary:
    "I'm a passionate Full-Stack MERN Developer, trained at Saylani Mass IT Training (SMIT). I'm a Computer Science student from Karachi, Pakistan with Waziristan roots. I love building real-world web applications and constantly learning new technologies.",
  bio: [
    "I'm a passionate Full-Stack MERN Developer, trained at Saylani Mass IT Training (SMIT). I'm a Computer Science student from Karachi, Pakistan with Waziristan roots.",
    "I love building real-world web applications with clean code, responsive interfaces, and scalable backend systems."
  ],
  social: {
    github: "https://github.com/sajjadkhandev",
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
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" }
];

export const experienceData = [
  {
    role: "Full-Stack MERN Developer",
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
    title: "Frontend",
    description: "HTML5, CSS3, JavaScript, React.js, Tailwind CSS",
    gradient: "from-[#10e870]/15 via-[#1DCD9F]/05 to-transparent",
    icon: "Layout",
    skills: [
      { name: "React.js", level: "Interactive UI", iconName: "Atom" },
      { name: "JavaScript (ES6+)", level: "Modern Logic", iconName: "Code2" },
      { name: "Tailwind CSS", level: "Responsive UI", iconName: "Palette" },
      { name: "HTML5", level: "Semantic Markup", iconName: "FileCode" },
      { name: "CSS3", level: "Modern Layouts", iconName: "Layers" }
    ]
  },
  {
    title: "Backend",
    description: "Node.js, Express.js, REST APIs",
    gradient: "from-[#10e870]/15 via-[#1DCD9F]/05 to-transparent",
    icon: "Server",
    skills: [
      { name: "Node.js", level: "Runtime", iconName: "Cpu" },
      { name: "Express.js", level: "Backend APIs", iconName: "Network" },
      { name: "REST APIs", level: "API Architecture", iconName: "Workflow" }
    ]
  },
  {
    title: "Database",
    description: "MongoDB, Mongoose",
    gradient: "from-[#10e870]/15 via-[#1DCD9F]/05 to-transparent",
    icon: "Database",
    skills: [
      { name: "MongoDB", level: "NoSQL Database", iconName: "Database" },
      { name: "Mongoose", level: "Data Modeling", iconName: "Layers" }
    ]
  },
  {
    title: "Tools",
    description: "Git, GitHub, Postman, Vite",
    gradient: "from-[#10e870]/15 via-[#1DCD9F]/05 to-transparent",
    icon: "Terminal",
    skills: [
      { name: "Git", level: "Version Control", iconName: "GitBranch" },
      { name: "GitHub", level: "Code Hosting", iconName: "GitPullRequest" },
      { name: "Postman", level: "API Testing", iconName: "Send" },
      { name: "Vite", level: "Fast Bundler", iconName: "Zap" }
    ]
  }
];

export const projectsData = [
  {
    id: "hunarmand-pakistan",
    title: "Hunarmand Pakistan",
    fullTitle: "Hunarmand Pakistan — Skilled Service Marketplace",
    category: "Service Marketplace",
    badge: "Live Production App",
    image: "/images/projects/hunarmand-pakistan.png",
    tagline:
      "Connecting customers in Pakistan with trusted electricians, plumbers, AC technicians, and home repair experts.",
    description:
      "A live service marketplace that helps households and businesses easily find verified local technicians by city and service category, with instant WhatsApp and phone contact.",
    highlights: [
      "Easy search by city and trade (electricians, plumbers, AC repair, carpenters, painters).",
      "One-tap WhatsApp chat and direct phone call for fast customer bookings.",
      "Clean, mobile-friendly design deployed live on Vercel for fast loading."
    ],
    technologies: ["React.js", "Node.js", "Tailwind CSS", "Vercel", "REST APIs"],
    liveUrl: "https://hunarmand-pakistan.vercel.app",
    githubUrl: "https://github.com/sajjadkhandev/Hunarmand-Pakistan-Frontend"
  },
  {
    id: "wedding-management",
    title: "Wedding Management",
    fullTitle: "Wedding Management — Event Coordination System",
    category: "Event Management",
    badge: "Live Production App",
    image: "/images/projects/wedding-management.png",
    tagline:
      "All-in-one wedding planning platform to manage venues, vendors, guest lists, and event budgets.",
    description:
      "A complete wedding and event management website built to simplify planning. Helps families and event organizers track venue availability, manage vendor bookings, organize guest RSVPs, and stay on budget.",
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
    title: "Car Rental Management",
    fullTitle: "Car Rental Management — Fleet & Booking Portal",
    category: "Rental & Fleet",
    badge: "Live Production App",
    image: "/images/projects/car-rental.png",
    tagline:
      "Online car booking and fleet management system with instant availability and pricing.",
    description:
      "A complete car rental website where customers can browse available vehicles across Pakistani cities, pick rental dates without double-booking conflicts, and see clear total pricing upfront.",
    highlights: [
      "Clear vehicle catalog showing available cars, specs, and daily rates.",
      "Smart date selection that prevents double-booking and calculates total cost automatically.",
      "Customer booking summary with instant confirmation and rental history."
    ],
    technologies: ["React.js", "Node.js", "Tailwind CSS", "Vercel", "REST APIs"],
    liveUrl: "https://car-rent-managment.vercel.app",
    githubUrl: "https://github.com/sajjadkhandev"
  }
];

export const servicesData = [
  {
    title: "Business Websites",
    description: "Modern, fast-loading company websites designed to build trust and bring in customers."
  },
  {
    title: "E-commerce Websites",
    description: "Online stores with product catalogs, shopping carts, and smooth checkout flows."
  },
  {
    title: "School Management Systems",
    description: "Organized portals for managing students, teachers, classes, and academic records."
  },
  {
    title: "Custom Web Applications",
    description: "Tailored full-stack MERN applications built around your exact business workflow."
  },
  {
    title: "Dashboards & Admin Panels",
    description: "Clean control panels to track bookings, users, analytics, and daily operations."
  },
  {
    title: "REST API Development",
    description: "Secure, reliable Node.js and Express.js APIs connected to MongoDB databases."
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
