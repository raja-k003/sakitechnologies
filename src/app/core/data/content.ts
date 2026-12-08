import { image, SiteImage } from './images';

export interface RoPurifier {
  name: string;
  brand: string;
  price: number;
  mounting: string;
  stages: string[];
  highlights: string[];
  image: SiteImage;
}

export const RO_PURIFIERS: RoPurifier[] = [
  {
    name: 'Aqua 2090 RO + UF + UV',
    brand: 'Aqua',
    price: 9990,
    mounting: 'Wall or tabletop',
    stages: ['RO', 'UF', 'UV', 'Alkaline', 'Copper'],
    highlights: ['LED display', 'Compact cabinet'],
    image: image('ro-aqua-2090', 'Aqua 2090 RO UF UV water purifier, front view'),
  },
  {
    name: 'Emerald RO + UV + Alkaline',
    brand: 'Aqua',
    price: 15990,
    mounting: 'Wall mount',
    stages: ['RO', 'UF', 'UV', 'Alkaline', 'Copper'],
    highlights: ['11 W UV lamp', 'Suits input TDS below 500 ppm', 'LED indicators'],
    image: image('ro-uv-alkaline-water-purifier', 'Black Lexzon wall-mounted RO water purifier with a clear tank and front tap'),
  },
  {
    name: 'Euro Hot & Normal RO (Marino Hot)',
    brand: 'Euro',
    price: 21990,
    mounting: 'Wall mount',
    stages: ['RO', 'UV', 'Alkaline', 'Copper'],
    highlights: ['Hot and normal water', 'Smart glass touch panel', 'Auto level sensor', 'Food-grade ABS body'],
    image: image('ro-hot-normal-water-purifier', 'Euro wall-mounted hot and normal water purifier with two taps and a drip tray'),
  },
  {
    name: 'Kent Sterling Star (Under-counter)',
    brand: 'Kent',
    price: 24990,
    mounting: 'Under-counter',
    stages: ['RO', 'UV', 'Alkaline', 'Copper'],
    highlights: ['LED display', 'Auto flush', 'Toughened glass front'],
    image: image('ro-kent-sterling-star-under-counter', 'Kent Sterling Star RO purifier installed under a kitchen counter'),
  },
  {
    name: 'Kent Crystal Star (Black)',
    brand: 'Kent',
    price: 25000,
    mounting: 'Wall or tabletop',
    stages: ['RO', 'UV', 'Alkaline', 'Copper'],
    highlights: ['Smart LED display', 'Auto flush'],
    image: image('ro-kent-crystal-star-black', 'Kent Crystal Star black RO water purifier'),
  },
];

/** Illustrated avatar (original artwork, not a photo of a real person). Set `photo` only for a customer who agreed to appear. */
export interface Avatar {
  gender: 'f' | 'm';
  skin: string;
  hair: string;
  cloth: string;
  stache?: boolean;
  glasses?: boolean;
  photo?: string;
}

export interface Testimonial {
  name: string;
  quote: string;
  avatar?: Avatar;
}

export const TESTIMONIALS: Testimonial[] = [
  { name: 'Meenakshi Sundaram', avatar: { gender: 'f', skin: '#b9774f', hair: '#1d1410', cloth: '#d9487b' }, quote: 'Life-changing! Soft water improved my skin and appliances. The water softener’s quality exceeded my expectations — a must-have for every household.' },
  { name: 'Thamarai Selvi', avatar: { gender: 'f', skin: '#a86a45', hair: '#17100d', cloth: '#0f9d8a' }, quote: 'Soft water made a huge difference at home. The softener’s efficiency and durability are unmatched. Highly recommended!' },
  { name: 'Senthil Vel', avatar: { gender: 'm', skin: '#8a5636', hair: '#16100d', cloth: '#3558d6', stache: true }, quote: 'An incredible impact on our laundry and plumbing. A small investment brought a significant positive change.' },
  { name: 'Priya Dharshini', avatar: { gender: 'f', skin: '#c2855c', hair: '#221611', cloth: '#e0932a' }, quote: 'This water softener exceeded expectations. Showering is a delight now and my skin thanks me. A must for every home.' },
  { name: 'Rajesh Annamalai', avatar: { gender: 'm', skin: '#9c6340', hair: '#1a1411', cloth: '#2f8f5b', glasses: true }, quote: 'Clear water and our appliances are working well. The softener has exceeded our expectations.' },
  { name: 'Janani Ramesh', avatar: { gender: 'f', skin: '#b17a52', hair: '#1b130f', cloth: '#7a4fd1' }, quote: 'We noticed the improvement immediately — no more scale build-up on taps and tiles. Top-notch softener.' },
];

export interface Faq {
  q: string;
  a: string;
}

export const FAQ_GROUPS: { title: string; items: Faq[] }[] = [
  {
    title: 'Water softeners',
    items: [
      { q: 'Why invest in a water softener?', a: 'A softener stops scale from forming on taps, tiles, geysers and washing machines, so appliances last longer and work more efficiently. Soap and shampoo lather better, and many people find their skin and hair feel softer.' },
      { q: 'How does ion exchange work?', a: 'Hard water flows through a bed of resin beads. The beads hold on to calcium and magnesium ions and release sodium ions in their place, so the water leaving the softener no longer forms scale. A brine wash recharges the beads when they are saturated.' },
      { q: 'Is softened water safe to drink?', a: 'Generally yes, when the system is set up correctly. Softened water contains a little more sodium, so if you are on a low-sodium diet we can fit a drinking-water bypass or pair the softener with an RO purifier.' },
      { q: 'Can I use softened water for plants?', a: 'It is fine for most plants. For sodium-sensitive plants, use water from a bypass tap.' },
      { q: 'How long does a water softener last?', a: 'With regular recharging and periodic resin cleaning, a well-built softener can last 20 years or more.' },
    ],
  },
  {
    title: 'Installation and maintenance',
    items: [
      { q: 'Is installation complicated?', a: 'No. Our systems are compact and need no civil work. We recommend professional installation so the unit is sized, plumbed and set up correctly for your water.' },
      { q: 'What maintenance is required?', a: 'Very little: keep the brine tank topped up with softener salt and recharge the resin as advised. Filters need a periodic backwash. We can do a yearly service visit if you prefer.' },
      { q: 'Do the systems need electricity?', a: 'Manual (M-series) softeners and our sand, iron and carbon filters work without electricity and at low water pressure. Automatic (A-series) models use a small amount of power for the control valve.' },
      { q: 'What warranty do you offer?', a: 'Our products come with a 1-year warranty.' },
    ],
  },
];

export const ALL_FAQS: Faq[] = FAQ_GROUPS.flatMap((g) => g.items);

export interface JobOpening {
  title: string;
  type: string;
  summary: string;
}

export const JOB_OPENINGS: JobOpening[] = [];

export interface GalleryItem {
  image: SiteImage;
  caption: string;
}

export const GALLERY: GalleryItem[] = [
  { image: { src: '/assets/activity/water-treatment-twin-vessels-brine-drum-terrace.webp', alt: 'Twin blue water treatment vessels with a brine drum on a terrace, Saki Technologies' }, caption: 'Twin blue water treatment vessels with a brine drum on a terrace' },
  { image: { src: '/assets/activity/ro-plant-steel-frame-ready-for-delivery.webp', alt: 'RO plant on a stainless steel frame, wrapped for delivery, Saki Technologies' }, caption: 'RO plant on a stainless steel frame, wrapped for delivery' },
  { image: { src: '/assets/activity/packaged-ro-plant-dispatch.webp', alt: 'Wrapped RO plant ready for dispatch, Saki Technologies' }, caption: 'Wrapped RO plant ready for dispatch' },
  { image: { src: '/assets/activity/twin-filter-vessels-covered-terrace.webp', alt: 'Twin filter vessels installed under a covered terrace, Saki Technologies' }, caption: 'Twin filter vessels installed under a covered terrace' },
  { image: { src: '/assets/activity/ro-system-cartridge-pre-filters.webp', alt: 'RO system with three blue cartridge filter housings, Saki Technologies' }, caption: 'RO system with three blue cartridge filter housings' },
  { image: { src: '/assets/activity/water-softener-vessels-brine-tank.webp', alt: 'Two blue treatment vessels with control valves and a brine tank, Saki Technologies' }, caption: 'Two blue treatment vessels with control valves and a brine tank' },
  { image: { src: '/assets/activity/automatic-water-softener-twin-vessels-brine-tank.webp', alt: 'Twin vessels with automatic valves, pressure gauges and brine tank, Saki Technologies' }, caption: 'Twin vessels with automatic valves, pressure gauges and brine tank' },
  { image: { src: '/assets/activity/rooftop-twin-filter-vessels-pre-filter.webp', alt: 'Rooftop twin filter vessels with a cartridge pre-filter, Saki Technologies' }, caption: 'Rooftop twin filter vessels with a cartridge pre-filter' },
  { image: { src: '/assets/activity/terrace-water-filtration-system.webp', alt: 'Water filtration system installed on a building terrace, Saki Technologies' }, caption: 'Water filtration system installed on a building terrace' },
  { image: { src: '/assets/activity/commercial-ro-plant-multistage-pump.webp', alt: 'Commercial RO plant with cartridge filters and multistage pump, Saki Technologies' }, caption: 'Commercial RO plant with cartridge filters and multistage pump' },
  { image: { src: '/assets/activity/hot-cold-water-dispenser.webp', alt: 'Floor-standing water dispenser, Saki Technologies' }, caption: 'Floor-standing water dispenser' },
  { image: { src: '/assets/activity/large-water-filter-vessels-installation.webp', alt: 'Tall water filter vessels installed beside a storage tank, Saki Technologies' }, caption: 'Tall water filter vessels installed beside a storage tank' },
  { image: { src: '/assets/activity/automatic-softener-control-valves.webp', alt: 'Close view of automatic control valves on twin vessels, Saki Technologies' }, caption: 'Close view of automatic control valves on twin vessels' },
  { image: { src: '/assets/activity/industrial-ro-plant-membrane-housings.webp', alt: 'Industrial RO plant with membrane housings and pre-treatment vessels, Saki Technologies' }, caption: 'Industrial RO plant with membrane housings and pre-treatment vessels' },
  { image: { src: '/assets/activity/industrial-ro-plant-workshop.webp', alt: 'Industrial RO plant frames in a workshop, Saki Technologies' }, caption: 'Industrial RO plant frames in a workshop' },
  { image: { src: '/assets/activity/industrial-ro-plant-installation-pre-treatment.webp', alt: 'Installed RO plant with pre-treatment vessels and dosing drum, Saki Technologies' }, caption: 'Installed RO plant with pre-treatment vessels and dosing drum' },
  { image: { src: '/assets/activity/single-filter-vessel-ultra-filter.webp', alt: 'Filter vessel with an ultra filter connected to outdoor pipework, Saki Technologies' }, caption: 'Filter vessel with an ultra filter connected to outdoor pipework' },
  { image: { src: '/assets/activity/ro-plant-skid-assembly.webp', alt: 'RO plant skid assembled in a workshop, Saki Technologies' }, caption: 'RO plant skid assembled in a workshop' },
  { image: { src: '/assets/activity/ro-plant-frame-booster-pump.webp', alt: 'RO plant frame with booster pump and filter housing, Saki Technologies' }, caption: 'RO plant frame with booster pump and filter housing' },
  { image: { src: '/assets/activity/commercial-ro-plant-control-panel.webp', alt: 'Commercial RO plant with control panel and pressure gauges, Saki Technologies' }, caption: 'Commercial RO plant with control panel and pressure gauges' },
  { image: { src: '/assets/activity/commercial-water-dispenser-three-taps.webp', alt: 'Stainless steel commercial water dispenser with three taps, Saki Technologies' }, caption: 'Stainless steel commercial water dispenser with three taps' },
  { image: { src: '/assets/activity/stainless-steel-drinking-water-station.webp', alt: 'Stainless steel drinking water station, Saki Technologies' }, caption: 'Stainless steel drinking water station' },
  { image: { src: '/assets/activity/twin-pressure-vessels-outdoor.webp', alt: 'Twin pressure vessels installed outdoors, Saki Technologies' }, caption: 'Twin pressure vessels installed outdoors' },
  { image: { src: '/assets/activity/water-softener-and-ro-plant-room.webp', alt: 'Treatment vessels and RO plant in a pump room, Saki Technologies' }, caption: 'Treatment vessels and RO plant in a pump room' },
  { image: { src: '/assets/activity/twin-water-softener-vessels-terrace.webp', alt: 'Two tall blue vessels with automatic valves on a terrace, Saki Technologies' }, caption: 'Two tall blue vessels with automatic valves on a terrace' },
  { image: { src: '/assets/activity/commercial-ro-plant-flow-meters.webp', alt: 'Commercial RO plant with flow meters and filter housings, Saki Technologies' }, caption: 'Commercial RO plant with flow meters and filter housings' },
  { image: { src: '/assets/activity/twin-vessel-water-treatment-installation.webp', alt: 'Twin vessel water treatment installation, Saki Technologies' }, caption: 'Twin vessel water treatment installation' },
  { image: { src: '/assets/activity/compact-ro-plant-pre-treatment-vessels.webp', alt: 'Compact RO plant with two pre-treatment vessels and control panel, Saki Technologies' }, caption: 'Compact RO plant with two pre-treatment vessels and control panel' },
  { image: { src: '/assets/activity/commercial-ro-plant-sand-carbon-vessels.webp', alt: 'Commercial RO plant with two filter vessels on a steel frame, Saki Technologies' }, caption: 'Commercial RO plant with two filter vessels on a steel frame' },
  { image: { src: '/assets/activity/iron-removal-plant-terrace-installation.webp', alt: 'Iron removal plant installed on a terrace, Saki Technologies' }, caption: 'Iron removal plant installed on a terrace' },
  { image: { src: '/assets/activity/ro-plant-with-storage-tank-installation.webp', alt: 'RO plant with filter vessels and stainless steel storage tank, Saki Technologies' }, caption: 'RO plant with filter vessels and stainless steel storage tank' },
  { image: { src: '/assets/activity/commercial-ro-plant-indoor-installation.webp', alt: 'Indoor commercial RO plant with filter vessels and pump, Saki Technologies' }, caption: 'Indoor commercial RO plant with filter vessels and pump' },
];

export interface GalleryVideo {
  src: string;
  title: string;
  /** Length shown on the player, m:ss. */
  duration: string;
}

export const GALLERY_VIDEOS: GalleryVideo[] = [
  { src: '/assets/videos/installation-01.mp4', title: 'Installation video 1', duration: '0:51' },
  { src: '/assets/videos/installation-02.mp4', title: 'Installation video 2', duration: '2:08' },
  { src: '/assets/videos/installation-03.mp4', title: 'Installation video 3', duration: '2:18' },
  { src: '/assets/videos/installation-04.mp4', title: 'Installation video 4', duration: '0:36' },
  { src: '/assets/videos/installation-05.mp4', title: 'Installation video 5', duration: '0:49' },
  { src: '/assets/videos/installation-06.mp4', title: 'Installation video 6', duration: '0:34' },
  { src: '/assets/videos/installation-07.mp4', title: 'Installation video 7', duration: '1:24' },
  { src: '/assets/videos/installation-08.mp4', title: 'Installation video 8', duration: '2:15' },
  { src: '/assets/videos/installation-09.mp4', title: 'Installation video 9', duration: '0:03' },
  { src: '/assets/videos/installation-10.mp4', title: 'Installation video 10', duration: '0:08' },
];

/** Featured YouTube video (YouTube video ID). */
export const GALLERY_YOUTUBE = { id: 'aqz-KE-bpKQ', title: 'Saki Technologies water solutions' };
