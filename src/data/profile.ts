export type TechCategory = 'languages' | 'web' | 'databases' | 'tools';

export interface TechItem {
  name: string;
  category: TechCategory;
  note: string;
  url: string;
}

export interface ContactLink {
  label: string;
  handle: string;
  url: string;
}

export interface AssetItem {
  id: string;
  title: string;
  description: string;
  group: 'liquid-glass' | 'profile-m3' | 'md3-legacy' | 'md3-chips';
  src: string;
  lightSrc?: string;
  darkSrc?: string;
  aspect: 'wide' | 'card' | 'chip';
}

export type LightboxMedia =
  | { kind: 'asset'; asset: AssetItem }
  | { kind: 'image'; title: string; description: string; src: string; meta: string };

export const PROFILE = {
  name: 'Doniyor Khamroqulov',
  handle: 'KBRDevUz',
  age: 16,
  location: 'Namangan region, Namangan district, Uzbekistan',
  rolesLine: 'Full Stack | Mobile | Web | Desktop Developer',
  focus: 'Useful, modern, and creative digital products',
  currentlyBuilding: 'MotionForge — a Minecraft animation tool',
  motto: 'Build boldly. Learn constantly. Improve every day.',
  typingRoles: [
    'Full Stack Developer',
    'Mobile Developer',
    'Web Developer',
    'Desktop Developer',
    'Vibe Coder',
    'Minecraft Animation Creator',
  ],
  bioPoints: [
    'Full Stack Developer creating practical and modern applications',
    'Mobile, web, and desktop developer building products across platforms',
    'Vibe Coder passionate about turning ideas into polished products',
    'Experienced with shop management systems and web development',
    'Creating an advanced animation tool for Minecraft creators',
    'Always learning, building, and shipping something new',
  ],
  spokenLanguages: [
    { name: 'Uzbek', level: 'Native' },
    { name: 'Russian', level: 'Conversational' },
    { name: 'English', level: 'Conversational' },
  ],
};

export const CONTACTS: ContactLink[] = [
  { label: 'Telegram', handle: '@kbrdev', url: 'https://t.me/kbrdev' },
  { label: 'Instagram', handle: '@kbrdev', url: 'https://instagram.com/kbrdev' },
  { label: 'Website', handle: 'khamroqulov.uz', url: 'https://khamroqulov.uz' },
  { label: 'Email', handle: 'hello@khamroqulov.uz', url: 'mailto:hello@khamroqulov.uz' },
  { label: 'GitHub', handle: 'KBRDevUz', url: 'https://github.com/KBRDevUz' },
];

export const TECH_CATEGORIES: { id: 'all' | TechCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'languages', label: 'Languages' },
  { id: 'web', label: 'Web & App' },
  { id: 'databases', label: 'Databases & Data' },
  { id: 'tools', label: 'Tools' },
];

export const TECHNOLOGIES: TechItem[] = [
  { name: 'PHP', category: 'languages', note: 'Server-side web', url: 'https://www.php.net/' },
  { name: 'JavaScript', category: 'languages', note: 'Interactive web', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
  { name: 'TypeScript', category: 'languages', note: 'Typed JavaScript', url: 'https://www.typescriptlang.org/' },
  { name: 'Rust', category: 'languages', note: 'Systems programming', url: 'https://www.rust-lang.org/' },
  { name: 'Java', category: 'languages', note: 'Application runtime', url: 'https://www.java.com/' },
  { name: 'Kotlin', category: 'languages', note: 'Android & JVM', url: 'https://kotlinlang.org/' },
  { name: 'C++', category: 'languages', note: 'Native & desktop', url: 'https://isocpp.org/' },
  { name: 'Python', category: 'languages', note: 'Scripting & tooling', url: 'https://www.python.org/' },
  { name: 'Dart', category: 'languages', note: 'Cross-platform apps', url: 'https://dart.dev/' },
  { name: 'HTML', category: 'web', note: 'Document structure', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML' },
  { name: 'CSS', category: 'web', note: 'Layout & styling', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS' },
  { name: 'Node.js', category: 'web', note: 'JavaScript runtime', url: 'https://nodejs.org/' },
  { name: 'Flutter', category: 'web', note: 'UI toolkit', url: 'https://flutter.dev/' },
  { name: 'MySQL', category: 'databases', note: 'Relational database', url: 'https://www.mysql.com/' },
  { name: 'SQLite', category: 'databases', note: 'Embedded database', url: 'https://sqlite.org/' },
  { name: 'XML', category: 'databases', note: 'Markup format', url: 'https://www.w3.org/XML/' },
  { name: 'JSON', category: 'databases', note: 'Data interchange', url: 'https://www.json.org/' },
  { name: 'Git', category: 'tools', note: 'Version control', url: 'https://git-scm.com/' },
  { name: 'GitHub', category: 'tools', note: 'Code hosting', url: 'https://github.com/KBRDevUz' },
];

export const KIRAME_PROJECT = {
  title: 'Kirame.uz',
  category: 'Shop Management System',
  url: 'https://kirame.uz',
  summary:
    'A complete shop management system for products, orders, customers, and daily business operations.',
  countries: [
    'Uzbekistan',
    'Kazakhstan',
    'Kyrgyzstan',
    'Tajikistan',
    'Turkmenistan',
    'Azerbaijan',
    'Russia',
    'Belarus',
    'Armenia',
    'Moldova',
  ],
  stack: ['PHP', 'JavaScript', 'HTML', 'CSS'],
};

export const MOTIONFORGE_PROJECT = {
  title: 'MotionForge',
  category: 'Windows x64 Minecraft Animation',
  url: 'https://github.com/KBRDevUz/MotionForge',
  summary:
    'A Windows x64 Minecraft animation application inspired by Mine-imator, Prisma3D, and Blockbench workflows.',
  interfaceLanguages: [
    { name: 'English', status: 'Available' },
    { name: 'Uzbek', status: 'Coming Soon' },
    { name: 'Russian', status: 'Coming Soon' },
  ],
  composition: [
    { name: 'Game Maker Language', percent: 65.5, color: '#7c6cf0' },
    { name: 'C++', percent: 28.6, color: '#38bdf8' },
    { name: 'GLSL', percent: 3.1, color: '#34d399' },
    { name: 'PowerShell', percent: 1.3, color: '#60a5fa' },
    { name: 'Python', percent: 0.4, color: '#fbbf24' },
    { name: 'CMake', percent: 0.4, color: '#94a3b8' },
    { name: 'Other', percent: 0.7, color: '#64748b' },
  ],
  topics: ['Windows', 'Minecraft', 'Animation'],
};

export const PROFILE_M3_ASSETS: AssetItem[] = [
  {
    id: 'm3-hero',
    title: 'Hero Card',
    description: 'Primary portfolio hero card with rotating monogram emblem.',
    group: 'profile-m3',
    src: '/assets/profile/hero-dark.svg',
    darkSrc: '/assets/profile/hero-dark.svg',
    lightSrc: '/assets/profile/hero-light.svg',
    aspect: 'wide',
  },
  {
    id: 'm3-hero-small',
    title: 'Hero Card (Compact)',
    description: 'Mobile-friendly hero header variant.',
    group: 'profile-m3',
    src: '/assets/profile/hero-small-dark.svg',
    darkSrc: '/assets/profile/hero-small-dark.svg',
    lightSrc: '/assets/profile/hero-small-light.svg',
    aspect: 'card',
  },
  {
    id: 'm3-about',
    title: 'About Card',
    description: 'Introduction card highlighting base location and languages.',
    group: 'profile-m3',
    src: '/assets/profile/about-dark.svg',
    darkSrc: '/assets/profile/about-dark.svg',
    lightSrc: '/assets/profile/about-light.svg',
    aspect: 'card',
  },
  {
    id: 'm3-stack',
    title: 'Stack Card',
    description: 'Overview card for core languages and tools.',
    group: 'profile-m3',
    src: '/assets/profile/stack-dark.svg',
    darkSrc: '/assets/profile/stack-dark.svg',
    lightSrc: '/assets/profile/stack-light.svg',
    aspect: 'card',
  },
  {
    id: 'm3-kirame',
    title: 'Kirame Project Card',
    description: 'Featured commerce ecosystem summary card.',
    group: 'profile-m3',
    src: '/assets/profile/kirame-dark.svg',
    darkSrc: '/assets/profile/kirame-dark.svg',
    lightSrc: '/assets/profile/kirame-light.svg',
    aspect: 'card',
  },
  {
    id: 'm3-motionforge',
    title: 'MotionForge Project Card',
    description: 'Featured Minecraft animation app card.',
    group: 'profile-m3',
    src: '/assets/profile/motionforge-dark.svg',
    darkSrc: '/assets/profile/motionforge-dark.svg',
    lightSrc: '/assets/profile/motionforge-light.svg',
    aspect: 'card',
  },
  {
    id: 'm3-projects',
    title: 'Projects Heading',
    description: 'Section heading banner for featured projects.',
    group: 'profile-m3',
    src: '/assets/profile/projects-dark.svg',
    darkSrc: '/assets/profile/projects-dark.svg',
    lightSrc: '/assets/profile/projects-light.svg',
    aspect: 'wide',
  },
  {
    id: 'm3-projects-small',
    title: 'Projects Heading (Compact)',
    description: 'Compact projects section heading banner.',
    group: 'profile-m3',
    src: '/assets/profile/projects-small-dark.svg',
    darkSrc: '/assets/profile/projects-small-dark.svg',
    lightSrc: '/assets/profile/projects-small-light.svg',
    aspect: 'card',
  },
  {
    id: 'm3-activity',
    title: 'Activity Heading',
    description: 'Section heading banner for GitHub activity.',
    group: 'profile-m3',
    src: '/assets/profile/activity-dark.svg',
    darkSrc: '/assets/profile/activity-dark.svg',
    lightSrc: '/assets/profile/activity-light.svg',
    aspect: 'wide',
  },
  {
    id: 'm3-activity-small',
    title: 'Activity Heading (Compact)',
    description: 'Compact activity section heading banner.',
    group: 'profile-m3',
    src: '/assets/profile/activity-small-dark.svg',
    darkSrc: '/assets/profile/activity-small-dark.svg',
    lightSrc: '/assets/profile/activity-small-light.svg',
    aspect: 'card',
  },
  {
    id: 'm3-more',
    title: 'More Heading',
    description: 'Section divider banner for additional links.',
    group: 'profile-m3',
    src: '/assets/profile/more-dark.svg',
    darkSrc: '/assets/profile/more-dark.svg',
    lightSrc: '/assets/profile/more-light.svg',
    aspect: 'wide',
  },
  {
    id: 'm3-more-small',
    title: 'More Heading (Compact)',
    description: 'Compact divider banner for additional links.',
    group: 'profile-m3',
    src: '/assets/profile/more-small-dark.svg',
    darkSrc: '/assets/profile/more-small-dark.svg',
    lightSrc: '/assets/profile/more-small-light.svg',
    aspect: 'card',
  },
  {
    id: 'm3-contact-heading',
    title: 'Contact Heading',
    description: 'Section heading card for direct channels.',
    group: 'profile-m3',
    src: '/assets/profile/contact-heading-dark.svg',
    darkSrc: '/assets/profile/contact-heading-dark.svg',
    lightSrc: '/assets/profile/contact-heading-light.svg',
    aspect: 'wide',
  },
  {
    id: 'm3-contact-telegram',
    title: 'Telegram Contact Card',
    description: 'Direct Telegram profile card.',
    group: 'profile-m3',
    src: '/assets/profile/contact-telegram-dark.svg',
    darkSrc: '/assets/profile/contact-telegram-dark.svg',
    lightSrc: '/assets/profile/contact-telegram-light.svg',
    aspect: 'card',
  },
  {
    id: 'm3-contact-instagram',
    title: 'Instagram Contact Card',
    description: 'Direct Instagram profile card.',
    group: 'profile-m3',
    src: '/assets/profile/contact-instagram-dark.svg',
    darkSrc: '/assets/profile/contact-instagram-dark.svg',
    lightSrc: '/assets/profile/contact-instagram-light.svg',
    aspect: 'card',
  },
  {
    id: 'm3-contact-email',
    title: 'Email Contact Card',
    description: 'Direct email contact card.',
    group: 'profile-m3',
    src: '/assets/profile/contact-email-dark.svg',
    darkSrc: '/assets/profile/contact-email-dark.svg',
    lightSrc: '/assets/profile/contact-email-light.svg',
    aspect: 'card',
  },
];

export const LIQUID_AND_M3_BANNERS: AssetItem[] = [
  {
    id: 'lg-header',
    title: 'Liquid Glass Header',
    description: 'Animated README header used on the main GitHub profile.',
    group: 'liquid-glass',
    src: '/assets/liquid-glass-header.svg',
    aspect: 'wide',
  },
  {
    id: 'lg-footer',
    title: 'Liquid Glass Footer',
    description: 'Animated README footer with scrolling wave motif.',
    group: 'liquid-glass',
    src: '/assets/liquid-glass-footer.svg',
    aspect: 'wide',
  },
  {
    id: 'm3-banner-blue',
    title: 'Material 3 Banner — Blue',
    description: 'Blue-tinted alternate hero banner.',
    group: 'liquid-glass',
    src: '/assets/profile-m3-blue.svg',
    aspect: 'wide',
  },
  {
    id: 'm3-banner-green',
    title: 'Material 3 Banner — Green',
    description: 'Green-tinted alternate hero banner.',
    group: 'liquid-glass',
    src: '/assets/profile-m3-green.svg',
    aspect: 'wide',
  },
  {
    id: 'm3-banner-violet',
    title: 'Material 3 Banner — Violet',
    description: 'Violet-tinted alternate hero banner.',
    group: 'liquid-glass',
    src: '/assets/profile-m3-violet.svg',
    aspect: 'wide',
  },
];

export const MD3_LEGACY_ASSETS: AssetItem[] = [
  { id: 'md3-hero', title: 'MD3 Hero Banner', description: 'Classic violet MD3 hero card.', group: 'md3-legacy', src: '/assets/md3-hero.svg', aspect: 'wide' },
  { id: 'md3-footer', title: 'MD3 Footer Banner', description: 'Classic violet MD3 footer banner.', group: 'md3-legacy', src: '/assets/md3-footer.svg', aspect: 'wide' },
  { id: 'md3-roles', title: 'Roles Section Graphic', description: 'Developer roles summary card.', group: 'md3-legacy', src: '/assets/md3-roles.svg', aspect: 'card' },
  { id: 'md3-languages', title: 'Languages Graphic', description: 'Spoken languages section header.', group: 'md3-legacy', src: '/assets/md3-languages.svg', aspect: 'card' },
  { id: 'md3-tech', title: 'Technologies Graphic', description: 'Technologies section header.', group: 'md3-legacy', src: '/assets/md3-tech.svg', aspect: 'card' },
  { id: 'md3-projects', title: 'Projects Graphic', description: 'Featured projects graphic.', group: 'md3-legacy', src: '/assets/md3-projects.svg', aspect: 'card' },
  { id: 'md3-countries', title: 'Countries Graphic', description: 'Kirame regional availability graphic.', group: 'md3-legacy', src: '/assets/md3-countries.svg', aspect: 'card' },
  { id: 'md3-motion', title: 'MotionForge Graphic', description: 'MotionForge feature card.', group: 'md3-legacy', src: '/assets/md3-motion.svg', aspect: 'card' },
  { id: 'md3-telegram', title: 'Telegram Button', description: 'MD3 Telegram action graphic.', group: 'md3-legacy', src: '/assets/md3-telegram.svg', aspect: 'card' },
  { id: 'md3-instagram', title: 'Instagram Button', description: 'MD3 Instagram action graphic.', group: 'md3-legacy', src: '/assets/md3-instagram.svg', aspect: 'card' },
  { id: 'md3-website', title: 'Website Button', description: 'MD3 Website action graphic.', group: 'md3-legacy', src: '/assets/md3-website.svg', aspect: 'card' },
  { id: 'md3-email', title: 'Email Button', description: 'MD3 Email action graphic.', group: 'md3-legacy', src: '/assets/md3-email.svg', aspect: 'card' },
  { id: 'md3-github', title: 'GitHub Button', description: 'MD3 GitHub action graphic.', group: 'md3-legacy', src: '/assets/md3-github.svg', aspect: 'card' },
];

export const MD3_CHIP_ASSETS: AssetItem[] = [
  'Mobile · Developer',
  'Web · Developer',
  'Desktop · Developer',
  'Full Stack · Developer',
  'Uzbek · Native',
  'Russian · Conversational',
  'English · Conversational',
  'XML · Markup',
  'JSON · Data',
  'Uzbekistan',
  'Kazakhstan',
  'Kyrgyzstan',
  'Tajikistan',
  'Turkmenistan',
  'Azerbaijan',
  'Russia',
  'Belarus',
  'Armenia',
  'Moldova',
].map((label, index) => ({
  id: `md3-chip-${index}`,
  title: label,
  description: `Repository badge graphic md3-chip-${index}.svg`,
  group: 'md3-chips',
  src: `/assets/md3-chip-${index}.svg`,
  aspect: 'chip',
}));
