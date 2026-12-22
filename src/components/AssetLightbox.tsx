import React, { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, X } from 'lucide-react';
import type { LightboxMedia } from '../data/profile';
import { ResilientImage } from './ResilientImage';

interface AssetLightboxProps {
  media: LightboxMedia | null;
  theme: 'dark' | 'light';
  onClose: () => void;
}

export const AssetLightbox: React.FC<AssetLightboxProps> = ({ media, theme, onClose }) => {
  const [previewVariant, setPreviewVariant] = useState<'dark' | 'light'>(theme);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setPreviewVariant(theme);
    setCopied(false);
  }, [media, theme]);

  useEffect(() => {
    if (!media) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [media, onClose]);

  if (!media) return null;

  const isAsset = media.kind === 'asset';
  const title = isAsset ? media.asset.title : media.title;
  const description = isAsset ? media.asset.description : media.description;
  const activeSrc = isAsset
    ? media.asset.darkSrc && media.asset.lightSrc
      ? previewVariant === 'dark'
        ? media.asset.darkSrc
        : media.asset.lightSrc
      : media.asset.src
    : media.src;

  const markdownSnippet = isAsset
    ? `![${title}](https://raw.githubusercontent.com/KBRDevUz/KBRDevUz/main${activeSrc})`
    : '';

  const handleCopy = async () => {
    if (!markdownSnippet) return;
    try {
      await navigator.clipboard.writeText(markdownSnippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/90 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl overflow-hidden rounded-lg border border-zinc-800 bg-[#111114] text-zinc-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-zinc-800 px-6 py-4">
          <div className="min-w-0">
            <h3 className="truncate text-lg font-semibold tracking-tight text-white">{title}</h3>
            <p className="mt-0.5 text-sm text-zinc-400">{description}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-zinc-700 text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white focus-visible:outline-2 focus-visible:outline-blue-400"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div
          className={`flex min-h-[280px] items-center justify-center p-6 sm:p-10 ${
            isAsset && previewVariant === 'light' && media.asset.lightSrc
              ? 'bg-[#EFEEE9]'
              : 'bg-[#09090B]'
          }`}
        >
          <ResilientImage
            src={activeSrc}
            alt={title}
            fallbackTitle={title}
            className="max-h-[60vh] w-auto max-w-full rounded object-contain"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-800 px-6 py-4">
          <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400">
            {isAsset ? (
              <>
                <code className="font-mono text-zinc-300">{activeSrc}</code>
                {media.asset.darkSrc && media.asset.lightSrc && (
                  <div className="inline-flex items-center gap-1 rounded-md bg-zinc-900 p-1">
                    <button
                      type="button"
                      onClick={() => setPreviewVariant('dark')}
                      className={`whitespace-nowrap rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                        previewVariant === 'dark'
                          ? 'bg-zinc-700 text-white'
                          : 'text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      Dark
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewVariant('light')}
                      className={`whitespace-nowrap rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                        previewVariant === 'light'
                          ? 'bg-white text-zinc-950'
                          : 'text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      Light
                    </button>
                  </div>
                )}
              </>
            ) : (
              <span>{media.meta}</span>
            )}
          </div>

          {isAsset && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-zinc-700 px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:bg-zinc-800"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-blue-400" />
                    Copied Markdown
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Markdown
                  </>
                )}
              </button>
              <a
                href={activeSrc}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md bg-blue-500 px-3.5 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-blue-400"
              >
                Open SVG
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
