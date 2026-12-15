import { MoveRightIcon } from "lucide-react";
import Link from "next/link";

import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import ExperiencesSummariesList from "./ExperiencesSummariesList";

async function ExperienceSummary() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Experiences</CardTitle>
        <CardAction>
          {/* TODO: pick up the url from constants */}
          <Link href="/experiences" className="text-blue-500 underline">
            See More Detail <MoveRightIcon className="inline-block h-4 w-4" />
          </Link>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <ExperiencesSummariesList />
      </CardContent>
    </Card>
  );
}

export default ExperienceSummary;
