import { ArrowUpRightIcon } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

import ExperienceSummary from "./_components/ExperienceSummary";

export default function Home() {
  return (
    <>
      <div className="container mt-8 flex flex-col gap-4">
        <div>
          <h3 className="mb-0.5 text-xl font-medium tracking-wide">
            Levi Indrajaya Sutantio
          </h3>
          <h4 className="text-muted-foreground">Software Engineer</h4>
          <a
            href="mailto:alevindrajaya@gmail.com"
            className="text-muted-foreground underline"
          >
            alevindrajaya@gmail.com
          </a>
        </div>

        <Link
          href="/assets/CV.pdf#toolbar=0"
          target="_blank"
          className={buttonVariants({ variant: "default", size: "default" })}
        >
          Curicullum Vitae <ArrowUpRightIcon />
        </Link>

        <ExperienceSummary />
      </div>
    </>
  );
}
