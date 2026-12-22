import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Check, Copy, Moon, Sun } from 'lucide-react';
import { Header } from './components/Header';
import { ProjectShowcase } from './components/ProjectShowcase';
import { AboutSection } from './components/AboutSection';
import { StackIndex } from './components/StackIndex';
import { AssetGallery } from './components/AssetGallery';
import { AssetLightbox } from './components/AssetLightbox';
import { ResilientImage } from './components/ResilientImage';
import {
  CONTACTS,
  KIRAME_PROJECT,
  MOTIONFORGE_PROJECT,
  PROFILE,
  TECHNOLOGIES,
  type LightboxMedia,
} from './data/profile';
import heroSculptureImg from './assets/images/about_editorial_abstract_1797951655540.jpg';

const STORAGE_THEME_KEY = 'kbrdevuz-theme';

const MARQUEE_ITEMS = [
  'Full Stack Developer',
  'Mobile & Desktop',
  'Kirame.uz',
  'MotionForge',
  'Uzbekistan',
  'Web Engineering',
  'Minecraft Animation',
  'PHP · TypeScript · C++ · Rust',
];

const HERO_METRICS = [
  { value: '02', label: 'Featured Products', note: 'Kirame.uz & MotionForge' },
  {
    value: String(KIRAME_PROJECT.countries.length).padStart(2, '0'),
    label: 'Regional Markets',
    note: 'Kirame.uz availability',
  },
  {
    value: String(TECHNOLOGIES.length).padStart(2, '0'),
    label: 'Core Technologies',
    note: 'Languages, web, data & tools',
  },
  {
    value: String(PROFILE.spokenLanguages.length).padStart(2, '0'),
    label: 'Spoken Languages',
    note: 'Uzbek · Russian · English',
  },
];

function getInitialTheme(): 'dark' | 'light' {
  try {
    const saved = window.localStorage.getItem(STORAGE_THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'dark';
}

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme);
  const [roleIndex, setRoleIndex] = useState(0);
  const [lightboxMedia, setLightboxMedia] = useState<LightboxMedia | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(STORAGE_THEME_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.typingRoles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hello@khamroqulov.uz');
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div
      id="top"
      className="min-h-screen bg-[#F6F5F2] text-zinc-900 transition-colors duration-200 dark:bg-[#09090B] dark:text-zinc-100"
    >
      <Header />

      <main className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Split-Screen Editorial Hero */}
        <section className="pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-7 lg:py-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  <span>@{PROFILE.handle}</span>
                  <span aria-hidden="true">·</span>
                  <span>Namangan, Uzbekistan</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">Age {PROFILE.age}</span>
                </div>

                <h1 className="mt-5 text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.03] font-bold tracking-tight text-balance text-zinc-950 dark:text-zinc-50">
                  Doniyor Khamroqulov
                </h1>

                <p
                  key={roleIndex}
                  className="font-editorial animate-role-swap mt-4 text-xl italic text-blue-600 dark:text-blue-400 sm:text-2xl"
                >
                  {PROFILE.typingRoles[roleIndex]}
                </p>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-lg">
                  Building {PROFILE.focus.toLowerCase()} across web, mobile, and desktop. Currently creating{' '}
                  <a
                    href={MOTIONFORGE_PROJECT.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-zinc-950 underline decoration-zinc-400 underline-offset-4 transition-colors hover:decoration-blue-600 dark:text-zinc-50 dark:decoration-zinc-600 dark:hover:decoration-blue-400"
                  >
                    MotionForge
                  </a>
                  , a Windows x64 Minecraft animation studio, and scaling{' '}
                  <a
                    href={KIRAME_PROJECT.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-zinc-950 underline decoration-zinc-400 underline-offset-4 transition-colors hover:decoration-blue-600 dark:text-zinc-50 dark:decoration-zinc-600 dark:hover:decoration-blue-400"
                  >
                    Kirame.uz
                  </a>
                  .
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-md bg-blue-600 px-5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-blue-500 dark:text-zinc-950 dark:hover:bg-blue-400"
                >
                  Explore Projects
                  <ArrowDownRight className="h-4 w-4" />
                </a>

                <a
                  href="https://github.com/KBRDevUz"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center gap-1.5 whitespace-nowrap rounded-md border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-900 transition-colors duration-150 hover:border-zinc-400 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-[#111114] dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-900"
                >
                  GitHub
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                  className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-md border border-zinc-300 bg-transparent px-4 text-sm font-medium text-zinc-700 transition-colors duration-150 hover:bg-zinc-200/70 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
                >
                  {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                  {theme === 'dark' ? 'Light' : 'Dark'}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-zinc-200 dark:bg-zinc-900 lg:h-full lg:min-h-[440px] lg:aspect-auto">
                <ResilientImage
                  src={heroSculptureImg}
                  alt="Minimalist smoked glass planes and brushed titanium blocks with cobalt edge refraction"
                  fallbackTitle="Doniyor Khamroqulov"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Key Profile Strip */}
          <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-zinc-200 pt-8 dark:border-zinc-800/80 md:grid-cols-4">
            {HERO_METRICS.map((item) => (
              <div key={item.label}>
                <div className="font-display text-3xl font-bold tracking-tight tabular-nums text-zinc-950 dark:text-zinc-50 sm:text-4xl">
                  {item.value}
                </div>
                <div className="mt-1 text-sm font-medium text-zinc-800 dark:text-zinc-200">
                  {item.label}
                </div>
                <div className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                  {item.note}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Subtle Typographic Marquee Divider */}
      <div
        aria-hidden="true"
        className="marquee-wrapper overflow-hidden border-y border-zinc-200/90 bg-white/60 py-4 dark:border-zinc-800/80 dark:bg-[#0c0c0f]"
      >
        <div className="animate-marquee items-center">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="mx-6 inline-flex items-center gap-6 whitespace-nowrap text-xs font-medium tracking-wide text-zinc-500 dark:text-zinc-400 sm:text-sm"
            >
              <span>{item}</span>
              <span className="text-zinc-300 dark:text-zinc-700">/</span>
            </span>
          ))}
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Featured Projects Monograph */}
        <ProjectShowcase onOpenMedia={setLightboxMedia} />

        {/* About & Profile YAML */}
        <AboutSection />

        {/* Technology Stack Ledger */}
        <StackIndex />

        {/* Interactive Repository SVG Archive */}
        <AssetGallery
          theme={theme}
          onSelectAsset={(asset) => setLightboxMedia({ kind: 'asset', asset })}
        />

        {/* Contact & Closing Section */}
        <section
          id="contact"
          className="scroll-mt-20 border-t border-zinc-200 pt-20 pb-12 dark:border-zinc-800/80 sm:pt-28 sm:pb-16"
        >
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-editorial text-sm italic text-zinc-500 dark:text-zinc-400">
                Direct Channels
              </p>
              <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-balance text-zinc-950 dark:text-zinc-50 sm:text-5xl">
                Let’s build something useful.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                Reach out on Telegram, Instagram, or email for collaborations, product engineering, or feedback on MotionForge and Kirame.uz.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-md border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-[#111114] dark:text-zinc-100 dark:hover:bg-zinc-900"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    Copied Email
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy Email
                  </>
                )}
              </button>
              <a
                href="https://t.me/kbrdev"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-md bg-blue-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:text-zinc-950 dark:hover:bg-blue-400"
              >
                Message on Telegram
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-14 divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
            {CONTACTS.map((contact, idx) => (
              <a
                key={contact.label}
                href={contact.url}
                target={contact.url.startsWith('http') ? '_blank' : undefined}
                rel={contact.url.startsWith('http') ? 'noreferrer' : undefined}
                className="group flex flex-col justify-between gap-2 py-5 transition-colors duration-150 hover:bg-zinc-200/40 dark:hover:bg-zinc-900/50 sm:flex-row sm:items-center sm:px-3"
              >
                <div className="flex items-baseline gap-5">
                  <span className="font-mono text-xs tabular-nums text-zinc-400 dark:text-zinc-500">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-lg font-semibold tracking-tight text-zinc-950 transition-colors group-hover:text-blue-600 dark:text-zinc-100 dark:group-hover:text-blue-400">
                    {contact.label}
                  </span>
                </div>
                <div className="flex items-center gap-3 pl-9 sm:pl-0">
                  <span className="font-mono text-sm text-zinc-500 dark:text-zinc-400">
                    {contact.handle}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                </div>
              </a>
            ))}
          </div>

          <footer className="mt-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="text-xs text-zinc-500 dark:text-zinc-400">
              <span className="font-semibold text-zinc-900 dark:text-zinc-200">
                {PROFILE.name}
              </span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span>Namangan, Uzbekistan</span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span className="tabular-nums">© 2026</span>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              <a href="#top" className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100">
                Top
              </a>
              <a href="#projects" className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100">
                Projects
              </a>
              <a href="#about" className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100">
                About
              </a>
              <a href="#stack" className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100">
                Stack
              </a>
              <a href="#archive" className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100">
                Archive
              </a>
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-950 dark:hover:text-zinc-100"
              >
                {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                {theme === 'dark' ? 'Light mode' : 'Dark mode'}
              </button>
            </div>
          </footer>
        </section>
      </main>

      <AssetLightbox
        media={lightboxMedia}
        theme={theme}
        onClose={() => setLightboxMedia(null)}
      />
    </div>
  );
}
