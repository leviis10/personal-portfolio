import Link from "next/link";

import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { EXPERIENCES_NAVIGATION_URL } from "@/shared/constants/navigation";

import ExperiencesSummariesList from "./ExperiencesSummariesList";

async function ExperienceSummary() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Latest Experiences</CardTitle>
        <CardAction>
          <Link
            href={EXPERIENCES_NAVIGATION_URL}
            className="text-blue-500 underline"
          >
            See More...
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
