export const portfolioData = {
  name: "Harinder Singh",
  title: "Senior Full Stack Developer",
  company: "Scotiabank",
  location: "Toronto, Canada",
  description:
    "8+ years in fintech building customer-facing platforms and GenAI features with React, Next.js, TypeScript, Node.js and Python. I turn user problems and technical bottlenecks into shipped, measurable improvements — and mentor engineers along the way.",
  social: {
    linkedin: "https://www.linkedin.com/in/harindermaan/",
    github: "https://github.com/hrindrsmaan",
  },
  // Cal.com event for the "Book a call" section: the part of your booking URL
  // after cal.com/, e.g. "yourname/30min". Leave empty to hide the section
  // and the header button.
  booking: {
    calLink: "harinder-singh-golljw/15min",
    title: "Book a call",
    description:
      "Pick a time that works for you for a 15-minute chat about a role, a project or anything engineering.",
  },
};

// Hero fact list: short label/value pairs, all drawn from ai-context.md.
export const factsData = [
  { label: "Now", value: "Senior Full Stack Developer, Scotiabank" },
  { label: "Experience", value: "8+ years, banking and insurance" },
  { label: "Focus", value: "Micro-frontends, BFF services, search, GenAI" },
  { label: "Based in", value: "Toronto, Canada" },
];

// "Selected work": shipped systems from ai-context.md. Keep claims to what
// that file states; no invented metrics.
export const projectsData = [
  {
    title: "Online appointment booking",
    org: "Scotiabank",
    description:
      "A micro-app for booking, modifying and cancelling bank appointments, on the web and inside the Nova mobile app, for signed-in and guest customers, in English and French.",
    role: "Lead developer. Designed the multi-step booking and modify flows.",
    stack: ["React 18", "TypeScript", "React Query", "Node.js", "Express", "Zod", "Jest"],
    url: "",
  },
  {
    title: "Nova Search Transactions service",
    org: "Scotiabank",
    description:
      "A middle service that gives the mobile app one call instead of three by aggregating three APIs owned by other teams, with caching, JWT verification, timeouts, circuit breakers, pagination and keyword search.",
    role: "Lead developer. Made the architecture decision.",
    stack: ["Node.js", "TypeScript", "Express", "Redis"],
    url: "",
  },
  {
    title: "Nova Search Atlas API",
    org: "Scotiabank",
    description:
      "Content search backend: content from Contentful is transformed and indexed in Solr, with Redis caching, feature flags and webhook-driven reindexing.",
    role: "Lead developer.",
    stack: ["Contentful", "Solr", "Redis"],
    url: "",
  },
  {
    title: "Nova Search & Help",
    org: "Scotiabank",
    description:
      "Universal search in the Nova mobile app, with a Next.js front end and an Express backend-for-frontend.",
    role: "Lead developer.",
    stack: ["Next.js", "Express", "BFF"],
    url: "",
  },
  {
    title: "MIDI Road",
    org: "Independent",
    description:
      "An online store for curated MIDI drum kits and music production resources for producers and beatmakers. Built, launched and marketed end to end, from checkout to SEO.",
    role: "Founder. Engineering, product presentation and marketing.",
    stack: ["Next.js", "React", "Stripe Checkout", "Google Analytics"],
    url: "https://midiroad.com",
  },
];

export const skillsData = [
  {
    group: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Micro-frontends", "React Query", "Redux Toolkit"],
  },
  {
    group: "Backend",
    items: ["Node.js", "Express", "Python", "FastAPI", "REST and OpenAPI", "BFF services", "Microservices"],
  },
  {
    group: "Data and search",
    items: ["PostgreSQL", "MongoDB", "Redis", "Apache Solr", "Contentful"],
  },
  {
    group: "Security",
    items: ["OAuth 2.0", "OIDC", "JWT and JWKS", "Passport.js"],
  },
  {
    group: "Reliability",
    items: ["Dynatrace", "Splunk", "Tracing and alerting", "Jest", "React Testing Library", "TDD"],
  },
  {
    group: "Platform",
    items: ["Docker", "Google Cloud", "Cloud Foundry", "CI/CD", "LaunchDarkly"],
  },
  {
    group: "AI",
    items: ["GenAI features in customer-facing products"],
  },
];

export const experienceData = [
  {
    company: "Scotiabank",
    position: "Senior Full Stack Developer",
    duration: "Aug 2022 – Present",
    period: "2022 – Now",
    location: "Toronto, Canada",
    highlights: [
      "Architected and delivered a micro-frontend platform and Node.js backend-for-frontend services used by millions of banking customers, leading technical scope and execution across multiple quarters.",
      "Debugged critical production issues across distributed services using tracing, logging and monitoring, reducing incident resolution time and improving reliability.",
      "Designed RESTful APIs and microservices with service discovery, load balancing and resiliency patterns, sustaining 99.9%+ uptime for customer-facing experiences.",
      "Mentored junior engineers on architecture decisions, technical design, and full-stack development, growing team capabilities and fostering next-generation technical leadership.",
      "Implemented secure authentication systems using JWT, OAuth2.0, and OIDC across services, ensuring compliance with financial security standards.",
      "Established engineering best practices including test-driven development, automated testing pipelines, and code quality standards adopted across engineering teams.",
    ],
  },
  {
    company: "Manulife",
    position: "Full Stack Developer",
    duration: "Previous Experience",
    period: "Before 2022",
    location: "Toronto, Canada",
    highlights: [
      "Developed full-stack web applications which processed, analyzed and rendered data visually",
      "Planned, wrote, and debugged web applications and software with complete accuracy",
      "Followed agile development practices with daily stand-ups and regular product demo days with product stakeholders",
      "Interacted with third-party APIs and defined design processes at all stages, including research, conceptualization, testing, and implementation",
      "Built microservices architecture with service discovery, load balancing, and API gateway patterns.",
      "Designed RESTful APIs with OpenAPI/Swagger specifications and comprehensive monitoring/alerting.",
    ],
  },
];

export const educationData = [
  {
    institution: "Army Institute of Technology",
    degree: "Bachelor's in Computer Science",
    duration: "2012–2016",
    location: "Pune, India",
    description:
      "Bachelor's in Computer Science emphasizing software engineering fundamentals and systems programming.",
    achievements: [
      "Completed core CS curriculum: Data Structures & Algorithms, Operating Systems, Computer Networks, Compilers, and Databases.",
      "Built several full-stack projects and interactive UIs, practicing modern web patterns and clean component architecture.",
      "Collaborated on team projects and hackathon-style coursework, adopting Git-based workflows and code reviews.",
      "Worked in teams using Git, code reviews, and Agile methods, improving teamwork and communication skills.",
      "Practiced writing clean and organized code and learned basic software engineering principles.",
    ],
  },
  {
    institution: "Lambton College",
    degree: "Post Graduation Diploma in Computer Science",
    duration: "2018–2020",
    location: "Toronto, Canada",
    description:
      "Studied advanced computer science topics with a focus on modern web development and software engineering.",
    achievements: [
      "Learned to build full-stack web applications using tools like JavaScript, React, Node.js, and databases.",
      "Improved skills in API design, testing, debugging, and writing clean, maintainable code.",
      "Completed hands-on projects that strengthened knowledge of cloud services, version control, and deployment.",
      "Worked in team projects that improved communication, problem-solving, and real-world development experience.",
      "Learned to build full-stack web applications using tools like JavaScript, React, Node.js, and databases.",
      "Gained practical experience by building several real-world apps and mini-projects, helping me understand how software is designed, built, and delivered end to end.",
    ],
  },
];
