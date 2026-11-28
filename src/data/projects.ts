import { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "Student Emergency Management System",
    title: "KAFU Emergency APP",
    description: "A mobile app to help students in emergency situations.",
    details:
      "Built with Next.js and TypeScript. Includes authentication, CRUD operations and a responsive dashboard. Replace this text with the problem, your approach and the results.",
    image: "/projects/project1.png",
    tags: ["Next.js", "TypeScript", "Tailwind", "PostgreSQL"],
    github: "https://github.com/yourname/student-management",
    live: "https://example.com",
  },
  {
    slug: "ecommerce-store",
    title: "E-commerce Store",
    description: "Online store with product listing, cart and checkout flow.",
    details:
      "Features product filtering, a persistent cart and mobile-first design. Replace this text with your own details.",
    image: "/projects/project2.png",
    tags: ["React", "Tailwind", "Node.js"],
    github: "https://github.com/yourname/ecommerce",
  },
  {
    slug: "network-monitor",
    title: "MealBridge",
    description: "A mobile app for connecting orphanages with nearby food vendors.",
    details:
      "A university project showing live charts and alerts. Replace this text with your own details.",
    image: "/projects/project3.png",
    tags: ["TypeScript", "Charts", "API"],
    github: "https://github.com/yourname/network-monitor",
  },
];