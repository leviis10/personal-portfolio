import { Temporal } from "temporal-polyfill";

import Experience from "@/types/experiences/Experience";

const experiencesData: Experience[] = [
  {
    companyName: "Mandiri Utama Finance",
    role: "Fullstack Developer",
    companyLogo: {
      // TODO: Use image src from object storage instead of local
      src: "/assets/muf_logo.png",
      alt: "MUF logo",
    },
    workDate: {
      start: Temporal.PlainYearMonth.from("2026-12"),
    },
    location: "Jakarta Selatan, Indonesia",
    jobDescription:
      "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Iste molestiae blanditiis provident magnam, est amet aspernatur aut excepturi dolore, et voluptates dignissimos corrupti libero ipsam. Quibusdam magnam aperiam non animi.",
    skills: [],
  },
  {
    companyName: "Bank Syariah Indonesia",
    role: "Backend Developer",
    companyLogo: {
      // TODO: Use image src from object storage instead of local
      src: "/assets/byond_logo.png",
      alt: "BYOND logo",
    },
    workDate: {
      start: Temporal.PlainYearMonth.from("2024-12"),
      end: Temporal.PlainYearMonth.from("2026-12"),
    },
    location: "Jakarta Pusat, Indonesia",
    jobDescription:
      "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Iste molestiae blanditiis provident magnam, est amet aspernatur aut excepturi dolore, et voluptates dignissimos corrupti libero ipsam. Quibusdam magnam aperiam non animi.",
    skills: [
      "java",
      "spring",
      "kubernetes",
      "oracle",
      "redis",
      "kafka",
      "jenkins",
      "jira",
      "git",
      "gitlab",
    ],
  },
  {
    companyName: "Capio Teknologi",
    role: "PHP Developer",
    companyLogo: {
      // TODO: Use image src from object storage instead of local
      src: "/assets/capio_logo.jpeg",
      alt: "Capio Teknologi logo",
    },
    workDate: {
      start: Temporal.PlainYearMonth.from("2026-05"),
      end: Temporal.PlainYearMonth.from("2026-06"),
    },
    location: "Jakarta Selatan, Indonesia",
    jobDescription:
      "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Iste molestiae blanditiis provident magnam, est amet aspernatur aut excepturi dolore, et voluptates dignissimos corrupti libero ipsam. Quibusdam magnam aperiam non animi.",
    skills: ["php", "laravel", "mysql", "git", "github"],
  },
  {
    companyName: "Milkyano Digital",
    role: "Software Engineer",
    companyLogo: {
      // TODO: Use image src from object storage instead of local
      src: "/assets/milkyano_logo.png",
      alt: "Milkyano logo",
    },
    workDate: {
      start: Temporal.PlainYearMonth.from("2025-11"),
      end: Temporal.PlainYearMonth.from("2026-02"),
    },
    location: "Melbourne, Australia",
    jobDescription:
      "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Iste molestiae blanditiis provident magnam, est amet aspernatur aut excepturi dolore, et voluptates dignissimos corrupti libero ipsam. Quibusdam magnam aperiam non animi.",
    skills: [
      "typescript",
      "nextjs",
      "express",
      "postgres",
      "prisma",
      "cloudflare",
      "digitalOcean",
      "framer",
      "godaddy",
      "fastify",
      "git",
      "github",
    ],
  },
];

interface GetExperienceParams {
  max?: number;
}

export default async function getExperience(params?: GetExperienceParams) {
  const data = experiencesData;

  if (params === undefined) {
    return data;
  }

  const { max } = params;

  if (max === undefined) {
    return data;
  }

  if (data.length > max) {
    return data.slice(0, max);
  }

  return data;
}
