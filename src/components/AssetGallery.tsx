import React, { useEffect, useMemo, useState } from 'react';
import { Moon, Search, Sun, X } from 'lucide-react';
import {
  LIQUID_AND_M3_BANNERS,
  MD3_CHIP_ASSETS,
  MD3_LEGACY_ASSETS,
  PROFILE_M3_ASSETS,
  type AssetItem,
} from '../data/profile';
import { ResilientImage } from './ResilientImage';

type GalleryTab = 'profile-m3' | 'liquid-glass' | 'md3-legacy' | 'md3-chips';

interface AssetGalleryProps {
  theme: 'dark' | 'light';
  onSelectAsset: (asset: AssetItem) => void;
}

const TABS: { id: GalleryTab; label: string; count: number }[] = [
  { id: 'profile-m3', label: 'Material 3', count: PROFILE_M3_ASSETS.length },
  { id: 'liquid-glass', label: 'Liquid Glass', count: LIQUID_AND_M3_BANNERS.length },
  { id: 'md3-legacy', label: 'MD3 Set', count: MD3_LEGACY_ASSETS.length },
  { id: 'md3-chips', label: 'Badge Chips', count: MD3_CHIP_ASSETS.length },
];

export const AssetGallery: React.FC<AssetGalleryProps> = ({ theme, onSelectAsset }) => {
  const [activeTab, setActiveTab] = useState<GalleryTab>('profile-m3');
  const [cardVariant, setCardVariant] = useState<'dark' | 'light'>(theme);
  const [query, setQuery] = useState('');

  useEffect(() => {
    setCardVariant(theme);
  }, [theme]);

  const rawItems: AssetItem[] =
    activeTab === 'profile-m3'
      ? PROFILE_M3_ASSETS
      : activeTab === 'liquid-glass'
        ? LIQUID_AND_M3_BANNERS
        : activeTab === 'md3-legacy'
          ? MD3_LEGACY_ASSETS
          : MD3_CHIP_ASSETS;

  const filteredItems = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return rawItems;
    return rawItems.filter(
      (item) =>
        item.title.toLowerCase().includes(trimmed) ||
        item.description.toLowerCase().includes(trimmed) ||
        item.src.toLowerCase().includes(trimmed)
    );
  }, [rawItems, query]);

  return (
    <section
      id="archive"
      className="scroll-mt-20 border-t border-zinc-200 py-20 dark:border-zinc-800/80 sm:py-28"
    >
      <div className="flex flex-col justify-between gap-6 border-b border-zinc-200 pb-8 dark:border-zinc-800/80 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="font-editorial text-sm italic text-zinc-500 dark:text-zinc-400">
            Repository Archive
          </p>
          <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">
            SVG Asset Library
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-[15px]">
            Browse all animated headers, Material 3 cards, and profile badges stored in this repository. Select any item to inspect full size or copy its Markdown link.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {activeTab === 'profile-m3' && (
            <div className="inline-flex items-center gap-1 rounded-md bg-zinc-200/70 p-1 dark:bg-zinc-900">
              <button
                type="button"
                onClick={() => setCardVariant('dark')}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                  cardVariant === 'dark'
                    ? 'bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-zinc-50'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-200'
                }`}
              >
                <Moon className="h-3.5 w-3.5" />
                Dark SVG
              </button>
              <button
                type="button"
                onClick={() => setCardVariant('light')}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                  cardVariant === 'light'
                    ? 'bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-zinc-50'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-200'
                }`}
              >
                <Sun className="h-3.5 w-3.5" />
                Light SVG
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div
          role="tablist"
          aria-label="SVG asset categories"
          className="flex flex-wrap items-center gap-1 rounded-md bg-zinc-200/70 p-1 dark:bg-zinc-900"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`whitespace-nowrap rounded px-3.5 py-2 text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-zinc-50'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-200'
                }`}
              >
                {tab.label}
                <span className="ml-1.5 font-mono text-[11px] tabular-nums opacity-60">
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter graphics..."
            aria-label="Filter SVG graphics"
            className="h-10 w-full rounded-md border border-zinc-300 bg-white pr-9 pl-9 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-blue-600 focus:outline-none dark:border-zinc-800 dark:bg-[#111114] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-blue-400"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear filter"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-0.5 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="mt-8 rounded-lg border border-zinc-200 bg-white px-6 py-16 text-center dark:border-zinc-800 dark:bg-[#111114]">
          <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            No SVG graphics match “{query}”.
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="mt-3 text-xs font-semibold text-blue-600 underline-offset-4 hover:underline dark:text-blue-400"
          >
            Clear search filter
          </button>
        </div>
      ) : activeTab === 'md3-chips' ? (
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectAsset(item)}
              className="group flex flex-col items-start gap-2.5 rounded-lg border border-zinc-200 bg-white p-4 text-left transition-colors duration-150 hover:border-blue-600 focus-visible:outline-2 focus-visible:outline-blue-600 dark:border-zinc-800 dark:bg-[#111114] dark:hover:border-blue-400"
            >
              <div className="flex h-11 w-full items-center">
                <ResilientImage
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  fallbackTitle={item.title}
                  className="max-h-9 w-auto max-w-full object-contain transition-transform duration-150 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex w-full items-baseline justify-between gap-2 border-t border-zinc-100 pt-2 dark:border-zinc-800/80">
                <span className="truncate text-xs font-medium text-zinc-800 dark:text-zinc-200">
                  {item.title}
                </span>
                <span className="shrink-0 font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                  {item.src.split('/').pop()}
                </span>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div
          className={`mt-8 grid grid-cols-1 gap-5 ${
            activeTab === 'liquid-glass' ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {filteredItems.map((item) => {
            const displaySrc =
              item.darkSrc && item.lightSrc
                ? cardVariant === 'dark'
                  ? item.darkSrc
                  : item.lightSrc
                : item.src;

            const spanWide =
              activeTab === 'liquid-glass' &&
              (item.id === 'lg-header' || item.id === 'lg-footer');

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectAsset(item)}
                className={`group flex h-full flex-col overflow-hidden rounded-lg border border-zinc-200 bg-white text-left transition-colors duration-150 hover:border-blue-600 focus-visible:outline-2 focus-visible:outline-blue-600 dark:border-zinc-800 dark:bg-[#111114] dark:hover:border-blue-400 ${
                  spanWide ? 'md:col-span-2' : ''
                }`}
              >
                <div
                  className={`flex flex-1 items-center justify-center p-5 ${
                    activeTab === 'profile-m3' && cardVariant === 'light'
                      ? 'bg-[#EFEEE9]'
                      : 'bg-zinc-100 dark:bg-[#0c0c0f]'
                  }`}
                >
                  <ResilientImage
                    src={displaySrc}
                    alt={item.title}
                    loading="lazy"
                    fallbackTitle={item.title}
                    className="h-auto max-h-60 w-full rounded object-contain transition-transform duration-200 group-hover:scale-[1.015]"
                  />
                </div>
                <div className="border-t border-zinc-200/80 px-5 py-3.5 dark:border-zinc-800/80">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="truncate text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                      {item.title}
                    </h3>
                    <span className="shrink-0 font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                      {displaySrc.split('/').pop()}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-1 text-xs text-zinc-500 dark:text-zinc-400">
                    {item.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
};
