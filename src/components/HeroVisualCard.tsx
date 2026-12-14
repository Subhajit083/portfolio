"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowUpRight, Award, Code2, GitCommitHorizontal, Sparkles } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface HeroVisualCardProps {
  name: string;
  monogram: string;
  avatarUrl?: string;
  location: string;
  projects: Pick<ProjectItem, "id" | "title" | "liveUrl" | "repoUrl">[];
}

const DOT_SLOTS = [
  {
    projectId: "cit-campus-erp",
    shortLabel: "ChronoCIT",
    xPct: 50,
    yPct: 40.36,
    isCore: true,
  },
  {
    projectId: "dsa-solutions",
    shortLabel: "DSA (53)",
    xPct: 25.5,
    yPct: 36.07,
    isCore: false,
  },
  {
    projectId: "projects-works",
    shortLabel: "College Club",
    xPct: 69.5,
    yPct: 31.43,
    isCore: false,
  },
  {
    projectId: "jupyter-notebook",
    shortLabel: "Notebooks",
    xPct: 30.625,
    yPct: 67.5,
    isCore: false,
  },
  {
    projectId: "mern-foundations",
    shortLabel: "MERN",
    xPct: 74.5,
    yPct: 61.79,
    isCore: false,
  },
] as const;

/**
 * Interactive 3D perspective tilt visual centerpiece with cursor spotlight
 * and layered editorial telemetry badges.
 */
export function HeroVisualCard({
  name,
  monogram,
  avatarUrl,
  location,
  projects,
}: HeroVisualCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });
  const [imgError, setImgError] = useState(false);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 11;
    const rx = (0.5 - py) * 11;
    setTilt({ rx, ry, mx: px * 100, my: py * 100 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });
  };

  const projectMap = new Map(projects.map((p) => [p.id, p]));
  const projectDots = DOT_SLOTS.flatMap((slot) => {
    const project = projectMap.get(slot.projectId);
    const href = project?.liveUrl ?? project?.repoUrl;
    if (!project || !href) return [];
    return [{ ...slot, title: project.title, href }];
  });

  return (
    <div
      className="relative mx-auto w-full max-w-md lg:max-w-none"
      style={{ perspective: "1000px" }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
        className="group relative overflow-hidden rounded-2xl border border-border bg-[#171715] shadow-2xl transition-transform duration-200 ease-out will-change-transform"
      >
        {/* Cursor-tracking specular highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(420px circle at ${tilt.mx}% ${tilt.my}%, rgba(224,122,95,0.22), transparent 55%)`,
          }}
        />

        {/* Bespoke Geometric Sculpture Artwork with clickable Project Link Dots */}
        <div className="relative aspect-[10/7] w-full overflow-hidden">
          <Image
            src="/images/hero-sculpture.svg"
            alt="Abstract geometric AI and systems architecture artwork"
            width={800}
            height={560}
            priority
            unoptimized
            className="h-full w-full object-cover"
          />

          {/* Interactive Project Link Dots aligned with orbital & cube nodes */}
          {projectDots.map((dot) => (
            <a
              key={dot.projectId}
              href={dot.href}
              target="_blank"
              rel="noreferrer"
              title={`${dot.title} — Open project`}
              aria-label={`${dot.title} (${dot.href})`}
              style={{ left: `${dot.xPct}%`, top: `${dot.yPct}%` }}
              className="group/dot absolute z-20 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E07A5F]"
            >
              <span
                aria-hidden="true"
                className={`animate-status-ring absolute h-4 w-4 rounded-full ${
                  dot.isCore ? "bg-[#FAF9F6]/70" : "bg-[#E07A5F]/65"
                }`}
              />
              <span
                aria-hidden="true"
                className={`relative rounded-full transition-transform duration-200 group-hover/dot:scale-150 ${
                  dot.isCore
                    ? "h-2.5 w-2.5 bg-[#FAF9F6] ring-2 ring-[#E07A5F]/80"
                    : "h-2 w-2 bg-[#E07A5F] ring-2 ring-white/25"
                }`}
              />
              <span
                className="pointer-events-none absolute left-1/2 top-full mt-1 inline-flex -translate-x-1/2 items-center gap-0.5 whitespace-nowrap rounded-full border border-white/15 bg-black/75 px-2 py-0.5 font-mono text-[9.5px] font-medium text-[#FAF9F6] backdrop-blur-md transition-all duration-200 group-hover/dot:border-[#E07A5F]/80 group-hover/dot:bg-[#1C1A18] group-hover/dot:text-[#E07A5F]"
              >
                <span>{dot.shortLabel}</span>
                <ArrowUpRight className="h-2.5 w-2.5 text-[#E07A5F]" aria-hidden="true" />
              </span>
            </a>
          ))}

          {/* Floating top-right live pill */}
          <div className="absolute right-4 top-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-3 py-1 font-mono text-[11px] text-[#F2F0EA] backdrop-blur-md">
            <Sparkles className="h-3 w-3 text-[#E07A5F]" aria-hidden="true" />
            <span>BCA (AI) · &apos;28</span>
          </div>
        </div>

        {/* Profile Identity Strip inside the Visual Card */}
        <div className="relative z-20 border-t border-white/10 bg-[#141412]/95 p-5 sm:p-6 text-[#F2F0EA]">
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="relative h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden rounded-full border-2 border-[#E07A5F]/80 bg-[#21201D] ring-4 ring-[#E07A5F]/15 shadow-lg">
              {avatarUrl && !imgError ? (
                <Image
                  src={avatarUrl}
                  alt={name}
                  width={96}
                  height={96}
                  unoptimized
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              ) : (
                <span className="flex h-full w-full items-center justify-center font-mono text-xl font-semibold text-[#F2F0EA]">
                  {monogram}
                </span>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate font-serif text-2xl sm:text-3xl leading-tight text-[#FAF9F6]">
                {name}
              </p>
              <p className="mt-0.5 font-mono text-xs leading-relaxed text-[#A6A39A]">
                {location}
              </p>
            </div>
          </div>

          {/* Mini Telemetry Badges */}
          <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/10 pt-4 font-mono text-[11px]">
            <div className="rounded-md bg-white/5 px-2.5 py-2">
              <div className="flex items-center gap-1 text-[#E07A5F]">
                <Code2 className="h-3 w-3" aria-hidden="true" />
                <span className="font-semibold text-[#FAF9F6]">53</span>
              </div>
              <p className="mt-0.5 text-[10px] text-[#A6A39A]">DSA Solved</p>
            </div>

            <div className="rounded-md bg-white/5 px-2.5 py-2">
              <div className="flex items-center gap-1 text-[#E07A5F]">
                <GitCommitHorizontal className="h-3 w-3" aria-hidden="true" />
                <span className="font-semibold text-[#FAF9F6]">Top 13</span>
              </div>
              <p className="mt-0.5 text-[10px] text-[#A6A39A]">IIT BBS · Nexons</p>
            </div>

            <div className="rounded-md bg-white/5 px-2.5 py-2">
              <div className="flex items-center gap-1 text-[#E07A5F]">
                <Award className="h-3 w-3" aria-hidden="true" />
                <span className="font-semibold text-[#FAF9F6]">Azure</span>
              </div>
              <p className="mt-0.5 text-[10px] text-[#A6A39A]">AI Certified</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}