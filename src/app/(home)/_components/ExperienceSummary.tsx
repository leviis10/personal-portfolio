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
        <CardTitle>Latest Experiences</CardTitle>
        <CardAction>
          {/* TODO: pick up the url from constants */}
          <Link href="/experiences" className="text-blue-500 underline">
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
