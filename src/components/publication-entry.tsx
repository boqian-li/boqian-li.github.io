"use client";

import Image from "next/image";
import { useState, useRef } from "react";
import { ArrowUpRight, BookOpen, ChartBarDecreasing, StickyNote, Video, Code, Globe, type LucideIcon } from "lucide-react";
import { Publication } from "@/data/publication";

function formatStars(n: number) {
  return n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k` : `${n}`;
}

function PublicationLink({
  url,
  label,
  icon: Icon,
  stars,
}: {
  url?: string;
  label: string;
  icon: LucideIcon;
  stars?: number;
}) {
  if (url === undefined) return null;
  if (url === "") {
    return (
      <span
        className="inline-flex items-center gap-1 sm:gap-2 text-sm font-bold tracking-wider uppercase text-zinc-500 cursor-default"
        title={`${label} coming soon`}
      >
        <Icon size={12} />
        {label}
        <span className="sr-only"> (coming soon)</span>
      </span>
    );
  }

  return (
    <a
      href={url}
      className="group inline-flex items-center gap-2 text-sm font-bold"
      target="_blank"
      rel="noopener noreferrer"
    >
      <Icon size={12} className="text-black group-hover:-translate-y-0.5 transition-transform duration-300" />
      <span className="tracking-wider uppercase text-sm hover:text-zinc-500 transition-colors duration-300 underline">{label}</span>
      {stars !== undefined && stars > 0 && (
        <span className="ml-0.5 inline-flex items-center gap-0.5 rounded-full bg-zinc-100 px-1.5 py-0.5 text-xs font-medium text-zinc-700 no-underline">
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
  const underReview = publication.conference === "Under review";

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
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wide whitespace-nowrap ${
              publication.year && !underReview
                ? "bg-[#1e86c8]/10 text-[#16679c]"
                : "bg-zinc-100 text-zinc-600"
            }`}
          >
            {[publication.conference, publication.year].filter(Boolean).join(underReview ? ", " : " ")}
          </span>
          {publication.award && (
            <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800">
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
        <div className={`flex flex-wrap gap-x-2.5 sm:gap-x-4 gap-y-2 ${publication.blog ? "publication-resources" : ""}`}>
          <PublicationLink url={publication.leaderboardUrl} label="Leaderboard" icon={ChartBarDecreasing} />
          <PublicationLink url={publication.projectUrl} label="Project Page" icon={Globe} />
          <PublicationLink url={publication.paperUrl} label={publication.paperLabel ?? "Paper"} icon={StickyNote} />
          {publication.paperUrl === undefined && publication.paperComingSoon && (
            <span className="inline-flex items-center gap-2 text-sm font-bold text-zinc-400 cursor-default" title="arXiv link coming soon">
              <StickyNote size={12} />
              <span className="tracking-wider uppercase text-sm">arXiv (coming soon)</span>
            </span>
          )}
          {publication.proceedingsUrl && (
            <a
              href={publication.proceedingsUrl}
              className="group inline-flex items-center gap-2 text-sm font-bold"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ArrowUpRight
                size={12}
                className="text-black group-hover:-translate-y-0.5 transition-transform duration-300"
              />
              <span className="tracking-wider uppercase text-sm hover:text-zinc-500 transition-colors duration-300 underline">Proceedings</span>
            </a>
          )}
          {publication.videoUrl && (
            <a
              href={publication.videoUrl}
              className="group inline-flex items-center gap-2 text-sm font-bold"
              target="_blank"
            >
              <Video
                size={12}
                className="text-black group-hover:-translate-y-0.5 transition-transform duration-300"
              />
              <span className="tracking-wider uppercase text-sm hover:text-zinc-500 transition-colors duration-300 underline">Video</span>
            </a>
          )}
          <PublicationLink url={publication.codeUrl} label="Code" icon={Code} stars={stars} />
          {publication.bibtex && (
            <a
              href={publication.bibtex}
              className="group inline-flex items-center gap-2 text-sm font-bold"
              target="_blank"
            >
              <ArrowUpRight
                size={12}
                className="text-black group-hover:-translate-y-0.5 transition-transform duration-300"
              />
              <span className="tracking-wider uppercase text-sm hover:text-zinc-500 transition-colors duration-300 underline">BibTeX</span>
            </a>
          )}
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
