import { SITE } from './site.config';

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  /** Include in sitemap.xml and allow indexing. */
  indexable: boolean;
  changefreq?: 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority?: number;
  lastmod?: string;
}

/**
 * Metadata for every static route. Each page component reads its entry, and
 * the sitemap is generated from the same list, so titles, descriptions and
 * sitemap entries can never drift apart.
 */
export const PAGES = {
  home: {
    path: '/',
    title: SITE.defaultTitle,
    description: SITE.defaultDescription,
    indexable: true,
    changefreq: 'weekly',
    priority: 1,
  },
  about: {
    path: '/about',
    title: 'Industrial Water Treatment Company in Chennai',
    description: 'About Saki Technologies, an industrial water treatment company in Chennai with 25 years of experience in RO plants, softeners and filters.',
    indexable: true,
    changefreq: 'yearly',
    priority: 0.6,
  },
  services: {
    path: '/services',
    title: 'Water Softener Installation & Service',
    description: 'On-site water testing, installation, recharging and maintenance for water softeners, sand, iron and carbon filters and RO purifiers across Chennai.',
    indexable: true,
    changefreq: 'monthly',
    priority: 0.8,
  },
  howItWorks: {
    path: '/how-it-works',
    title: 'How a Water Softener Works',
    description: 'What makes water hard, the problems it causes at home, and how an ion-exchange water softener removes calcium and magnesium step by step.',
    indexable: true,
    changefreq: 'yearly',
    priority: 0.6,
  },
  products: {
    path: '/products',
    title: 'Water Softeners, Filters & RO Purifiers',
    description: 'Compare Saki Technologies water softeners, sand, iron and carbon filters, softener resin and RO + UV purifiers, with model prices.',
    indexable: true,
    changefreq: 'monthly',
    priority: 0.9,
  },
  ro: {
    path: '/products/ro-water-purifiers',
    title: 'RO + UV Water Purifiers in Chennai',
    description: 'RO + UV water purifiers with alkaline and copper stages from ₹9,990, including Kent and Aqua models. Supplied and installed in Chennai.',
    indexable: true,
    changefreq: 'monthly',
    priority: 0.8,
  },
  industrialRo: {
    path: '/industrial-ro-plants',
    title: 'Industrial RO Plant Manufacturer & Supplier',
    description: 'Looking for industrial RO plants? Explore customized reverse osmosis systems for factories, food processing, pharmaceutical and commercial applications.',
    indexable: true,
    changefreq: 'monthly',
    priority: 0.9,
  },
  waterTreatment: {
    path: '/industrial-water-treatment-plants',
    title: 'Industrial Water Treatment Plant in Chennai',
    description: 'Industrial water treatment plants with sand and carbon filtration, softening and reverse osmosis, designed from your raw water analysis.',
    indexable: true,
    changefreq: 'monthly',
    priority: 0.9,
  },
  roServices: {
    path: '/ro-plant-services',
    title: 'Industrial RO Plant Maintenance & AMC',
    description: 'RO plant installation, annual maintenance contracts, membrane replacement, repair and troubleshooting for industrial and commercial plants in Chennai.',
    indexable: true,
    changefreq: 'monthly',
    priority: 0.8,
  },
  calculator: {
    path: '/calculator',
    title: 'Water Softener Calculator',
    description: 'Free water softener calculator: work out salt and regeneration chemistry, the resin size you need and multiport valve settings from your water hardness.',
    indexable: true,
    changefreq: 'yearly',
    priority: 0.7,
  },
  testimonials: {
    path: '/testimonials',
    title: 'Customer Reviews & Testimonials',
    description: 'What Chennai homeowners say about their Saki Technologies water softeners and filters: softer water, no more scale and longer-lasting appliances.',
    indexable: true,
    changefreq: 'monthly',
    priority: 0.5,
  },
  faq: {
    path: '/faq',
    title: 'Water Softener FAQ',
    description: 'Answers to common questions about water softeners: how ion exchange works, installation, maintenance, drinking softened water and lifespan.',
    indexable: true,
    changefreq: 'monthly',
    priority: 0.6,
  },
  careers: {
    path: '/careers',
    title: 'Careers – Join Our Team in Chennai',
    description: 'Saki Technologies in Chennai is not hiring right now. Send us your details and we will keep your CV on file for future technician and sales openings.',
    indexable: true,
    changefreq: 'monthly',
    priority: 0.4,
  },
  gallery: {
    path: '/gallery',
    title: 'Installation Gallery',
    description: 'Photos of water softener, sand, iron and carbon filter installations completed by Saki Technologies at homes and apartments across Chennai.',
    indexable: true,
    changefreq: 'monthly',
    priority: 0.5,
  },
  blog: {
    path: '/blog',
    title: 'Water Treatment Blog – Tips & Guides',
    description: 'Guides on hard water, water softener maintenance, iron removal and choosing the right water treatment system for your Chennai home or apartment.',
    indexable: true,
    changefreq: 'weekly',
    priority: 0.7,
  },
  contact: {
    path: '/contact',
    title: 'Industrial RO Plant Supplier in Chennai – Contact',
    description: 'Contact an industrial RO plant supplier in Chennai for commercial RO plant quotations and installation. Call +91 90944 77662 or send an enquiry.',
    indexable: true,
    changefreq: 'yearly',
    priority: 0.8,
  },
  notFound: {
    path: '/404',
    title: 'Page not found',
    description: 'The page you are looking for does not exist or has moved.',
    indexable: false,
  },
} satisfies Record<string, PageMeta>;

export type PageKey = keyof typeof PAGES;

/** Static paths that are safe to prerender at build time. */
export const PRERENDER_STATIC_PATHS = Object.values(PAGES as Record<string, PageMeta>)
  .filter((p) => p.indexable)
  .map((p) => p.path.replace(/^\//, ''));
