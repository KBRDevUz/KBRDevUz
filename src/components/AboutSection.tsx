import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/profile';

const RAW_YAML = `Name: ${PROFILE.name}
Age: ${PROFILE.age}
Location: ${PROFILE.location}
Roles: ${PROFILE.rolesLine}
Focus: ${PROFILE.focus}
Languages: Uzbek, Russian, English
Currently building: ${PROFILE.currentlyBuilding}
Motto: ${PROFILE.motto}`;

export const AboutSection: React.FC = () => {
  const [panelMode, setPanelMode] = useState<'overview' | 'yaml'>('overview');
  const [copiedYaml, setCopiedYaml] = useState(false);

  const handleCopyYaml = async () => {
    try {
      await navigator.clipboard.writeText(RAW_YAML);
      setCopiedYaml(true);
      window.setTimeout(() => setCopiedYaml(false), 1800);
    } catch {
      setCopiedYaml(false);
    }
  };

  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-zinc-200 py-20 dark:border-zinc-800/80 sm:py-28"
    >
      <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p className="font-editorial text-sm italic text-zinc-500 dark:text-zinc-400">
              Profile & Ethos
            </p>
            <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">
              About Me
            </h2>

            <blockquote className="font-editorial mt-8 text-2xl leading-snug italic text-zinc-900 dark:text-zinc-100 sm:text-3xl">
              “{PROFILE.motto}”
            </blockquote>

            <ul className="mt-10 divide-y divide-zinc-200/90 border-y border-zinc-200/90 dark:divide-zinc-800/90 dark:border-zinc-800/90">
              {PROFILE.bioPoints.map((point, idx) => (
                <li
                  key={point}
                  className="flex items-baseline gap-5 py-3.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-[15px]"
                >
                  <span className="shrink-0 font-mono text-xs tabular-nums text-zinc-400 dark:text-zinc-500">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10">
            <h3 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
              Spoken Languages
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {PROFILE.spokenLanguages.map((lang) => (
                <div
                  key={lang.name}
                  className="border-t border-zinc-300 pt-3 dark:border-zinc-700"
                >
                  <div className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
                    {lang.name}
                  </div>
                  <div className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                    {lang.level}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:col-span-5">
          <div className="flex h-full flex-col rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#111114]">
            <div className="flex items-center justify-between gap-4 border-b border-zinc-200 px-5 py-3.5 dark:border-zinc-800">
              <div
                role="tablist"
                aria-label="Profile card view"
                className="inline-flex items-center gap-1 rounded-md bg-zinc-100 p-1 dark:bg-zinc-900"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={panelMode === 'overview'}
                  onClick={() => setPanelMode('overview')}
                  className={`whitespace-nowrap rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                    panelMode === 'overview'
                      ? 'bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-zinc-50'
                      : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                  }`}
                >
                  Overview
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={panelMode === 'yaml'}
                  onClick={() => setPanelMode('yaml')}
                  className={`whitespace-nowrap rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                    panelMode === 'yaml'
                      ? 'bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-zinc-50'
                      : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                  }`}
                >
                  profile.yaml
                </button>
              </div>

              {panelMode === 'yaml' && (
                <button
                  type="button"
                  onClick={handleCopyYaml}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-zinc-300 px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  {copiedYaml ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              )}
            </div>

            {panelMode === 'overview' ? (
              <dl className="flex flex-1 flex-col divide-y divide-zinc-200/80 px-6 py-2 dark:divide-zinc-800/80">
                <div className="py-4">
                  <dt className="text-xs text-zinc-500 dark:text-zinc-400">Developer</dt>
                  <dd className="mt-1 text-base font-semibold text-zinc-950 dark:text-zinc-50">
                    {PROFILE.name}
                  </dd>
                </div>
                <div className="grid grid-cols-2 gap-4 py-4">
                  <div>
                    <dt className="text-xs text-zinc-500 dark:text-zinc-400">Handle</dt>
                    <dd className="mt-1 font-mono text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      @{PROFILE.handle}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-zinc-500 dark:text-zinc-400">Age</dt>
                    <dd className="mt-1 font-mono text-sm font-medium tabular-nums text-zinc-900 dark:text-zinc-100">
                      {PROFILE.age} years old
                    </dd>
                  </div>
                </div>
                <div className="py-4">
                  <dt className="text-xs text-zinc-500 dark:text-zinc-400">Base Location</dt>
                  <dd className="mt-1 text-sm font-medium leading-relaxed text-zinc-900 dark:text-zinc-100">
                    {PROFILE.location}
                  </dd>
                </div>
                <div className="py-4">
                  <dt className="text-xs text-zinc-500 dark:text-zinc-400">Disciplines</dt>
                  <dd className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {PROFILE.rolesLine}
                  </dd>
                </div>
                <div className="py-4">
                  <dt className="text-xs text-zinc-500 dark:text-zinc-400">Currently Building</dt>
                  <dd className="mt-1 text-sm font-medium text-blue-600 dark:text-blue-400">
                    {PROFILE.currentlyBuilding}
                  </dd>
                </div>
                <div className="py-4">
                  <dt className="text-xs text-zinc-500 dark:text-zinc-400">Focus</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {PROFILE.focus}
                  </dd>
                </div>
              </dl>
            ) : (
              <div className="flex flex-1 flex-col bg-zinc-950 p-6 text-zinc-200 dark:bg-[#0c0c0f]">
                <pre className="flex-1 overflow-x-auto font-mono text-xs leading-7 text-zinc-300 sm:text-[13px]">
                  <code>
                    <span className="text-blue-400">Name:</span> {PROFILE.name}
                    {'\n'}
                    <span className="text-blue-400">Age:</span>{' '}
                    <span className="tabular-nums">{PROFILE.age}</span>
                    {'\n'}
                    <span className="text-blue-400">Location:</span> {PROFILE.location}
                    {'\n'}
                    <span className="text-blue-400">Roles:</span> {PROFILE.rolesLine}
                    {'\n'}
                    <span className="text-blue-400">Focus:</span> {PROFILE.focus}
                    {'\n'}
                    <span className="text-blue-400">Languages:</span> Uzbek, Russian, English
                    {'\n'}
                    <span className="text-blue-400">Currently building:</span>{' '}
                    {PROFILE.currentlyBuilding}
                    {'\n'}
                    <span className="text-blue-400">Motto:</span> {PROFILE.motto}
                  </code>
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
