"use client";

import Image from "next/image";
import { useState, useRef } from "react";
import {
  ArrowUpRight, BookMarked, BookOpen, ChartBarDecreasing, Code,
  FileText, Globe, Video, type LucideIcon,
} from "lucide-react";
import { Publication } from "@/data/publication";

const badgeStyles = {
  accepted: "bg-[#1e86c8]/10 text-[#16679c]",
  arxiv: "bg-zinc-100 text-zinc-600",
  review: "bg-zinc-100 text-zinc-600",
  report: "bg-[#e2f2ec] text-[#206851]",
} satisfies Record<Publication["status"], string>;

const statusLabels = {
  arxiv: "arXiv",
  review: "Under review",
  report: "Technical Report",
};

function formatStars(n: number) {
  return n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k` : `${n}`;
}

function PublicationLink({
  url,
  label,
  title,
  icon: Icon,
  stars,
}: {
  url?: string;
  label: string;
  title?: string;
  icon: LucideIcon;
  stars?: number;
}) {
  if (url === undefined) return null;
  const linkText = label === "Technical Report" ? (
    <><span className="report-prefix">Technical </span>Report</>
  ) : label;
  if (url === "") {
    return (
      <span
        className="inline-flex items-center gap-1 sm:gap-2 text-sm font-bold tracking-wider uppercase text-zinc-500 cursor-default"
        title={`${label} coming soon`}
      >
        <Icon size={12} />
        <span>{linkText}</span>
        <span className="sr-only"> (coming soon)</span>
      </span>
    );
  }

  return (
    <a
      href={url}
      title={title}
      aria-label={title}
      className="group inline-flex items-center gap-1.5 text-sm font-bold whitespace-nowrap hover:text-zinc-500 transition-colors"
      target="_blank"
      rel="noopener noreferrer"
    >
      <Icon size={13} className="group-hover:-translate-y-0.5 transition-transform duration-300" />
      <span className={`underline underline-offset-2 decoration-from-font ${label === "arXiv" ? "tracking-wide" : "tracking-wider uppercase"}`}>
        {linkText}
      </span>
      {stars !== undefined && stars > 0 && (
        <span className="publication-stars ml-0.5 inline-flex items-center gap-0.5 rounded-full bg-zinc-100 px-1.5 py-0.5 text-xs font-medium text-zinc-700">
          ★ {formatStars(stars)}
        </span>
      )}
    </a>
  );
}

export function PublicationEntry({
  publication,
  stars,
}: {
  publication: Publication;
  stars?: number;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const gifRef = useRef<HTMLImageElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Hover media is fetched only on the first hover, so the page itself stays light.
  const handleMouseEnter = () => {
    const video = videoRef.current;
    if (video && publication.hoverVideoUrl) {
      if (!video.src) video.src = publication.hoverVideoUrl;
      video.currentTime = 0;
      video.play().catch(() => {});
    } else if (gifRef.current && publication.hoverImageUrl) {
      gifRef.current.src = publication.hoverImageUrl;
    }
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    videoRef.current?.pause();
    setIsHovered(false);
  };

  const hasHover = Boolean(publication.hoverVideoUrl || publication.hoverImageUrl);
  const { status, year } = publication;
  const venue = status === "accepted" ? publication.conference : statusLabels[status];
  const paperLabel = publication.paperLabel ?? (publication.paperUrl?.startsWith("https://arxiv.org/") ? "arXiv" : "Paper");

  return (
    <div
      className="flex flex-col sm:flex-row gap-6"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {publication.imageUrl && (
        <div className="w-full sm:w-1/4 min-w-[160px] relative self-start overflow-hidden rounded-md">
          <Image
            src={publication.imageUrl}
            alt={publication.title}
            width={560}
            height={publication.imageHeight ?? 315}
            sizes="(min-width: 640px) 180px, 100vw"
            className={`w-full h-auto rounded-md transition-opacity duration-300 ${isHovered && hasHover ? "opacity-0" : "opacity-100"}`}
          />
          {publication.hoverVideoUrl ? (
            <video
              ref={videoRef}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden="true"
              className={`absolute inset-0 m-auto w-full h-auto rounded-md transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0"}`}
            />
          ) : (
            publication.hoverImageUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                ref={gifRef}
                alt=""
                aria-hidden="true"
                className={`absolute top-0 left-0 w-full h-auto rounded-md transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0"}`}
              />
            )
          )}
        </div>
      )}
      <div className="flex flex-col flex-1">
        <h3 className="font-serif text-lg mb-1 font-bold text-balance">{publication.title}</h3>
        <div className="flex flex-row flex-wrap gap-2 items-center mb-2">
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wide whitespace-nowrap ${badgeStyles[status]}`}
          >
            {[venue, year].filter(Boolean).join(status === "accepted" ? " " : ", ")}
          </span>
          {publication.award && (
            <span className="inline-flex items-center rounded-xl border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs text-balance font-medium text-amber-800">
              {publication.award}
            </span>
          )}
        </div>
        <p className="text-sm mb-3" dangerouslySetInnerHTML={{ __html: publication.authors }} />
        {publication.blog && (
          <a
            href={publication.blog.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex self-start items-baseline gap-2 text-sm mb-2 hover:text-zinc-500"
          >
            <BookOpen size={12} className="shrink-0 self-start mt-1" />
            <span className="font-bold tracking-wider uppercase">Blog</span>
            <span className="underline decoration-zinc-400 underline-offset-2 text-balance">{publication.blog.title}</span>
          </a>
        )}
        <div className="publication-resources flex flex-wrap gap-x-2.5 lg:gap-x-4 gap-y-2">
          <PublicationLink url={publication.leaderboardUrl} label="Leaderboard" icon={ChartBarDecreasing} />
          <PublicationLink url={publication.projectUrl} label="Project" icon={Globe} />
          <PublicationLink url={publication.paperUrl} label={paperLabel} icon={FileText} />
          {publication.paperUrl === undefined && publication.paperComingSoon && (
            <span className="inline-flex items-center gap-2 text-sm font-bold text-zinc-400 cursor-default" title="arXiv link coming soon">
              <FileText size={12} />
              <span className="tracking-wider uppercase text-sm">arXiv (coming soon)</span>
            </span>
          )}
          {status === "accepted" && (
            <PublicationLink
              url={publication.proceedingsUrl}
              label={publication.conference}
              title={`${venue} ${year} · Published version`}
              icon={BookMarked}
            />
          )}
          <PublicationLink url={publication.videoUrl} label="Video" icon={Video} />
          <PublicationLink url={publication.codeUrl} label="Code" icon={Code} stars={stars} />
          <PublicationLink url={publication.bibtex} label="BibTeX" icon={ArrowUpRight} />
        </div>
        {publication.tldr && (
          <p className="text-sm italic text-zinc-600 mt-3">
            {publication.tldr}
          </p>
        )}
      </div>
    </div>
  );
}
