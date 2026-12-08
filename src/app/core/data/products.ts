import { SiteImage } from './images';
import { PRODUCT_SEO } from './product-seo';
import { ContentSection } from './sections';

export type ProductCategory = 'softeners' | 'filters' | 'purifiers' | 'industrial';

export const PRODUCT_CATEGORIES: { id: ProductCategory; label: string }[] = [
  { id: 'softeners', label: 'Water softeners' },
  { id: 'filters', label: 'Filters' },
  { id: 'purifiers', label: 'RO purifiers' },
  { id: 'industrial', label: 'Industrial RO Plant' },
];

export interface ProductModel {
  model: string;
  operation: 'Automatic' | 'Manual';
  mrp: number;
}

export interface Product {
  slug: string;
  name: string;
  category: ProductCategory;
  seoTitle: string;
  seoDescription: string;
  aboutTitle?: string;
  sections?: ContentSection[];
  h1: string;
  summary: string;
  intro: string[];
  benefits: string[];
  features: string[];
  /** Short checklist shown on product cards (mirrors the previous site). */
  highlightsTitle: string;
  highlights: string[];
  removes?: string[];
  models?: ProductModel[];
  /** Plant sizes offered without a list price (quoted after a site visit). */
  capacities?: { capacity: string; suitedFor: string }[];
  image: SiteImage;
  related: string[];
  faqs: { q: string; a: string }[];
}

const BASE_PRODUCTS: Product[] = [
  {
    slug: 'water-softeners',
    name: 'Water Softener',
    category: 'softeners',
    seoTitle: 'Water Softener for Home in Chennai',
    seoDescription:
      'Automatic and manual water softeners from ₹41,900. Remove calcium and magnesium hardness, stop scale on taps and geysers. Installed across Chennai.',
    h1: 'Water softeners for homes and apartments',
    summary: 'Removes calcium and magnesium hardness to stop scale on pipes, taps, geysers and appliances.',
    intro: [
      'Hard water carries dissolved calcium and magnesium. When it is heated or left to dry, those minerals leave white scale on taps, tiles, shower heads and the heating element of your geyser. A Saki Technologies water softener removes the hardness before it reaches your plumbing.',
      'Our softeners use food-grade ion-exchange resin. Hard water passes through the resin bed, which holds back calcium and magnesium and releases softened water. When the resin is saturated it is recharged with a simple brine wash — automatically on A-series models, or with a manual valve on M-series models.',
    ],
    benefits: [
      'Less scale on bathroom fittings, tiles and taps',
      'Geysers and washing machines heat and run more efficiently',
      'Soap, shampoo and detergent lather better, so you use less',
      'Less staining and corrosion on vessels and utensils',
      'Softer-feeling skin, hair and clothes',
    ],
    features: ['Low recurring cost', 'Low recharge frequency', 'Handles excessive hardness', 'No electricity required on manual models', 'No civil work for installation', '1-year warranty'],
    highlightsTitle: 'Benefits of water softener',
    highlights: ['Limescale prevention', 'Softer skin and hair', 'Cleaner and brighter fabrics', 'Low recurring cost', 'Low recharge frequency', 'Softens excessive hardness'],
    models: [
      { model: 'SF 20M', operation: 'Manual', mrp: 41900 },
      { model: 'SF 30M', operation: 'Manual', mrp: 52500 },
      { model: 'SF 60M', operation: 'Manual', mrp: 81500 },
      { model: 'SF 90M', operation: 'Manual', mrp: 130700 },
      { model: 'SF 140M', operation: 'Manual', mrp: 170900 },
      { model: 'SF 20A', operation: 'Automatic', mrp: 62500 },
      { model: 'SF 30A', operation: 'Automatic', mrp: 72900 },
      { model: 'SF 60A', operation: 'Automatic', mrp: 120500 },
      { model: 'SF 90A', operation: 'Automatic', mrp: 150200 },
      { model: 'SF 140A', operation: 'Automatic', mrp: 210900 },
    ],
    image: { src: '/assets/products/water-softener-plant-chennai.webp', alt: 'Saki Technologies water softener vessel with control valve' },
    related: ['purolite-softener-resin', 'sand-filters', 'iron-filters'],
    faqs: [
      { q: 'Which softener size do I need?', a: 'It depends on your daily water use and the hardness of your supply. We test your water on site and recommend a model; smaller homes usually suit the 20 or 30 series, apartments and villas the larger series.' },
      { q: 'What is the difference between A and M models?', a: 'A-series models recharge automatically on a schedule. M-series models are recharged with a manual valve and need no electricity.' },
    ],
  },
  {
    slug: 'purolite-softener-resin',
    name: 'Purolite Water Softener Resin',
    category: 'softeners',
    seoTitle: 'Purolite Water Softener Resin',
    seoDescription:
      'Food-grade Purolite ion-exchange resin for water softeners. Handles up to 1500 ppm hardness. Resin replacement and recharging service in Chennai.',
    h1: 'Purolite water softener resin',
    summary: 'Premium food-grade ion-exchange resin, rated for hardness up to 1500 ppm.',
    intro: [
      'The resin is the working part of every water softener. Purolite resin is a synthetic polymer bead used in water treatment plants worldwide for its consistent ion-exchange performance.',
      'We use Purolite resin in our own softeners and supply it for resin replacement in existing units. Fresh resin restores softening capacity in older systems that no longer keep up with your water hardness.',
    ],
    benefits: ['Restores softening capacity in older units', 'Consistent, predictable ion exchange', 'Long service life with regular recharging'],
    features: ['Premium food-grade resin', 'Rated for up to 1500 ppm hardness', 'Anti-scalant resin'],
    highlightsTitle: 'Features of resin',
    highlights: ['Premium food-grade resin', '1500 PPM hardness', 'Anti-scalant resin'],
    image: { src: '/assets/products/purolite-water-softener-resin.webp', alt: 'Purolite ion-exchange water softener resin beads' },
    related: ['water-softeners', 'sand-filters'],
    faqs: [{ q: 'When should resin be replaced?', a: 'If softened water starts leaving scale again even after regular recharging, the resin may be exhausted or fouled. We can test it and replace it on site.' }],
  },
  {
    slug: 'sand-filters',
    name: 'Sand Filter',
    category: 'filters',
    seoTitle: 'Sand Filter for Borewell Water',
    seoDescription:
      'Multi-grade sand filters from ₹29,000 that remove mud, silt and suspended particles from borewell and sump water. Zero maintenance, no recurring cost.',
    h1: 'Sand filters for clear borewell and sump water',
    summary: 'Traps mud, silt and suspended particles for visibly clearer water.',
    intro: [
      'Borewell and tanker water often carries fine mud, silt and other suspended solids. A sand filter passes the water through graded layers of filter media that trap these particles, giving you clear water and protecting the softener, pumps and fittings downstream.',
      'A periodic backwash flushes the trapped dirt out of the media, so there are no cartridges to buy and no recurring cost.',
    ],
    benefits: ['Effective removal of suspended particles', 'Visibly clearer water', 'Protects softeners, pumps and fittings', 'Long, high-capacity service life'],
    features: ['No recurring cost', 'Zero maintenance beyond backwash', 'Continuous service flow', 'No electricity required'],
    highlightsTitle: 'Benefits of sand filter',
    highlights: ['Effective particle removal', 'Improved water clarity', 'Extended equipment life', 'No recurring cost', 'Low recharge frequency', 'Softens excessive hardness'],
    models: [
      { model: 'SF 20M', operation: 'Manual', mrp: 29000 },
      { model: 'SF 20A', operation: 'Automatic', mrp: 39400 },
    ],
    image: { src: '/assets/products/industrial-pressure-sand-filter.webp', alt: 'Saki Technologies multi-grade sand filter vessel' },
    related: ['iron-filters', 'carbon-filters', 'water-softeners'],
    faqs: [{ q: 'Do I need a sand filter before a softener?', a: 'If your water is muddy or carries silt, yes. Removing particles first protects the softener resin and keeps it working efficiently.' }],
  },
  {
    slug: 'iron-filters',
    name: 'Iron Filter',
    category: 'filters',
    seoTitle: 'Iron Removal Filter for Borewell',
    seoDescription:
      'Iron removal filters that stop yellow and brown stains, metallic smell and clogged fittings caused by iron and manganese in borewell water.',
    h1: 'Iron removal filters for borewell water',
    summary: 'Removes iron and manganese that cause yellow stains, metallic smell and clogged fittings.',
    intro: [
      'Iron in groundwater is the usual cause of yellow or brown stains on buckets, tiles and clothes, a metallic smell, and shower heads and taps that slowly clog. An iron filter oxidises dissolved iron and manganese and traps them in the filter media.',
      'Removing iron also protects a downstream water softener, because iron can foul softener resin over time.',
    ],
    benefits: ['Prevents yellow and brown staining', 'Reduces metallic odour', 'Keeps pipes, taps and shower heads from clogging', 'Protects softener resin and appliances'],
    features: ['Low recurring cost', 'Low recharge frequency', 'No electricity required'],
    highlightsTitle: 'Benefits of iron filter',
    highlights: ['Appliance protection', 'Stain prevention', 'Odour elimination', 'No recurring cost', 'Low recharge frequency', 'Softens excessive hardness'],
    removes: ['Dissolved iron', 'Manganese'],
    image: { src: '/assets/products/iron-removal-filter-plant.webp', alt: 'Saki Technologies iron removal filter for borewell water' },
    related: ['sand-filters', 'water-softeners', 'carbon-filters'],
    faqs: [{ q: 'How do I know if my water has iron?', a: 'Yellow or brown stains on white buckets and tiles, a metallic taste or smell, and water that turns cloudy after standing are common signs. We test iron levels on site.' }],
  },
  {
    slug: 'carbon-filters',
    name: 'Carbon Filter',
    category: 'filters',
    seoTitle: 'Activated Carbon Filter for Water',
    seoDescription:
      'Activated carbon filters that remove bad odour, taste, colour, chlorine and organic chemicals from water. No recurring cost, zero maintenance.',
    h1: 'Activated carbon filters for better taste and odour',
    summary: 'Activated carbon removes odour, bad taste, colour and many organic chemicals.',
    intro: [
      'Activated carbon has an enormous internal surface area that adsorbs many dissolved contaminants as water passes through it. A whole-house carbon filter improves the smell, taste and colour of the water at every tap.',
      'Carbon filtration works well after a sand or iron filter, which remove the particles that would otherwise clog the carbon bed.',
    ],
    benefits: ['Removes bad odour and taste', 'Reduces colour', 'Removes chlorine and many organic chemicals'],
    features: ['No recurring cost', 'Zero maintenance', 'No electricity required'],
    highlightsTitle: 'Benefits of carbon filter',
    highlights: ['Chemical removal', 'Odour reduction', 'Improved taste', 'No recurring cost', 'Low recharge frequency', 'Softens excessive hardness'],
    removes: ['Odour and bad taste', 'Colour', 'Chlorine', 'Organic chemicals', 'Some pesticides'],
    image: { src: '/assets/products/industrial-activated-carbon-filter.webp', alt: 'Saki Technologies activated carbon filter vessel' },
    related: ['sand-filters', 'iron-filters', 'water-softeners'],
    faqs: [{ q: 'Does a carbon filter make water safe to drink?', a: 'A carbon filter improves taste and odour and removes many chemicals, but it does not remove dissolved salts or all microorganisms. For drinking water we recommend an RO + UV purifier.' }],
  },
  {
    slug: 'commercial-ro-plant',
    name: 'Commercial RO Plant',
    category: 'purifiers',
    seoTitle: 'Commercial RO Plant in Chennai',
    seoDescription:
      'Commercial RO plants for apartments, offices, schools and businesses in Chennai. Reduce dissolved salts, with pre-treatment sized to your water.',
    h1: 'Commercial RO plants for businesses and communities',
    summary: 'Reverse osmosis plant with pre-treatment for apartments, offices, institutions and businesses.',
    intro: [
      'Industrial water treatment turns raw borewell, tanker or municipal water into water suited to its use, in a series of stages. It serves industries, apartments, offices, schools and restaurants that need larger volumes than a home purifier can supply.',
      'Pre-treatment comes first. Sand filtration traps suspended solids and activated carbon reduces chlorine, odour and organic matter. Depending on your water, softening or antiscalant dosing controls scale, and cartridge filters catch fine particles before they reach the membranes.',
      'A high-pressure pump then drives the water through reverse osmosis membranes, which hold back most dissolved salts and impurities. Treated water is collected in a storage tank, while the concentrated reject water is drained or reused for suitable non-drinking purposes. We design each plant after testing your water and estimating your daily demand.',
    ],
    benefits: ['Reduces dissolved salts (TDS)', 'Treated water in larger volumes than a home purifier', 'Pre-treatment helps protect the RO membranes', 'Sized to your water quality and daily demand'],
    features: ['Pre-treatment filter vessels', 'Cartridge filtration', 'High-pressure pump', 'Pressure gauges and flow meters', 'Stainless steel frame'],
    highlightsTitle: 'Features of the RO plant',
    highlights: ['Pre-treatment filter vessels', 'High-pressure pump', 'Stainless steel frame'],
    removes: ['Dissolved salts', 'Suspended particles'],
    capacities: [
      { capacity: '25 LPH', suitedFor: 'Small clinics, cafés and office cabins' },
      { capacity: '50 LPH', suitedFor: 'Clinics, cafés and medium-sized offices' },
      { capacity: '100 LPH', suitedFor: 'Restaurants, schools and apartments' },
      { capacity: '250 LPH', suitedFor: 'Colleges, hospitals and apartment complexes' },
    ],
    image: { src: '/assets/products/commercial-ro-plant.webp', alt: 'Commercial RO plant with two filter vessels, dosing tank, cartridge filters and pump' },
    related: ['sand-filters', 'carbon-filters', 'water-softeners'],
    faqs: [{ q: 'What size of RO plant do I need?', a: 'It depends on your daily water demand and the TDS of your supply. We test your water on site and recommend a capacity.' }],
  },
];

export const PRODUCTS: Product[] = BASE_PRODUCTS.map((p) => ({ ...p, ...PRODUCT_SEO[p.slug] }));

export const PRODUCT_SLUGS = new Set(PRODUCTS.map((p) => p.slug));

export const findProduct = (slug: string | null | undefined): Product | undefined =>
  slug ? PRODUCTS.find((p) => p.slug === slug) : undefined;

export const lowestPrice = (p: Product): number | undefined =>
  p.models?.length ? Math.min(...p.models.map((m) => m.mrp)) : undefined;

export const highestPrice = (p: Product): number | undefined =>
  p.models?.length ? Math.max(...p.models.map((m) => m.mrp)) : undefined;
