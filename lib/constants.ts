import type { Metadata } from 'next';

export const PUBLIC_SITE_BASE_URL = 'https://foreverfest.wedding';

const OG_IMAGE = {
  url: '/wedding/share.jpg',
  width: 1200,
  height: 630,
  alt: 'Sean Blonien & Eva Melendez - Forever Fest 2026 Wedding',
} as const;

export const OPEN_GRAPH_DEFAULTS = {
  title: 'Forever Fest 2026 - Sean & Eva\'s Wedding',
  description: 'Sean and Eva got married on October 17, 2026, in Dallas, Texas. Relive Forever Fest through our story and photographs from the weekend.',
  url: PUBLIC_SITE_BASE_URL,
  siteName: 'Forever Fest 2026',
  images: [OG_IMAGE],
  locale: 'en_US',
  type: 'website',
};

type PageMetadata = {
  description: string;
  path: string;
  title: string;
};

export const createPageMetadata = ({ path, ...options }: PageMetadata): Metadata =>
  ({
    ...options,
    alternates: { canonical: path },
    twitter: { card: 'summary_large_image', ...options, images: [OG_IMAGE] },
    openGraph: {
      ...OPEN_GRAPH_DEFAULTS,
      url: path,
      ...options,
    },
  });
