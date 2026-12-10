import type { CMSHighlight } from "@/lib/cms";

interface HighlightsProps {
  highlights: CMSHighlight[];
}

function formatHighlightDate(date: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}-01T00:00:00Z`));
}

export default function Highlights({ highlights }: HighlightsProps) {
  if (highlights.length === 0) return null;

  return (
    <section className="relative py-section-sm px-6 md:px-8 md:py-section">
      <div className="mx-auto max-w-container">
        <div className="mb-10 md:mb-12">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-primary/40" />
            <span className="capitalize text-micro-uppercase font-semibold tracking-wider text-primary">
              Research &amp; Recognition
            </span>
          </div>
          <h2 className="text-heading-2 font-semibold tracking-tight text-charcoal md:text-heading-1">
            Research, Publications &amp; Awards
          </h2>
        </div>

        <div className="divide-y divide-hairline border-y border-hairline">
          {highlights.map((highlight) => (
            <article
              key={highlight.id}
              className="grid gap-3 py-6 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-8"
            >
              <div className="flex items-start justify-between gap-4 md:flex-col md:justify-start">
                <span className="text-micro-uppercase font-semibold tracking-wider text-primary">
                  {highlight.category}
                </span>
                <time
                  className="text-sm text-steel"
                  dateTime={`${highlight.date}-01`}
                >
                  {formatHighlightDate(highlight.date)}
                </time>
              </div>

              <div>
                <h3 className="text-heading-4 font-semibold tracking-tight text-charcoal">
                  {highlight.title}
                </h3>
                <p className="mt-1 text-body-sm text-slate">{highlight.organization}</p>
                <p className="mt-3 text-body-md leading-relaxed text-slate">
                  {highlight.description}
                </p>
                <p className="mt-3 text-body-sm font-medium text-charcoal">
                  {highlight.outcome}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
