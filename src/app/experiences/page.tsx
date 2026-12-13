import { Temporal } from "temporal-polyfill";

import ExperienceList from "./components/ExperienceList";
import Experience from "./types/Experience";

const experiencesData: Experience[] = [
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

function Experiences() {
  return (
    <>
      <h1 className="heading-primary mb-4 text-center">Experiences</h1>
      <div className="container flex flex-col gap-4">
        <ExperienceList data={experiencesData} />
      </div>
    </>
  );
}

export default Experiences;
