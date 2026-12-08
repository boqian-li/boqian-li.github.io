"use client";

import Image from "next/image";
import { useState, useRef } from "react";
import { ArrowUpRight, StickyNote, Video, Code, Globe } from "lucide-react";
import { Publication } from "@/data/publication";

function formatStars(n: number) {
  return n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k` : `${n}`;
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
            height={315}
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
              className={`absolute top-0 left-0 w-full h-auto rounded-md transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0"}`}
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
        <h3 className="font-serif text-lg mb-1 font-bold">{publication.title}</h3>
        <div className="flex flex-row flex-wrap gap-2 items-center mb-2">
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wide whitespace-nowrap ${
              publication.year
                ? "bg-[#1e86c8]/10 text-[#16679c]"
                : "bg-zinc-100 text-zinc-600"
            }`}
          >
            {[publication.conference, publication.year].filter(Boolean).join(" ")}
          </span>
          {publication.award && (
            <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800">
              {publication.award}
            </span>
          )}
        </div>
        <p className="text-sm mb-3" dangerouslySetInnerHTML={{ __html: publication.authors }} />
        <div className="flex flex-row flex-wrap gap-x-4 gap-y-2">
          {publication.projectUrl && (
            <a
              href={publication.projectUrl}
              className="group inline-flex items-center gap-2 text-sm font-bold"
              target="_blank"
            >
              <Globe
                size={12}
                className="text-black group-hover:-translate-y-0.5 transition-transform duration-300"
              />
              <span className="tracking-wider uppercase text-sm hover:text-zinc-500 transition-colors duration-300 underline">Project Page</span>
            </a>
          )}
          {publication.paperUrl && (
            <a
              href={publication.paperUrl}
              className="group inline-flex items-center gap-2 text-sm font-bold"
              target="_blank"
            >
              <StickyNote
                size={12}
                className="text-black group-hover:-translate-y-0.5 transition-transform duration-300"
              />
              <span className="tracking-wider uppercase text-sm hover:text-zinc-500 transition-colors duration-300 underline">Paper</span>
            </a>
          )}
          {!publication.paperUrl && publication.paperComingSoon && (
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
          {publication.codeUrl && (
            <a
              href={publication.codeUrl}
              className="group inline-flex items-center gap-2 text-sm font-bold"
              target="_blank"
            >
              <Code
                size={12}
                className="text-black group-hover:-translate-y-0.5 transition-transform duration-300"
              />
              <span className="tracking-wider uppercase text-sm hover:text-zinc-500 transition-colors duration-300 underline">Code</span>
              {stars !== undefined && stars > 0 && (
                <span className="ml-0.5 inline-flex items-center gap-0.5 rounded-full bg-zinc-100 px-1.5 py-0.5 text-xs font-medium text-zinc-700 no-underline">
                  ★ {formatStars(stars)}
                </span>
              )}
            </a>
          )}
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