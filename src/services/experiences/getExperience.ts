import { Temporal } from "temporal-polyfill";

import {
  BYOND_LOGO,
  CAPIO_LOGO,
  MILKYANO_LOGO,
  MUF_LOGO,
} from "@/shared/constants/assets";
import Experience from "@/shared/types/experiences/Experience";

const experiencesData: Experience[] = [
  {
    companyName: "Mandiri Utama Finance",
    role: "Fullstack Developer",
    companyLogo: {
      src: MUF_LOGO,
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
      src: BYOND_LOGO,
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
      src: CAPIO_LOGO,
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
      src: MILKYANO_LOGO,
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
