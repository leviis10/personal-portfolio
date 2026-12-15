import Image from "next/image";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Experience from "@/types/experiences/Experience";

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
                className="inline-block w-full rounded-full"
              />
            </div>
            <div>
              <p className="text-muted-foreground mb-0.5">
                {experience.workDate.start.toString()} -{" "}
                {experience.workDate.end.toString()}
              </p>

              <p>{experience.location}</p>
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
