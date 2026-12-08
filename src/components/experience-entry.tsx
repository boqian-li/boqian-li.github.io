import { Experience } from "@/data/experience";

function OptionalLink({ href, children }: { href?: string; children: React.ReactNode }) {
  if (!href) return <>{children}</>;
  return (
    <a
      href={href}
      className="underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-600 transition-colors"
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}

export function ExperienceEntry({ experience }: { experience: Experience }) {
  const [primaryLogo, secondaryLogo] = experience.logos ?? [];

  return (
    <div className="flex gap-4">
      {/* Institution icon(s) */}
      <div className="relative h-11 w-11 flex-shrink-0">
        {primaryLogo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={primaryLogo}
            alt=""
            className="h-11 w-11 rounded-lg bg-white object-contain p-1 ring-1 ring-zinc-200"
          />
        ) : (
          <div className="h-11 w-11 rounded-lg bg-zinc-100 ring-1 ring-zinc-200" />
        )}
        {secondaryLogo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={secondaryLogo}
            alt=""
            className="absolute -bottom-2 -right-2 h-6 w-6 rounded-md bg-white object-contain p-0.5 ring-1 ring-zinc-200"
          />
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <h3 className="font-serif text-base font-bold">
            {experience.companyLinks ? (
              experience.companyLinks.map((c, i) => (
                <span key={c.name}>
                  {i > 0 && " & "}
                  <OptionalLink href={c.url}>{c.name}</OptionalLink>
                </span>
              ))
            ) : (
              <OptionalLink href={experience.companyUrl}>{experience.company}</OptionalLink>
            )}
          </h3>
          <span className="text-sm text-zinc-500 whitespace-nowrap tabular-nums">
            {experience.date}
          </span>
        </div>
        <p className="text-sm text-zinc-700">
          {experience.title}
          {experience.advisors && experience.advisors.length > 0 ? (
            <span className="text-zinc-500">
              {" · "}Advisor{experience.advisors.length > 1 ? "s" : ""}:{" "}
              {experience.advisors.map((a, i) => (
                <span key={a.name}>
                  {i > 0 && (i === experience.advisors!.length - 1 ? " and " : ", ")}
                  <OptionalLink href={a.url}>{a.name}</OptionalLink>
                </span>
              ))}
            </span>
          ) : (
            experience.advisor && <span className="text-zinc-500"> · Advisor: {experience.advisor}</span>
          )}
          {experience.manager && (
            <span className="text-zinc-500"> · Manager: {experience.manager}</span>
          )}
        </p>
        {experience.description && (
          <p className="mt-1 text-sm leading-relaxed text-zinc-600">
            {experience.description}
          </p>
        )}
      </div>
    </div>
  );
}
