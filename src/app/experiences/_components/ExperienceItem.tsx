import { CalendarIcon, MapPinIcon } from "lucide-react";
import Image from "next/image";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Experience from "@/shared/types/experiences/Experience";

import SkillIcon from "./SkillIcon";

interface ExperienceItemProps {
  experience: Experience;
}

function ExperienceItem({ experience }: ExperienceItemProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{experience.role}</CardTitle>
        <CardDescription>{experience.companyName}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <div className="flex gap-4">
            <div className="h-12 w-12 rounded-xl border">
              <Image
                width={512}
                height={512}
                src={experience.companyLogo.src}
                alt={experience.companyLogo.alt}
                className="block w-full rounded-xl"
              />
            </div>
            <div className="flex flex-col gap-0.5">
              <div className="text-muted-foreground flex items-center gap-1">
                <CalendarIcon className="size-4" />
                <p className="">
                  {experience.workDate.start.toString()} -{" "}
                  {experience.workDate.end?.toString() ?? "current"}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <MapPinIcon className="size-4" />
                <p>{experience.location}</p>
              </div>
            </div>
          </div>

          <div>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem odit
            beatae voluptatum delectus, a expedita consectetur illo explicabo?
            Perspiciatis corrupti magnam itaque culpa fugiat maiores dolorum vel
            voluptate excepturi error?
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <div className="flex scrollbar-none gap-6 overflow-x-scroll">
          {experience.skills.map((skill, i) => (
            <div key={i}>
              <SkillIcon skill={skill} />
            </div>
          ))}
        </div>
      </CardFooter>
    </Card>
  );
}

export default ExperienceItem;
