export const PROFILE = {
  name: "Vishnu Bharathi S",
  shortName: "Vishnu Bharathi",
  roleHeadline: "Full-Stack Backend Engineer & Cloud Learner",
  tagline:
    "Final-year Computer Science student building resilient REST APIs, microservices, and real-time AI detection systems.",
  location: "Coimbatore, Tamil Nadu",
  education: "B.E. Computer Science & Technology • Karpagam College of Engineering (2027)",
  status: "Open to Software Developer, QA & Support Engineer Roles",
  github: "https://github.com/VishnuBharathi11",
  linkedin: "https://linkedin.com/in/", // Add your exact LinkedIn slug
  email: "vishnubharathi@example.com", // Replace with your active email
};

export const TECH_STACK = [
  { name: "Java", category: "Backend", level: "Core" },
  { name: "Spring Boot", category: "Backend", level: "Core" },
  { name: "Node.js & Express", category: "Backend", level: "Core" },
  { name: "React + Vite", category: "Frontend", level: "Core" },
  { name: "PostgreSQL & MySQL", category: "Database", level: "Core" },
  { name: "MongoDB & Firestore", category: "Database", level: "Core" },
  { name: "AWS Cloud", category: "Cloud", level: "Active Learning" },
  { name: "Postman & API Testing", category: "QA / Tools", level: "Core" },
  { name: "Git & GitHub", category: "DevOps", level: "Core" },
];

// Replace your PROJECTS array in src/data/portfolioData.js with this enriched version:
export const PROJECTS = [
  {
    id: "scam-guardian",
    title: "Real-Time Digital Arrest Scam Guardian",
    badge: "Final-Year Capstone",
    year: "2026",
    summary:
      "Real-time voice and behavioral risk-detection system designed to intercept coercive 'digital arrest' phone scams before financial loss occurs.",
    highlights: [
      "Engineered real-time speech-to-text ingestion and NLP pattern scoring to flag impersonation cues and urgency triggers.",
      "Built low-latency risk alert pipelines referencing CERT-In and RBI fraud advisories.",
    ],
    architectureFlow: [
      "Live Audio Stream → Speech-to-Text Buffer",
      "NLP Classifier → Coercion & Keyword Risk Scoring",
      "Threshold Trigger → Instant On-Screen Guardian Alert",
    ],
    deepDive: {
      challenge:
        "Minimizing false-positive alerts during normal authoritative phone calls while maintaining sub-second warning latency.",
      solution:
        "Combined multi-turn sliding window context scoring with weighted coercion phrase detection instead of single-keyword triggers.",
      qaCheck:
        "Validated detection accuracy across 30+ simulated scam transcripts and noisy audio edge cases.",
    },
    stack: ["Python", "Speech Processing", "NLP", "React", "REST APIs"],
    repoUrl: "https://github.com/VishnuBharathi11",
    liveUrl: null,
  },
  {
    id: "eventhive",
    title: "EventHive",
    badge: "Full-Stack Platform",
    year: "2026",
    summary:
      "Local event discovery and sports turf slot-booking platform featuring conflict-free scheduling and role-based venue management.",
    highlights: [
      "Architected backend REST APIs in Node.js and Express.js with Firestore transaction checks to prevent double-booking.",
      "Designed modular booking endpoints and clean purple-accented UI components for players and turf admins.",
    ],
    architectureFlow: [
      "Client Booking Request → Express Validation Middleware",
      "Firestore Atomic Query → Slot Availability Lock",
      "Confirmation Payload → Real-Time UI Calendar Sync",
    ],
    deepDive: {
      challenge:
        "Handling concurrent booking requests for peak evening turf slots without race conditions or overlapping reservations.",
      solution:
        "Implemented Express payload validation middleware paired with atomic Firestore slot-status verification before confirming bookings.",
      qaCheck:
        "Tested concurrent POST booking payloads and invalid date/time boundary conditions via Postman collections.",
    },
    stack: ["Node.js", "Express.js", "Firestore", "React", "REST API"],
    repoUrl: "https://github.com/VishnuBharathi11/local-event-bulletin-board",
    liveUrl: null,
  },
  {
    id: "learnsphere",
    title: "LearnSphere LMS",
    badge: "Microservices Architecture",
    year: "2026",
    summary:
      "Full-stack E-learning management system supporting course enrollment, role-based access (Student, Instructor, Admin), and progress analytics.",
    highlights: [
      "Implemented Spring Security with JWT & BCrypt authentication alongside structured MySQL/MongoDB persistence.",
      "Deployed decoupled React frontend on Vercel and Spring Boot backend services on Render.",
    ],
    architectureFlow: [
      "React SPA (Vercel) → JWT Bearer Auth Header",
      "Spring Boot 3 API (Render) → Role Guard & Service Layer",
      "MySQL / MongoDB → Course & Progress Persistence",
    ],
    deepDive: {
      challenge:
        "Managing cross-service role authorization (Student vs. Instructor) and resolving ID serialization mismatches between relational and document stores.",
      solution:
        "Standardized DTO-to-entity mapping layers, configured Spring Security `@PreAuthorize` guards, and enforced strict enum validation.",
      qaCheck:
        "Verified 401/403 security boundaries, token expiration flows, and CRUD regression suites in Postman.",
    },
    stack: ["Java", "Spring Boot", "React", "MySQL", "MongoDB", "JWT"],
    repoUrl: "https://github.com/VishnuBharathi11/LearnSphere",
    liveUrl: null,
  },
];
export const ACHIEVEMENTS = [
  {
    title: "Smart India Hackathon (SIH) 2025",
    subtitle: "Selected Team • Govt. of Rajasthan Problem Statement",
    detail:
      "Built 'Vaarta', a multilingual FAQ-based college assistant chatbot integrated into a custom React/Vite institutional portal.",
  },
  {
    title: "AWS Cloud Engineering Track",
    subtitle: "Active Hands-On Lab Journey",
    detail:
      "Building practical cloud architecture fluency across EC2, S3, IAM, VPC networking, and cloud-native deployments.",
  },
  {
    title: "Algorithmic & Debugging Practice",
    subtitle: "Java DSA • LeetCode & System Troubleshooting",
    detail:
      "Consistent problem-solving across Sliding Window, Binary Search, Dynamic Programming, and REST API debugging.",
  },
];