import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { TECH_CATEGORIES, TECHNOLOGIES, type TechCategory } from '../data/profile';

const CATEGORY_LABELS: Record<TechCategory, string> = {
  languages: 'Language',
  web: 'Web & App',
  databases: 'Database & Data',
  tools: 'Tooling',
};

export const StackIndex: React.FC = () => {
  const [techFilter, setTechFilter] = useState<'all' | TechCategory>('all');

  const filteredTech = useMemo(() => {
    if (techFilter === 'all') return TECHNOLOGIES;
    return TECHNOLOGIES.filter((item) => item.category === techFilter);
  }, [techFilter]);

  return (
    <section
      id="stack"
      className="scroll-mt-20 border-t border-zinc-200 py-20 dark:border-zinc-800/80 sm:py-28"
    >
      <div className="flex flex-col justify-between gap-6 border-b border-zinc-200 pb-8 dark:border-zinc-800/80 lg:flex-row lg:items-end">
        <div className="max-w-xl">
          <p className="font-editorial text-sm italic text-zinc-500 dark:text-zinc-400">
            Capabilities & Index
          </p>
          <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">
            Technical Stack
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-[15px]">
            Languages, runtimes, databases, and developer tooling across web, mobile, and desktop workflows.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter technologies"
          className="flex flex-wrap items-center gap-1 rounded-md bg-zinc-200/70 p-1 dark:bg-zinc-900"
        >
          {TECH_CATEGORIES.map((category) => {
            const isActive = techFilter === category.id;
            const count =
              category.id === 'all'
                ? TECHNOLOGIES.length
                : TECHNOLOGIES.filter((t) => t.category === category.id).length;

            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setTechFilter(category.id)}
                className={`whitespace-nowrap rounded px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                  isActive
                    ? 'bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-zinc-50'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-200'
                }`}
              >
                {category.label}
                <span className="ml-1.5 font-mono text-[11px] tabular-nums opacity-60">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 divide-y divide-zinc-200/90 border-b border-zinc-200/90 dark:divide-zinc-800/80 dark:border-zinc-800/80 md:grid-cols-2 md:divide-y-0 lg:grid-cols-3">
        {filteredTech.map((tech, index) => (
          <a
            key={tech.name}
            href={tech.url}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between gap-4 border-b border-zinc-200/80 py-5 transition-colors duration-150 hover:bg-zinc-200/40 dark:border-zinc-800/80 dark:hover:bg-zinc-900/50 md:px-4 md:odd:border-r md:odd:border-zinc-200/80 dark:md:odd:border-zinc-800/80 lg:border-r lg:border-zinc-200/80 lg:[&:nth-child(3n)]:border-r-0 dark:lg:border-zinc-800/80"
          >
            <div className="flex min-w-0 items-baseline gap-4">
              <span className="shrink-0 font-mono text-xs tabular-nums text-zinc-400 dark:text-zinc-500">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="min-w-0">
                <div className="truncate text-base font-semibold tracking-tight text-zinc-950 transition-colors group-hover:text-blue-600 dark:text-zinc-100 dark:group-hover:text-blue-400">
                  {tech.name}
                </div>
                <div className="mt-0.5 flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="truncate">{tech.note}</span>
                  <span aria-hidden="true">·</span>
                  <span className="shrink-0">{CATEGORY_LABELS[tech.category]}</span>
                </div>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
          </a>
        ))}
      </div>
    </section>
  );
};
