export const PROFILE = {
  name: "Vishnu Bharathi S",
  monogram: "VB",
  headlineTop: "ENGINEERING",
  headlineAccent: "RESILIENT BACKENDS",
  headlineBottom: "& REAL-TIME SYSTEMS.",
  role: "Java Backend Developer • Spring Boot • AWS Cloud",
  bio: "Final-year Computer Science & Technology engineer at Karpagam College of Engineering (2027). I architect fault-tolerant REST APIs, microservices, and real-time AI detection pipelines.",
  location: "Coimbatore, IN",
  availability: "Available for Java Backend & SDE Roles",
  github: "https://github.com/VishnuBharathi11",
  linkedin: "https://linkedin.com/in/", // Add your exact LinkedIn handle
  email: "vishnubharathi@example.com", // Replace with your active email
};

export const PROJECTS = [
  {
    index: "01",
    id: "digital-arrest-scam-guardian",
    title: "Digital Arrest Scam Detection & Prevention System",
    category: "Final-Year Engineering Project • Real-Time AI/NLP",
    year: "2026 — Present",
    summary:
      "An active real-time conversational defense system engineered to detect coercive impersonation and 'digital arrest' scam patterns during live calls before financial fraud occurs.",
    impact: [
      "Designed real-time speech-to-text stream buffering paired with NLP coercion & urgency scoring.",
      "Grounded detection heuristics in CERT-In advisories and RBI digital fraud frameworks.",
      "Built low-latency risk escalation alerts to warn users mid-conversation.",
    ],
    stack: ["Android (Kotlin)", "Python", "Speech Processing", "NLP", "REST APIs"],
    repoUrl: "https://github.com/VishnuBharathi11",
    simulator: {
      endpoint: "POST /api/v1/risk/analyze-transcript",
      requestPayload: `{
  "session_id": "call_9842_live",
  "transcript_chunk": "CBI Mumbai cyber cell — stay on video call or warrant executes immediately",
  "audio_urgency_score": 0.91
}`,
      responsePayload: `{
  "status": 200,
  "risk_level": "CRITICAL",
  "confidence": 0.964,
  "detected_tactics": ["AUTHORITY_IMPERSONATION", "COERCIVE_ISOLATION"],
  "action": "TRIGGER_GUARDIAN_OVERLAY_ALERT"
}`,
    },
  },
  {
    index: "02",
    id: "eventhive",
    title: "EventHive",
    category: "Full-Stack Platform • Backend Team Lead (8 Members)",
    year: "2026",
    summary:
      "Local event discovery and sports turf slot-booking platform featuring atomic conflict-detection logic and role-based venue administration.",
    impact: [
      "Led an 8-member engineering team on backend API architecture and booking workflows.",
      "Engineered conflict-detection validation in Node.js & Express to eliminate double-booked turf slots.",
      "Structured Firestore queries and REST endpoints for real-time slot availability sync.",
    ],
    stack: ["Node.js", "Express.js", "Firestore", "React", "REST API"],
    repoUrl: "https://github.com/VishnuBharathi11/local-event-bulletin-board",
    simulator: {
      endpoint: "POST /api/v1/bookings/reserve",
      requestPayload: `{
  "turf_id": "arena_coimbatore_04",
  "date": "2026-12-12",
  "slot": "19:00-20:00",
  "user_id": "usr_vishnu_11"
}`,
      responsePayload: `{
  "status": 201,
  "booking_id": "bk_88412",
  "conflict_check": "PASSED (0 overlapping locks)",
  "slot_status": "CONFIRMED"
}`,
    },
  },
  {
    index: "03",
    id: "learnsphere",
    title: "LearnSphere LMS",
    category: "Microservices Architecture • Full-Stack LMS",
    year: "2026",
    summary:
      "Enterprise-style learning management system with role-based access control (Student, Instructor, Admin), JWT security, and Swagger API docs.",
    impact: [
      "Architected Spring Boot 3.2.5 REST services secured with Spring Security, JWT, and BCrypt.",
      "Designed clean DTO mapping and dual persistence across MongoDB and relational schemas.",
      "Documented and verified endpoints using Swagger UI and Postman regression collections.",
    ],
    stack: ["Java 21", "Spring Boot 3.2.5", "React", "MongoDB", "JWT", "Swagger"],
    repoUrl: "https://github.com/VishnuBharathi11/LearnSphere",
    simulator: {
      endpoint: "GET /api/v1/courses/enrolled",
      requestPayload: `Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.vishnu_role_student
X-Client-Platform: React-Vite-SPA`,
      responsePayload: `{
  "status": 200,
  "principal": "vishnu@kce.ac.in",
  "authorities": ["ROLE_STUDENT"],
  "enrolled_courses": 4,
  "latency_ms": 18
}`,
    },
  },
];

export const STACK_MARQUEE = [
  "JAVA 21",
  "SPRING BOOT 3.2.5",
  "MICROSERVICES",
  "REST API DESIGN",
  "NODE.JS & EXPRESS",
  "REACT + VITE",
  "POSTGRESQL & MYSQL",
  "MONGODB",
  "AWS CLOUD (EC2 • S3 • IAM)",
  "JWT & SPRING SECURITY",
  "POSTMAN & SWAGGER",
];

export const CAPABILITIES = [
  {
    num: "01",
    title: "Backend & API Architecture",
    desc: "Designing clean, stateless REST APIs in Java Spring Boot and Node.js with layered controller-service-repository patterns, DTO validation, and Swagger documentation.",
  },
  {
    num: "02",
    title: "Data Integrity & Concurrency",
    desc: "Preventing race conditions and double-bookings through atomic transactions, schema indexing, and structured query modeling across PostgreSQL, MySQL, and MongoDB.",
  },
  {
    num: "03",
    title: "Cloud & Production Readiness",
    desc: "Deploying decoupled frontends and backend services while actively building AWS Cloud infrastructure skills across EC2 compute, S3 storage, IAM policies, and VPC networking.",
  },
];