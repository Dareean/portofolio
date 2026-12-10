import type { Metadata } from "next";
import CVPrintButton from "@/components/CVPrintButton";
import { getCMSData } from "@/lib/cms";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "CV — Dareean Ahmad Raffi Mardin",
};

function formatMonth(date: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}-01T00:00:00Z`));
}

function formatDateRange(dateStart: string, dateEnd?: string): string {
  return `${formatMonth(dateStart)} - ${dateEnd ? formatMonth(dateEnd) : "Present"}`;
}

export default async function CVPage() {
  const { about, experiences, projects, site } = await getCMSData();
  const relevantExperience = experiences
    .filter((experience) => experience.category === "work" || experience.category === "internship")
    .sort((a, b) => b.dateStart.localeCompare(a.dateStart));
  const education = experiences
    .filter((experience) => experience.category === "education")
    .sort((a, b) => b.dateStart.localeCompare(a.dateStart));
  const selectedProjects = [...projects]
    .sort((a, b) => Number(b.featured) - Number(a.featured) || b.year - a.year)
    .slice(0, 6);
  const skillsByCategory = about.techStack.reduce<Record<string, string[]>>((groups, tech) => {
    groups[tech.category] = [...(groups[tech.category] || []), tech.name];
    return groups;
  }, {});

  return (
    <main className="min-h-screen bg-white px-6 py-8 text-neutral-900 sm:px-8 print:min-h-0 print:px-0 print:py-0">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex justify-end print:hidden">
          <CVPrintButton />
        </div>

        <header className="border-b border-neutral-300 pb-6">
          <h1 className="text-3xl font-semibold tracking-tight">{about.fullName}</h1>
          <p className="mt-1 text-lg text-neutral-700">{about.roleTag}</p>
          <p className="mt-2 text-sm text-neutral-600">{about.locationText}</p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-neutral-700">
            <a className="underline underline-offset-2" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <a className="underline underline-offset-2" href={site.linkedin}>
              LinkedIn
            </a>
            <a className="underline underline-offset-2" href={site.github}>
              GitHub
            </a>
            <a className="underline underline-offset-2" href="https://dareean.vercel.app">
              dareean.vercel.app
            </a>
          </div>
          <p className="mt-5 max-w-2xl text-sm leading-6 text-neutral-700">
            {about.philosophyHeading}
          </p>
        </header>

        <section className="mt-7">
          <h2 className="border-b border-neutral-200 pb-2 text-lg font-semibold">Experience</h2>
          <div className="space-y-5 pt-4">
            {relevantExperience.map((experience) => (
              <article key={experience.id} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-semibold">
                    {experience.role} — {experience.organization}
                  </h3>
                  <p className="text-sm text-neutral-600">
                    {formatDateRange(experience.dateStart, experience.dateEnd)}
                  </p>
                </div>
                <p className="mt-1 text-sm leading-5 text-neutral-700">{experience.description}</p>
                {experience.highlights.length > 0 && (
                  <ul className="mt-2 list-disc space-y-0.5 pl-5 text-sm text-neutral-700">
                    {experience.highlights.map((highlight, index) => (
                      <li key={`${experience.id}-${index}`}>{highlight}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="mt-7">
          <h2 className="border-b border-neutral-200 pb-2 text-lg font-semibold">Selected Projects</h2>
          <div className="space-y-4 pt-4">
            {selectedProjects.map((project) => (
              <article key={project.id} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-semibold">{project.title}</h3>
                  <p className="text-sm text-neutral-600">{project.year}</p>
                </div>
                <p className="mt-1 text-sm leading-5 text-neutral-700">{project.description}</p>
                <p className="mt-1 text-sm text-neutral-600">
                  {project.technologies.join(" · ")}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-7 break-inside-avoid">
          <h2 className="border-b border-neutral-200 pb-2 text-lg font-semibold">Skills</h2>
          <div className="space-y-2 pt-4">
            {Object.entries(skillsByCategory).map(([category, skills]) => (
              <p key={category} className="text-sm leading-5">
                <span className="font-semibold">{category}: </span>
                <span className="text-neutral-700">{skills.join(", ")}</span>
              </p>
            ))}
          </div>
        </section>

        <section className="mt-7">
          <h2 className="border-b border-neutral-200 pb-2 text-lg font-semibold">
            Education &amp; Research
          </h2>
          <div className="space-y-5 pt-4">
            {education.map((experience) => (
              <article key={experience.id} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-semibold">
                    {experience.role} — {experience.organization}
                  </h3>
                  <p className="text-sm text-neutral-600">
                    {formatDateRange(experience.dateStart, experience.dateEnd)}
                  </p>
                </div>
                <p className="mt-1 text-sm leading-5 text-neutral-700">{experience.description}</p>
              </article>
            ))}
          </div>
        </section>

        <footer className="mt-8 border-t border-neutral-200 pt-3 text-xs text-neutral-500 print:hidden">
          CV ini digenerate dari portfolio CMS.
        </footer>
      </div>
    </main>
  );
}
