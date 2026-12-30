export const PROFILE = {
  heroTitle: "HI, I'M VISHNU",
  fullName: "VISHNU BHARATHI S",
  shortIntro:
    "A JAVA BACKEND & FULL-STACK ENGINEER PASSIONATE ABOUT BUILDING RESILIENT APIS AND SCALABLE WEB SYSTEMS.",
  aboutBio: [
    "I’m Vishnu Bharathi, a final-year B.E. Computer Science & Technology student at Karpagam College of Engineering, Coimbatore (graduating March 2027).",
    "I build reliable Java & Spring Boot backend APIs, clean React.js web applications, and structured MySQL & MongoDB databases—backed by hands-on freelance software delivery, Postman API testing, and active AWS Cloud learning.",
  ],
  orbitBadges: [
    { name: "Java", iconKey: "java", pos: "top-8 left-4 sm:left-12", dur: 5.2 },
    { name: "Spring Boot", iconKey: "springboot", pos: "top-12 right-4 sm:right-12", dur: 6.0 },
    { name: "React.js", iconKey: "react", pos: "bottom-14 left-6 sm:left-16", dur: 5.8 },
    { name: "MySQL", iconKey: "mysql", pos: "bottom-12 right-6 sm:right-16", dur: 6.4 },
    { name: "MongoDB", iconKey: "mongodb", pos: "top-1/2 left-2 -translate-y-1/2 hidden lg:flex", dur: 5.5 },
    { name: "AWS Cloud", iconKey: "aws", pos: "top-1/2 right-2 -translate-y-1/2 hidden lg:flex", dur: 6.2 },
  ],
  techStack: [
    { name: "Java", iconKey: "java" },
    { name: "Spring Boot", iconKey: "springboot" },
    { name: "React.js", iconKey: "react" },
    { name: "JavaScript", iconKey: "javascript" },
    { name: "HTML5", iconKey: "html5" },
    { name: "CSS3", iconKey: "css3" },
    { name: "Tailwind CSS", iconKey: "tailwindcss" },
    { name: "Bootstrap", iconKey: "bootstrap" },
    { name: "Vite", iconKey: "vite" },
    { name: "MySQL", iconKey: "mysql" },
    { name: "MongoDB", iconKey: "mongodb" },
    { name: "Postman", iconKey: "postman" },
    { name: "Git", iconKey: "git" },
    { name: "GitHub", iconKey: "github" },
    { name: "AWS Cloud", iconKey: "aws" },
  ],
  location: "Coimbatore & Salem, Tamil Nadu",
  email: "vishnubharathi1011@gmail.com",
  github: "https://github.com/VishnuBharathi11",
  linkedin: "https://www.linkedin.com/in/vishnubharathi11",
};

export const TECH_LOGOS = [
  "JAVA",
  "SPRING BOOT",
  "REACT.JS",
  "MYSQL",
  "MONGODB",
  "REST APIS",
  "POSTMAN",
  "AWS CLOUD",
];

export const FREELANCE_PROJECT = {
  period: "JUL 2026 — AUG 2026",
  role: "Freelance Software Developer",
  client: "Saravana Traders • Salem, Tamil Nadu",
  title: "Saravana Traders — CRM & Sales Suite",
  summary:
    "Engineered a full-featured B2B textile CRM and sales operations suite to centralize lead management, customer accounts, yarn/fabric order tracking, payment due collections, follow-up reminders, and employee role workflows.",
  deliverables: [
    "Built multi-module dashboards covering Leads, Customers, Yarn Orders, Payment Dues (Pending / Partial / Paid), and Calendar Follow-ups.",
    "Implemented role-based employee assignment (Admin, Sales Manager, Collection Manager) and searchable order/lead pipelines.",
    "Replaced fragmented manual tracking with a unified web workspace for daily sales and collection operations.",
  ],
  stack: ["React.js", "JavaScript", "REST APIs", "SQL", "Tailwind CSS"],
};

export const SERVICES_CAPABILITIES = [
  {
    num: "01",
    title: "JAVA & SPRING BOOT APIS",
    description:
      "Designing clean, stateless RESTful backend services using Java, Spring Boot, Spring Security, JWT authentication, and microservices patterns.",
  },
  {
    num: "02",
    title: "FULL-STACK WEB APPLICATIONS",
    description:
      "Building responsive, component-driven interfaces in React.js and Vite connected seamlessly to relational and NoSQL data stores.",
  },
  {
    num: "03",
    title: "DATABASE DESIGN & SQL",
    description:
      "Structuring normalized schemas, writing optimized SQL joins and aggregations in MySQL, and managing document collections in MongoDB.",
  },
  {
    num: "04",
    title: "API TESTING & CLOUD DEPLOYMENT",
    description:
      "Validating endpoint contracts, status codes, and edge cases in Postman while deploying apps and learning core AWS Cloud infrastructure.",
  },
];

export const PROJECTS = [
  {
    num: "01",
    category: "FINAL-YEAR PROJECT • REAL-TIME AI DEFENSE",
    title: "Digital Arrest Scam Guardian",
    tagline: "Real-Time Conversational Scam Detection & Prevention System",
    summary:
      "Detects coercive 'digital arrest' impersonation cues during live call conversations using real-time speech-to-text processing, NLP coercion heuristics, and CERT-In / RBI fraud guidelines.",
    projectStack: ["Kotlin (Android)", "Python", "NLP / Speech", "REST APIs"],
    repoUrl: "https://github.com/VishnuBharathi11/Scam-Gaurdian-",
    liveUrl: null,
    accentGradient: "from-blue-600 via-indigo-600 to-violet-700",
    previewType: "guardian",
    architectureSteps: [
      "Android Call Audio Stream → Speech-to-Text Buffer",
      "NLP Coercion Engine → Authority & Urgency Scoring",
      "Risk Threshold Trigger → Instant On-Device Alert",
    ],
    keyMetrics: "Real-Time Call Protection • CERT-In & RBI Heuristics",
  },
  {
    num: "02",
    category: "COGNIZANT HACKATHON 2026 • WEB APPLICATION",
    title: "EventHive",
    tagline: "Hyperlocal Event Coordination & Intelligence Platform",
    summary:
      "Hyperlocal event bulletin board and community request platform featuring multi-signal deterministic conflict detection (threshold = 70), semantic event similarity, and a Gemini-powered conversational assistant.",
    projectStack: [
      "React + Vite",
      "Node.js + Express",
      "Cloud Firestore",
      "Vertex AI / Gemini",
      "Cloud Run",
    ],
    repoUrl: "https://github.com/VishnuBharathi11/local-event-bulletin-board",
    liveUrl: "https://eventhive.web.app",
    accentGradient: "from-emerald-500 via-teal-600 to-cyan-700",
    previewType: "eventhive",
    architectureSteps: [
      "React + Vite (Firebase Hosting) → Express REST API (Cloud Run)",
      "Services Layer → Deterministic Conflict & Semantic Intelligence",
      "Persistence & AI → Cloud Firestore + Vertex AI / Gemini",
    ],
    keyMetrics: "76 Backend & 25 Frontend Tests Passing • Live on Cloud Run",
  },
  {
    num: "03",
    category: "MICROSERVICES ARCHITECTURE • FULL-STACK LMS",
    title: "LearnSphere",
    tagline: "Modular Microservice-Driven Learning Management System",
    summary:
      "Full-stack e-learning ecosystem with dedicated portals for Learners, Instructors, and Admins—powered by Spring Cloud API Gateway and 8 independent Spring Boot 3 microservices with dual MySQL & MongoDB persistence.",
    projectStack: [
      "Java 21",
      "Spring Boot 3",
      "React 19 + Vite",
      "MySQL & MongoDB",
      "JWT Security",
    ],
    repoUrl: "https://github.com/VishnuBharathi11/LearnSphere",
    liveUrl: null,
    accentGradient: "from-violet-600 via-purple-600 to-fuchsia-700",
    previewType: "learnsphere",
    architectureSteps: [
      "React 19 SPA → Spring Cloud API Gateway",
      "Auth / Enroll / Cert Services → MySQL Relational Persistence",
      "Course / Progress / Forum / Analytics → MongoDB Persistence",
    ],
    keyMetrics: "8 Spring Boot Microservices • Dual MySQL + MongoDB Storage",
  },
];

export const ENGINEERING_PROOFS = [
  {
    badge: "CERTIFICATION",
    title: "Wipro TalentNext Java Full Stack",
    detail:
      "Completed intensive Java Full Stack training covering Core Java, Spring Boot, RESTful web services, and frontend integration.",
  },
  {
    badge: "SQL MASTERY",
    title: "HackerRank SQL (Intermediate)",
    detail:
      "Verified proficiency in complex relational joins, subqueries, window aggregations, and query optimization.",
  },
  {
    badge: "HACKATHON BUILD",
    title: "Cognizant Hackathon 2026 — EventHive",
    detail:
      "Engineered deterministic conflict detection, community demand workflows, and automated test suites (101 passing tests).",
  },
  {
    badge: "QA & TESTING",
    title: "Software Testing & Postman QA",
    detail:
      "Certified in Software Testing fundamentals with hands-on API regression validation and boundary test suites.",
  },
  {
    badge: "CLOUD JOURNEY",
    title: "AWS Cloud Engineering Track",
    detail:
      "Actively building practical cloud skills across EC2 compute, S3 storage, IAM security policies, and VPC networking.",
  },
  {
    badge: "DSA & PROBLEM SOLVING",
    title: "Daily Java & SQL LeetCode Practice",
    detail:
      "Consistent algorithmic training in arrays, hashing, two-pointers, sliding window, and database query challenges.",
  },
];