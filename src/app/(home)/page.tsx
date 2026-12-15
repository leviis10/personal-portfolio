import { MoveRightIcon } from "lucide-react";
import Link from "next/link";

import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <>
      <div className="container mt-8 flex flex-col gap-4">
        <div>
          <h3 className="text-xl font-medium tracking-wide">
            Levi Indrajaya Sutantio
          </h3>
          <a
            href="mailto:alevindrajaya@gmail.com"
            className="text-muted-foreground underline"
          >
            alevindrajaya@gmail.com
          </a>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Experiences</CardTitle>
            <CardAction>
              <Link href="/experiences" className="text-blue-500 underline">
                See More Detail{" "}
                <MoveRightIcon className="inline-block h-4 w-4" />
              </Link>
            </CardAction>
          </CardHeader>
          <CardContent></CardContent>
        </Card>
      </div>
    </>
  );
}
