export const profile = {
  name: "Nguyen Van Quang",
  role: "Fullstack Developer",
  email: "nguyen.v.quangtp@gmail.com",
  github: "https://github.com/Nvanquang",
  intro: "Fullstack Developer, experienced in building production-oriented web applications with Java, Spring Boot, React, Next.js, and PostgreSQL.",
  about: "I’m a final-year Information Technology student focused on fullstack development. I enjoy following a feature across the stack, from the interface someone uses to the infrastructure that keeps it running.",
  interests: "My work spans access control, payments, file storage, testing, and deployment. I care about making those systems practical to use and maintain.",
  school: "University of Transport Ho Chi Minh City",
  degree: "Information Technology",
  studyPeriod: "2022 – 2026 (expected)",
  gpa: "3.54",
  scholarships: [
    "Excellent · First semester of sophomore year",
    "High Distinction · Second semester of freshman year",
  ],
} as const;

export const projects = [
  {
    id: "lms", number: "01", name: "LMS Internal Platform",
    link: { href: "https://learnenglishsoeasy.com/", label: "Visit learnenglishsoeasy.com" },
    period: "May – July 2026", role: "Private client project",
    summary: "A learning platform that brings class permissions, assignment submissions, and weekly performance tracking into one workflow.",
    tech: ["Java 17", "Spring Boot", "Next.js", "PostgreSQL"],
    contributions: [
      "Developed class-scoped roles and permissions, assignment uploads with version history, and weekly performance tracking.",
      "Connected Cloudflare R2 file storage and Firebase Cloud Messaging push notifications. Tested service behavior with JUnit and Mockito.",
      "Deployed the Next.js 14 frontend on Cloudflare Pages and the Spring Boot 3.x API on a VPS behind Nginx. Configured GitHub Actions for CI/CD.",
    ],
    caption: "Class access & submissions", diagram: "Class roles use the frontend to access a Spring Boot API connected to PostgreSQL, Cloudflare R2, and Firebase Cloud Messaging.",
  },
  {
    id: "gym", number: "02", name: "Gym Management Platform",
    link: { href: "https://github.com/nguyentrungcongduong/LT_Mobile", label: "View code on GitHub" },
    period: "March – April 2026", role: "Fullstack Developer · Team of 4",
    summary: "A web and Android platform connecting gym bookings, schedules, and VNPay payments.",
    tech: ["Spring Boot", "PostgreSQL", "Redis", "React", "Kotlin"],
    contributions: [
      "Managed booking and VNPay payment and refund workflows across the web admin and Android clients.",
      "Built concurrency-safe scheduling with transactional consistency as part of a four-person team using Jira.",
    ],
    caption: "Booking & transaction flow", diagram: "Web admin and Android clients connect to the booking API, which coordinates scheduling, VNPay payments, and refunds.",
  },
] as const;

export const toolkit = [
  ["Backend", ["Java", "Spring Boot", "Spring Security", "JPA/Hibernate", "REST API", "JUnit", "Mockito"]],
  ["Frontend", ["React", "Next.js", "TypeScript"]],
  ["Database", ["PostgreSQL", "MySQL", "Redis"]],
  ["Infrastructure & DevOps", ["Docker", "GitHub Actions", "Nginx", "VPS", "Cloudflare"]],
  ["Engineering tools", ["Git", "Postman", "VS Code"]],
] as const;
export const strip = ["Java", "Spring Boot", "React", "Next.js", "PostgreSQL", "Docker", "Cloudflare"];
export const layers = ["Interface", "API", "Data", "Infrastructure"] as const;
