import ExperienceSummary from "./_components/ExperienceSummary";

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

        <ExperienceSummary />
      </div>
    </>
  );
}
