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

function socialLinks(aboutMe: AboutMe) {
  const links: { href: string; label: string; icon: React.ReactNode }[] = [];
  if (aboutMe.googleScholarUrl)
    links.push({ href: aboutMe.googleScholarUrl, label: "Google Scholar", icon: <GraduationCap size={16} /> });
  if (aboutMe.githubUsername)
    links.push({ href: `https://github.com/${aboutMe.githubUsername}`, label: "GitHub", icon: <Github size={16} /> });
  if (aboutMe.twitterUsername)
    links.push({ href: `https://x.com/${aboutMe.twitterUsername}`, label: `X (@${aboutMe.twitterUsername})`, icon: <XLogo /> });
  if (aboutMe.linkedinUsername)
    links.push({ href: `https://www.linkedin.com/in/${aboutMe.linkedinUsername}`, label: "LinkedIn", icon: <Linkedin size={16} /> });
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
        <div className="space-y-2">
          {aboutMe.cvUrl && (
            <a
              href={aboutMe.cvUrl}
              className="group flex items-center gap-2 text-base hover:text-zinc-500 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <StickyNote size={14} className="text-black group-hover:-translate-y-0.5 transition-transform duration-300" />
              <span className="tracking-wider uppercase">CV</span>
            </a>
          )}
          <a
            href={`mailto:${aboutMe.email}`}
            className="group flex items-center gap-2 text-base hover:text-zinc-500 transition-colors"
          >
            <Mail size={14} className="text-black group-hover:-translate-y-0.5 transition-transform duration-300" />
            {aboutMe.email}
          </a>
          <div className="flex items-center gap-2 pt-2">
            {socialLinks(aboutMe).map(({ href, label, icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                title={label}
                className="flex h-9 w-9 items-center justify-center rounded-full ring-1 ring-zinc-300 text-zinc-700 hover:bg-zinc-900 hover:text-white hover:ring-zinc-900 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}