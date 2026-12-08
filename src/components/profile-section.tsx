import Image from "next/image";
import {
  Github,
  Linkedin,
  Mail,
  StickyNote,
  GraduationCap,
} from "lucide-react";
import { AboutMe } from "@/data/aboutme";

// X (formerly Twitter) logo; lucide only ships the old bird.
function XLogo({ size = 15 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

// One list, one style: CV, email and profiles all render the same way.
function profileLinks(aboutMe: AboutMe) {
  const links: { href: string; label: string; title: string; icon: React.ReactNode; external: boolean }[] = [];
  if (aboutMe.cvUrl) links.push({ href: aboutMe.cvUrl, label: "CV", title: "CV (PDF)", icon: <StickyNote size={15} />, external: true });
  links.push({ href: `mailto:${aboutMe.email}`, label: "Email", title: aboutMe.email, icon: <Mail size={15} />, external: false });
  if (aboutMe.googleScholarUrl)
    links.push({ href: aboutMe.googleScholarUrl, label: "Scholar", title: "Google Scholar", icon: <GraduationCap size={15} />, external: true });
  if (aboutMe.githubUsername)
    links.push({ href: `https://github.com/${aboutMe.githubUsername}`, label: "GitHub", title: `github.com/${aboutMe.githubUsername}`, icon: <Github size={15} />, external: true });
  if (aboutMe.twitterUsername)
    links.push({ href: `https://x.com/${aboutMe.twitterUsername}`, label: "X", title: `@${aboutMe.twitterUsername}`, icon: <XLogo size={14} />, external: true });
  if (aboutMe.linkedinUsername)
    links.push({ href: `https://www.linkedin.com/in/${aboutMe.linkedinUsername}`, label: "LinkedIn", title: "LinkedIn", icon: <Linkedin size={15} />, external: true });
  return links;
}

interface ProfileSectionProps {
  aboutMe: AboutMe;
}

export function ProfileSection({ aboutMe }: ProfileSectionProps) {
  if (!aboutMe) {
    return null;
  }

  return (
    <div className="space-y-2 md:sticky top-12 flex flex-col">
      <div className="flex flex-row items-center md:flex-col md:items-start gap-5 md:gap-4">
        {aboutMe.imageUrl && (
          <div className="w-24 sm:w-32 md:w-[65%] flex-shrink-0">
            <Image
              src={aboutMe.imageUrl}
              alt={aboutMe.name}
              width={720}
              height={960}
              priority
              sizes="(min-width: 768px) 200px, 128px"
              className="rounded-lg w-full h-auto"
            />
          </div>
        )}
        <div className="min-w-0 flex-1 md:w-full">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold mb-2 md:mb-3">
            {aboutMe.name}
          </h1>
          {aboutMe.altName && (
            <p className="text-lg leading-relaxed mb-2 md:mb-3" style={{ fontFamily: 'var(--font-noto-serif-sc)' }}>
              {aboutMe.altName}
            </p>
          )}
          {aboutMe.tagline && (
            <p className="text-sm leading-relaxed text-zinc-600 md:mb-6">{aboutMe.tagline}</p>
          )}
        </div>
      </div>
      <div>
        {aboutMe.title && (
        <p className="text-sm leading-relaxed uppercase mb-6">
          {aboutMe.title},
          <br />
          {aboutMe.institutionUrl ? (
            <a
              href={aboutMe.institutionUrl}
              className="hover:text-zinc-500 transition-colors duration-300"
              target="_blank"
              rel="noopener noreferrer"
            >
              {aboutMe.institution}
            </a>
          ) : (
            aboutMe.institution
          )}
        </p>
        )}
        <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 max-w-[17rem] mt-4 md:mt-0">
          {profileLinks(aboutMe).map(({ href, label, title, icon, external }) => (
            <li key={label}>
              <a
                href={href}
                title={title}
                className="group inline-flex items-center gap-2 whitespace-nowrap text-[15px] hover:text-zinc-500 transition-colors"
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <span className="text-black group-hover:-translate-y-0.5 transition-transform duration-300">{icon}</span>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}