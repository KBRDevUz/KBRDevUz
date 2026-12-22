import React, { useState } from 'react';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { KIRAME_PROJECT, MOTIONFORGE_PROJECT, type LightboxMedia } from '../data/profile';
import { ResilientImage } from './ResilientImage';
import kirameVisual from '../assets/images/project_kirame_commerce_1797951650688.jpg';
import motionforgeVisual from '../assets/images/project_motionforge_voxel_1797951651924.jpg';

interface ProjectShowcaseProps {
  onOpenMedia: (media: LightboxMedia) => void;
}

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({ onOpenMedia }) => {
  const [activeLangIndex, setActiveLangIndex] = useState<number | null>(null);
  const [showAllCountries, setShowAllCountries] = useState(false);

  const activeComposition =
    activeLangIndex !== null ? MOTIONFORGE_PROJECT.composition[activeLangIndex] : null;

  const visibleCountries = showAllCountries
    ? KIRAME_PROJECT.countries
    : KIRAME_PROJECT.countries.slice(0, 6);

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t border-zinc-200 py-20 dark:border-zinc-800/80 sm:py-28"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-8 dark:border-zinc-800/80 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="font-editorial text-sm italic text-zinc-500 dark:text-zinc-400">
            Selected Works
          </p>
          <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-balance text-zinc-950 dark:text-zinc-50 sm:text-4xl">
            Featured Projects
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          Practical commerce software and real-time 3D tooling built for everyday creators and businesses.
        </p>
      </div>

      {/* 01. Kirame.uz */}
      <article className="grid grid-cols-1 items-stretch gap-10 border-b border-zinc-200 py-14 dark:border-zinc-800/80 lg:grid-cols-12 lg:gap-14 lg:py-20">
        <div className="lg:col-span-7">
          <button
            type="button"
            onClick={() =>
              onOpenMedia({
                kind: 'image',
                title: 'Kirame.uz — Commerce Platform',
                description: KIRAME_PROJECT.summary,
                src: kirameVisual,
                meta: `${KIRAME_PROJECT.category} · ${KIRAME_PROJECT.countries.length} Countries`,
              })
            }
            aria-label="Inspect Kirame.uz visual full screen"
            className="group relative block aspect-[4/3] w-full overflow-hidden rounded-lg bg-zinc-200 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-zinc-900 lg:h-full lg:aspect-auto"
          >
            <ResilientImage
              src={kirameVisual}
              alt="Minimalist aluminum tablet showcasing a modern commerce workspace"
              fallbackTitle="Kirame.uz Commerce System"
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
            />
            <span className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-md bg-zinc-950/75 px-3 py-1.5 text-xs font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
              <Maximize2 className="h-3.5 w-3.5" />
              Inspect
            </span>
          </button>
        </div>

        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              <span className="font-mono tabular-nums text-zinc-900 dark:text-zinc-200">01</span>
              <span aria-hidden="true">/</span>
              <span>{KIRAME_PROJECT.category}</span>
            </div>

            <h3 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-[2.25rem]">
              {KIRAME_PROJECT.title}
            </h3>

            <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
              {KIRAME_PROJECT.summary}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              <span>Built with</span>
              <span aria-hidden="true">·</span>
              <span className="text-zinc-800 dark:text-zinc-200">
                {KIRAME_PROJECT.stack.join(' · ')}
              </span>
            </div>

            <div className="mt-8 border-t border-zinc-200 pt-6 dark:border-zinc-800">
              <div className="flex items-baseline justify-between gap-4">
                <h4 className="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                  Available Countries
                </h4>
                <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                  {KIRAME_PROJECT.countries.length} regions
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                {visibleCountries.map((country) => (
                  <div
                    key={country}
                    className="border-b border-zinc-200/70 pb-1.5 dark:border-zinc-800/70"
                  >
                    {country}
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShowAllCountries((prev) => !prev)}
                className="mt-3 text-xs font-semibold text-blue-600 underline-offset-4 transition-colors hover:underline dark:text-blue-400"
              >
                {showAllCountries
                  ? 'Show fewer regions'
                  : `View all ${KIRAME_PROJECT.countries.length} regions`}
              </button>
            </div>
          </div>

          <div className="mt-8 pt-2">
            <a
              href={KIRAME_PROJECT.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-md bg-zinc-950 px-5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-600 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-blue-400"
            >
              Visit kirame.uz
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </article>

      {/* 02. MotionForge */}
      <article className="grid grid-cols-1 items-stretch gap-10 pt-14 lg:grid-cols-12 lg:gap-14 lg:pt-20">
        <div className="order-2 flex flex-col justify-between lg:order-1 lg:col-span-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              <span className="font-mono tabular-nums text-zinc-900 dark:text-zinc-200">02</span>
              <span aria-hidden="true">/</span>
              <span>{MOTIONFORGE_PROJECT.category}</span>
            </div>

            <h3 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-[2.25rem]">
              {MOTIONFORGE_PROJECT.title}
            </h3>

            <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
              {MOTIONFORGE_PROJECT.summary}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              <span>Interface</span>
              <span aria-hidden="true">·</span>
              <span className="text-zinc-800 dark:text-zinc-200">
                {MOTIONFORGE_PROJECT.interfaceLanguages
                  .map((lang) => `${lang.name} (${lang.status})`)
                  .join(' · ')}
              </span>
            </div>

            <div className="mt-8 border-t border-zinc-200 pt-6 dark:border-zinc-800">
              <div className="flex items-baseline justify-between gap-4">
                <h4 className="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                  Codebase Composition
                </h4>
                <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                  {activeComposition
                    ? `${activeComposition.name} · ${activeComposition.percent}%`
                    : 'Hover or tap to inspect'}
                </span>
              </div>

              <div
                className="mt-4 flex h-3 w-full overflow-hidden rounded-sm bg-zinc-200 dark:bg-zinc-800"
                onMouseLeave={() => setActiveLangIndex(null)}
              >
                {MOTIONFORGE_PROJECT.composition.map((segment, index) => {
                  const isDimmed = activeLangIndex !== null && activeLangIndex !== index;
                  return (
                    <button
                      key={segment.name}
                      type="button"
                      onMouseEnter={() => setActiveLangIndex(index)}
                      onFocus={() => setActiveLangIndex(index)}
                      onClick={() =>
                        setActiveLangIndex((prev) => (prev === index ? null : index))
                      }
                      aria-label={`${segment.name}: ${segment.percent}%`}
                      style={{
                        width: `${segment.percent}%`,
                        backgroundColor: segment.color,
                      }}
                      className={`h-full transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-white ${
                        isDimmed ? 'opacity-30' : 'opacity-100'
                      }`}
                    />
                  );
                })}
              </div>

              <div className="mt-4 grid grid-cols-1 gap-y-2 sm:grid-cols-2 sm:gap-x-6">
                {MOTIONFORGE_PROJECT.composition.map((segment, index) => {
                  const isHighlighted = activeLangIndex === index;
                  return (
                    <button
                      key={segment.name}
                      type="button"
                      onMouseEnter={() => setActiveLangIndex(index)}
                      onMouseLeave={() => setActiveLangIndex(null)}
                      onClick={() =>
                        setActiveLangIndex((prev) => (prev === index ? null : index))
                      }
                      className={`flex items-center justify-between gap-2 border-b pb-1.5 text-left text-xs transition-colors ${
                        isHighlighted
                          ? 'border-blue-600 text-zinc-950 dark:border-blue-400 dark:text-white'
                          : 'border-zinc-200/70 text-zinc-600 hover:text-zinc-950 dark:border-zinc-800/70 dark:text-zinc-400 dark:hover:text-zinc-200'
                      }`}
                    >
                      <span className="truncate font-medium">{segment.name}</span>
                      <span className="shrink-0 font-mono tabular-nums text-zinc-900 dark:text-zinc-200">
                        {segment.percent}%
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-8 pt-2">
            <a
              href={MOTIONFORGE_PROJECT.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-md bg-zinc-950 px-5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-600 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-blue-400"
            >
              View on GitHub
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-7">
          <button
            type="button"
            onClick={() =>
              onOpenMedia({
                kind: 'image',
                title: 'MotionForge — 3D Minecraft Animation',
                description: MOTIONFORGE_PROJECT.summary,
                src: motionforgeVisual,
                meta: `${MOTIONFORGE_PROJECT.category} · ${MOTIONFORGE_PROJECT.topics.join(' · ')}`,
              })
            }
            aria-label="Inspect MotionForge visual full screen"
            className="group relative block aspect-[4/3] w-full overflow-hidden rounded-lg bg-zinc-900 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 lg:h-full lg:aspect-auto"
          >
            <ResilientImage
              src={motionforgeVisual}
              alt="Architectural 3D voxel blocks arranged along motion arcs inside a dark animation soundstage"
              fallbackTitle="MotionForge Animation Tool"
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
            />
            <span className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-md bg-zinc-950/75 px-3 py-1.5 text-xs font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
              <Maximize2 className="h-3.5 w-3.5" />
              Inspect
            </span>
          </button>
        </div>
      </article>
    </section>
  );
};
