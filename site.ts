export type SectionTier = 'SINGLE' | 'DOUBLE' | 'TRIPLE';

export interface NumberPosition {
  id: string;
  label: string;
  value: number | null;
}

export interface NumberSection {
  id: string;
  tier: SectionTier;
  heading: string;
  subtitle: string;
  min: number;
  max: number;
  positions: NumberPosition[];
}

export interface MainBox {
  id: string;
  name: string;
  subtitle: string;
  accentColor: string;
  cardStyle: 'glass' | 'obsidian' | 'framed';
  visible: boolean;
  sections: [NumberSection, NumberSection, NumberSection];
}

export type ContentSectionType =
  | 'hero'
  | 'rich_text'
  | 'gallery'
  | 'cards'
  | 'table'
  | 'cta_banner'
  | 'divider';

export interface ContentCardItem {
  id: string;
  title: string;
  description: string;
  meta: string;
  imageUrl: string;
  buttonLabel: string;
  buttonUrl: string;
}

export interface ContentButton {
  id: string;
  label: string;
  url: string;
  variant: 'primary' | 'secondary';
}

export interface ContentSectionStyle {
  background: string;
  textColor: string;
  accentColor: string;
  fontFamily: 'display' | 'body' | 'mono';
  padding: 'compact' | 'normal' | 'spacious';
  alignment: 'left' | 'center' | 'right';
  borderRadius: 'sharp' | 'subtle' | 'rounded';
  animation: 'none' | 'fade' | 'rise';
}

export interface ContentSection {
  id: string;
  pageId: string;
  type: ContentSectionType;
  visible: boolean;
  order: number;
  kicker: string;
  heading: string;
  subheading: string;
  body: string;
  imageUrl: string;
  imageAlt: string;
  mediaUrls: { id: string; url: string; caption: string; alt: string }[];
  cards: ContentCardItem[];
  tableHeaders: string[];
  tableRows: string[][];
  buttons: ContentButton[];
  style: ContentSectionStyle;
}

export interface ContentPage {
  id: string;
  slug: string;
  title: string;
  description: string;
  showInNav: boolean;
  order: number;
}

export type ThemePresetId =
  | 'obsidian_gold'
  | 'midnight_platinum'
  | 'emerald_champagne'
  | 'royal_ivory'
  | 'custom';

export interface ThemeConfig {
  presetId: ThemePresetId;
  backgroundColor: string;
  surfaceColor: string;
  textColor: string;
  mutedTextColor: string;
  accentColor: string;
  accentLightColor: string;
  accentDeepColor: string;
  displayFont: 'Cinzel' | 'Cormorant Garamond' | 'Playfair Display' | 'Plus Jakarta Sans';
  bodyFont: 'Plus Jakarta Sans' | 'DM Sans';
  borderRadius: 'sharp' | 'subtle' | 'rounded';
  boxGridColumns: 2 | 4;
  enableAnimations: boolean;
  glassmorphism: boolean;
}

export interface HeaderLink {
  id: string;
  label: string;
  target: string;
  isExternal: boolean;
}

export interface SiteSettings {
  title: string;
  tagline: string;
  description: string;
  logoUrl: string;
  faviconUrl: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImageUrl: string;
  heroCtaLabel: string;
  heroCtaTarget: string;
  registryHeading: string;
  registrySubheading: string;
  headerLinks: HeaderLink[];
  menuServicesHeading: string;
  menuServices: string[];
  adminMenuLabel: string;
  editionLabelPrefix: string;
  footerText: string;
  footerSubtext: string;
  footerPrivateLabel: string;
  whatsappNumber: string;
  whatsappLink: string;
  whatsappMessage: string;
  contactEmail: string;
  contactAddress: string;
  showWhatsappButton: boolean;
  theme: ThemeConfig;
}

export interface SiteDocument {
  schemaVersion: number;
  version: number;
  versionLabel: string;
  publishedAt: string;
  publishedBy: string;
  siteSettings: SiteSettings;
  mainBoxes: MainBox[];
  contentPages: ContentPage[];
  contentSections: ContentSection[];
}

export interface PublishedVersionRecord {
  id: string;
  version: number;
  note: string;
  publishedAt: string;
  publishedBy: string;
  snapshot: SiteDocument;
}

export interface UploadedMediaRecord {
  id: string;
  url: string;
  filename: string;
  alt: string;
  mimeType: string;
  sizeBytes: number;
  uploadedBy: string;
  createdAt: string;
}

export interface AdminSessionRecord {
  id: string;
  createdAt: string;
  lastActiveAt: string;
  userAgent: string;
  ipMasked: string;
  current: boolean;
}

export interface SecurityEventRecord {
  id: string;
  type:
    | 'setup_completed'
    | 'login_success'
    | 'login_failed'
    | 'rate_limited'
    | 'password_changed'
    | 'logout'
    | 'session_revoked'
    | 'published'
    | 'restored'
    | 'media_uploaded'
    | 'media_deleted';
  message: string;
  actor: string;
  ipMasked: string;
  timestamp: string;
}

export const INITIAL_ADMIN_EMAIL = 'mohinkhan59127@gmail.com';

export const THEME_PRESETS: Record<Exclude<ThemePresetId, 'custom'>, Omit<ThemeConfig, 'presetId' | 'boxGridColumns' | 'enableAnimations' | 'glassmorphism' | 'borderRadius'>> = {
  obsidian_gold: {
    backgroundColor: '#09090b',
    surfaceColor: '#121216',
    textColor: '#f5f2ea',
    mutedTextColor: '#a19d92',
    accentColor: '#d4af37',
    accentLightColor: '#f0d78c',
    accentDeepColor: '#a6821c',
    displayFont: 'Cinzel',
    bodyFont: 'Plus Jakarta Sans',
  },
  midnight_platinum: {
    backgroundColor: '#080b12',
    surfaceColor: '#101622',
    textColor: '#f1f5f9',
    mutedTextColor: '#94a3b8',
    accentColor: '#cbd5e1',
    accentLightColor: '#f8fafc',
    accentDeepColor: '#64748b',
    displayFont: 'Playfair Display',
    bodyFont: 'Plus Jakarta Sans',
  },
  emerald_champagne: {
    backgroundColor: '#06100e',
    surfaceColor: '#0d1d19',
    textColor: '#f2f5f3',
    mutedTextColor: '#9ab0a7',
    accentColor: '#cfb26b',
    accentLightColor: '#ebd7a2',
    accentDeepColor: '#9e803c',
    displayFont: 'Cormorant Garamond',
    bodyFont: 'DM Sans',
  },
  royal_ivory: {
    backgroundColor: '#f6f3ec',
    surfaceColor: '#fdfbf7',
    textColor: '#171512',
    mutedTextColor: '#5c574d',
    accentColor: '#9c7822',
    accentLightColor: '#be9739',
    accentDeepColor: '#735613',
    displayFont: 'Cormorant Garamond',
    bodyFont: 'Plus Jakarta Sans',
  },
};

export function getExpectedPositionCount(tier: SectionTier): number {
  return tier === 'SINGLE' ? 4 : 6;
}

export function createDefaultBox(
  id: string,
  name: string,
  subtitle: string,
  seedValues: {
    single: [number, number, number, number];
    double: [number, number, number, number, number, number];
    triple: [number, number, number, number, number, number];
  },
  accentColor = '#d4af37'
): MainBox {
  return {
    id,
    name,
    subtitle,
    accentColor,
    cardStyle: 'glass',
    visible: true,
    sections: [
      {
        id: `${id}-single`,
        tier: 'SINGLE',
        heading: 'SINGLE',
        subtitle: 'Range 1–9 · 4 Positions',
        min: 1,
        max: 9,
        positions: seedValues.single.map((val, idx) => ({
          id: `${id}-single-${idx + 1}`,
          label: `P${idx + 1}`,
          value: val,
        })),
      },
      {
        id: `${id}-double`,
        tier: 'DOUBLE',
        heading: 'DOUBLE',
        subtitle: 'Range 1–99 · 6 Positions',
        min: 1,
        max: 99,
        positions: seedValues.double.map((val, idx) => ({
          id: `${id}-double-${idx + 1}`,
          label: `P${idx + 1}`,
          value: val,
        })),
      },
      {
        id: `${id}-triple`,
        tier: 'TRIPLE',
        heading: 'TRIPLE',
        subtitle: 'Range 1–999 · 6 Positions',
        min: 1,
        max: 999,
        positions: seedValues.triple.map((val, idx) => ({
          id: `${id}-triple-${idx + 1}`,
          label: `P${idx + 1}`,
          value: val,
        })),
      },
    ],
  };
}

/**
 * Preserves the admin's chosen position count (1–12 per section) and ensures
 * every section always has valid position objects.
 */
export function normalizeMainBoxes(boxes: MainBox[]): MainBox[] {
  return boxes.map((box) => {
    const nextSections = box.sections.map((section) => {
      const current = Array.isArray(section.positions) ? section.positions.slice(0, 12) : [];
      if (current.length === 0) {
        current.push({
          id: `${box.id}-${section.tier.toLowerCase()}-1`,
          label: 'P1',
          value: null,
        });
      }
      return {
        ...section,
        positions: current,
      };
    }) as MainBox['sections'];
    return {
      ...box,
      sections: nextSections,
    };
  });
}

export function createDefaultSiteDocument(): SiteDocument {
  const nowIso = new Date().toISOString();
  return {
    schemaVersion: 2,
    version: 1,
    versionLabel: 'Initial Launch Edition',
    publishedAt: nowIso,
    publishedBy: 'system-seed',
    siteSettings: {
      title: 'BIG BOSS',
      tagline: 'International Luxury Registry',
      description: 'An ultra-premium global showcase publishing curated boards, editorial collections, and private client updates in real time.',
      logoUrl: '/src/assets/images/emblem_bigboss_1798266625448.jpg',
      faviconUrl: '/src/assets/images/emblem_bigboss_1798266625448.jpg',
      heroTitle: 'Refined Precision. Published Globally.',
      heroSubtitle: 'Four flagship boards curated and updated live from our private desk.',
      heroImageUrl: '/src/assets/images/showcase_architecture_1798266625141.jpg',
      heroCtaLabel: 'Explore Boards',
      heroCtaTarget: '#boards',
      registryHeading: 'The Four Houses',
      registrySubheading: 'MOHIN · INDIA · AMERICA · ENGLAND',
      headerLinks: [
        { id: 'nav-boards', label: 'Boards', target: '#boards', isExternal: false },
        { id: 'nav-showcase', label: 'Showcase', target: '#showcase', isExternal: false },
        { id: 'nav-schedule', label: 'Schedule', target: '#schedule', isExternal: false },
        { id: 'nav-contact', label: 'Contact', target: '#contact', isExternal: false },
      ],
      menuServicesHeading: 'Our Services',
      menuServices: [
        'Live global updates across all four flagship houses',
        'Verified SINGLE, DOUBLE & TRIPLE daily boards',
        'Direct WhatsApp concierge support & guidance',
        'Instant editorial releases & official notices',
        'Private mobile-managed global publishing',
      ],
      adminMenuLabel: 'Admin Panel',
      editionLabelPrefix: 'Edition',
      footerText: '© 2026 BIG BOSS. All rights reserved.',
      footerSubtext: 'Published globally from the private editorial console.',
      footerPrivateLabel: 'Private Access',
      whatsappNumber: '+91 9729259127',
      whatsappLink: 'https://wa.me/919729259127',
      whatsappMessage: 'Hello BIG BOSS, I would like to connect.',
      contactEmail: 'mohinkhan59127@gmail.com',
      contactAddress: 'Global Private Desk · New Delhi · London · New York',
      showWhatsappButton: true,
      theme: {
        presetId: 'obsidian_gold',
        ...THEME_PRESETS.obsidian_gold,
        borderRadius: 'subtle',
        boxGridColumns: 2,
        enableAnimations: true,
        glassmorphism: true,
      },
    },
    mainBoxes: [
      createDefaultBox('mohin', 'MOHIN', 'Flagship House', {
        single: [3, 7, 1, 9],
        double: [14, 42, 68, 85, 29, 76],
        triple: [128, 349, 572, 816, 245, 693],
      }),
      createDefaultBox('india', 'INDIA', 'Regional House', {
        single: [5, 2, 8, 4],
        double: [27, 51, 73, 96, 75, 84],
        triple: [204, 468, 639, 912, 357, 781],
      }),
      createDefaultBox('america', 'AMERICA', 'Atlantic House', {
        single: [6, 9, 3, 2],
        double: [19, 38, 64, 81, 47, 92],
        triple: [157, 423, 780, 945, 286, 619],
      }),
      createDefaultBox('england', 'ENGLAND', 'Heritage House', {
        single: [8, 4, 6, 1],
        double: [22, 47, 59, 93, 34, 88],
        triple: [312, 540, 691, 884, 175, 429],
      }),
    ],
    contentPages: [
      {
        id: 'home',
        slug: '/',
        title: 'Home',
        description: 'Main showcase with the four flagship boards and editorial collections.',
        showInNav: false,
        order: 0,
      },
    ],
    contentSections: [
      {
        id: 'sec-editorial-intro',
        pageId: 'home',
        type: 'cards',
        visible: true,
        order: 1,
        kicker: 'House Overview',
        heading: 'Crafted for Clarity & Discretion',
        subheading: 'Every publication across all four houses is curated, verified, and synchronized worldwide the moment it is released.',
        body: '',
        imageUrl: '',
        imageAlt: '',
        mediaUrls: [],
        cards: [
          {
            id: 'card-lounge',
            title: 'Private Lounge & Briefing',
            description: 'Curated briefings published directly from our executive desk with instant global distribution across every screen.',
            meta: 'Global Desk · Direct Access',
            imageUrl: '/src/assets/images/showcase_lounge_1798266623027.jpg',
            buttonLabel: 'Message Concierge',
            buttonUrl: 'https://wa.me/919729259127',
          },
          {
            id: 'card-craft',
            title: 'Precision Number Editions',
            description: 'Structured in strict order — Single (4 positions, 1–9), Double (6 positions, 1–99), and Triple (6 positions, 1–999) per house.',
            meta: '64 Independent Positions',
            imageUrl: '/src/assets/images/showcase_chronograph_1798266624748.jpg',
            buttonLabel: 'View Boards',
            buttonUrl: '#boards',
          },
        ],
        tableHeaders: [],
        tableRows: [],
        buttons: [],
        style: {
          background: 'transparent',
          textColor: '',
          accentColor: '',
          fontFamily: 'display',
          padding: 'normal',
          alignment: 'left',
          borderRadius: 'subtle',
          animation: 'rise',
        },
      },
      {
        id: 'sec-gallery',
        pageId: 'home',
        type: 'gallery',
        visible: true,
        order: 2,
        kicker: 'Architectural Aesthetic',
        heading: 'Atmosphere & Materiality',
        subheading: 'Obsidian stone, smoked glass, and brushed champagne gold.',
        body: '',
        imageUrl: '',
        imageAlt: '',
        mediaUrls: [
          {
            id: 'gal-1',
            url: '/src/assets/images/hero_obsidian_gold_1798266623795.jpg',
            caption: 'Obsidian & Brushed Brass',
            alt: 'Dark obsidian marble meeting brushed champagne gold trim',
          },
          {
            id: 'gal-2',
            url: '/src/assets/images/showcase_lounge_1798266623027.jpg',
            caption: 'Executive Suite',
            alt: 'Dark travertine private lounge with brass lighting',
          },
          {
            id: 'gal-3',
            url: '/src/assets/images/showcase_chronograph_1798266624748.jpg',
            caption: 'Milled Gold Series',
            alt: 'Brushed gold rings on black slate stone',
          },
        ],
        cards: [],
        tableHeaders: [],
        tableRows: [],
        buttons: [],
        style: {
          background: 'transparent',
          textColor: '',
          accentColor: '',
          fontFamily: 'display',
          padding: 'normal',
          alignment: 'left',
          borderRadius: 'subtle',
          animation: 'fade',
        },
      },
      {
        id: 'sec-schedule',
        pageId: 'home',
        type: 'table',
        visible: true,
        order: 3,
        kicker: 'Edition Reference',
        heading: 'House Tier Specification',
        subheading: 'Mandatory structural order maintained across every published board.',
        body: '',
        imageUrl: '',
        imageAlt: '',
        mediaUrls: [],
        cards: [],
        tableHeaders: ['Order', 'Section Heading', 'Accepted Range', 'Positions'],
        tableRows: [
          ['First', 'SINGLE', '1 – 9', '4 Independent'],
          ['Second', 'DOUBLE', '1 – 99', '6 Independent'],
          ['Third', 'TRIPLE', '1 – 999', '6 Independent'],
        ],
        buttons: [],
        style: {
          background: 'transparent',
          textColor: '',
          accentColor: '',
          fontFamily: 'display',
          padding: 'compact',
          alignment: 'left',
          borderRadius: 'subtle',
          animation: 'fade',
        },
      },
      {
        id: 'sec-contact-cta',
        pageId: 'home',
        type: 'cta_banner',
        visible: true,
        order: 4,
        kicker: 'Direct Line',
        heading: 'Connect With Our Private Desk',
        subheading: 'Reach out directly via WhatsApp for verified inquiries and official communications.',
        body: '',
        imageUrl: '',
        imageAlt: '',
        mediaUrls: [],
        cards: [],
        tableHeaders: [],
        tableRows: [],
        buttons: [
          {
            id: 'cta-wa',
            label: 'Open WhatsApp',
            url: 'https://wa.me/919729259127',
            variant: 'primary',
          },
        ],
        style: {
          background: 'elevated',
          textColor: '',
          accentColor: '',
          fontFamily: 'display',
          padding: 'normal',
          alignment: 'center',
          borderRadius: 'subtle',
          animation: 'rise',
        },
      },
    ],
  };
}
