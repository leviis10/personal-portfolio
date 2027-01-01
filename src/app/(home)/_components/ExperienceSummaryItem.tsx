import { CalendarIcon, MapPinIcon } from "lucide-react";
import Image from "next/image";

import Experience from "@/shared/types/experiences/Experience";

interface ExperienceSummaryItemProps {
  experience: Experience;
}

function ExperienceSummaryItem({ experience }: ExperienceSummaryItemProps) {
  return (
    <div className="flex gap-3">
      <div>
        <div className="h-12 w-12 rounded-xl border">
          <Image
            width={512}
            height={512}
            src={experience.companyLogo.src}
            alt={experience.companyLogo.alt}
            className="block w-full rounded-xl"
          />
        </div>
      </div>

      <div>
        <p className="font-medium">{experience.role}</p>
        <p className="text-muted-foreground text-sm">
          {experience.companyName}
        </p>

        <div className="text-muted-foreground mt-1 flex flex-col gap-0.5 text-xs">
          <p className="flex items-center gap-1">
            <MapPinIcon className="size-3" />
            {experience.location}
          </p>

          <div className="flex items-center gap-1">
            <CalendarIcon className="size-3" />
            <p>
              {experience.workDate.start.toString()} &ndash;{" "}
              {experience.workDate.end?.toString() ?? "current"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExperienceSummaryItem;
