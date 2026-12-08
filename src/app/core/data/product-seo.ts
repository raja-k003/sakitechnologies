import type { Product } from './products';

/** Search-focused headings and body copy for product pages, merged over the base product data. */
export const PRODUCT_SEO: Record<string, Partial<Product>> = {
  'commercial-ro-plant': {
    seoTitle: 'Commercial RO Plant Supplier in Chennai',
    seoDescription: 'Commercial RO systems for hotels, hospitals, restaurants, schools, offices and institutions. Contact Saki Technologies for customized solutions.',
    h1: 'Commercial RO Plant Solutions',
    aboutTitle: 'Commercial RO water purification systems',
    intro: [
      'As a commercial RO plant supplier in Chennai, we provide commercial reverse osmosis plants for businesses that need more treated water than a home purifier or single commercial RO water purifier can supply.',
      'Pre-treatment comes first. Sand filtration traps suspended solids and activated carbon reduces chlorine, odour and organic matter. Depending on your water, softening or antiscalant dosing controls scale, and cartridge filters catch fine particles before they reach the membranes.',
      'A high-pressure pump then drives the water through reverse osmosis membranes, which hold back most dissolved salts and impurities. We design each commercial water purification system after testing your water and estimating your daily demand.',
    ],
    sections: [
      { title: 'Applications of commercial RO plants', list: ['Hotel RO plant for kitchens and guest drinking water points', 'Hospital RO plant for general and drinking water needs', 'Restaurant RO water system for cooking and drinking water', 'Schools and colleges', 'Offices and institutions', 'Apartment complexes'] },
      { title: 'Commercial RO plant installation', text: ['Commercial RO plant installation includes setting up the filter vessels, pump, membranes and pipework, commissioning the plant and showing your staff how to run it.'] },
      { title: 'Maintenance and AMC', text: ['Annual maintenance contracts cover backwashing, dosing checks, pressure, flow and TDS readings, and replacement of filters or membranes when needed.'], link: { label: 'See our RO plant services', path: '/ro-plant-services' } },
    ],
  },
  'water-softeners': {
    seoTitle: 'Industrial Water Softener Plant in Chennai',
    seoDescription: 'Industrial and commercial water softener plants in Chennai. Automatic and manual water softener systems from ₹41,900 to treat hard water.',
    h1: 'Industrial & Commercial Water Softener Plants',
    aboutTitle: 'What is a water softener?',
    intro: [
      'A water softener removes the calcium and magnesium that make water hard. We supply industrial water softener and commercial water softener systems, as well as softeners for homes and apartments.',
      'As an industrial water softener supplier and water softening plant manufacturer in Chennai, we size each hard water treatment plant from your water hardness and daily use.',
    ],
    sections: [
      { title: 'How does water softening work?', text: ['Hard water passes through a bed of ion-exchange resin, which holds back calcium and magnesium and releases softened water. When the resin is saturated, a brine wash recharges it.'] },
      { title: 'Automatic water softener systems', text: ['An automatic water softener system (A-series) recharges on a schedule. Manual M-series models are recharged with a valve and need no electricity.'] },
      { title: 'Applications in industries', list: ['Boiler and process feed water', 'Hotel laundries and kitchens', 'Hospitals', 'RO plant pre-treatment', 'Apartments and institutions'] },
      { title: 'Installation and maintenance', text: ['We install the softener on site and guide you on recharging. Resin is tested and replaced when it no longer keeps up with your hardness.'] },
    ],
  },
  'sand-filters': {
    seoTitle: 'Industrial Sand Filter in Chennai',
    seoDescription: 'Industrial pressure sand filters and multi-grade sand filtration systems from ₹29,000 to remove mud, silt and suspended solids from water.',
    h1: 'Industrial Pressure Sand Filters',
    aboutTitle: 'What is a pressure sand filter?',
    intro: ['A pressure sand filter is a closed vessel filled with filter media through which water is passed under pressure to trap mud, silt and other suspended solids. It is used as an industrial water sand filter and as the first stage of an industrial water filtration plant.'],
    features: ['No cartridges to buy', 'Cleaned by backwashing', 'Continuous service flow', 'No electricity required on manual models'],
    highlights: ['Effective particle removal', 'Improved water clarity', 'Extended equipment life'],
    sections: [
      { title: 'Working principle', text: ['Water enters at the top and flows down through the media bed. Particles are held in the layers and clearer water is drawn from the bottom.'] },
      { title: 'Filter media and components', list: ['Pressure vessel', 'Multi grade sand filter media in graded layers', 'Manual or automatic control valve', 'Distribution and collection system', 'Inlet, outlet and drain pipework'] },
      { title: 'Industrial applications', list: ['Borewell, tanker and sump water', 'Pre-treatment before softeners and RO plants', 'Process and utility water', 'Apartments and commercial buildings'] },
      { title: 'Backwashing process', text: ['During backwash, water is run upwards through the bed. This loosens the media and carries the trapped dirt to drain, restoring flow.'] },
      { title: 'Maintenance and replacement', text: ['Backwash when pressure drops or on a regular schedule. Filter media is replaced when backwashing no longer restores performance. Larger sand filtration system sizes are quoted after a site visit.'] },
    ],
  },
  'carbon-filters': {
    seoTitle: 'Industrial Activated Carbon Filter',
    seoDescription: 'Industrial activated carbon filter systems that reduce chlorine, odour, taste, colour and organic compounds in water. Supplied in Chennai.',
    h1: 'Industrial Activated Carbon Filter Systems',
    aboutTitle: 'What is an activated carbon filter?',
    intro: ['An industrial activated carbon filter is a pressure vessel filled with activated carbon. It is also known as a pressure carbon filter or activated carbon filter plant.'],
    benefits: ['Reduces bad odour and taste', 'Reduces colour', 'Reduces chlorine and many organic chemicals'],
    features: ['Backwashable media bed', 'No electricity required on manual models'],
    highlights: ['Chemical removal', 'Odour reduction', 'Improved taste'],
    sections: [
      { title: 'How activated carbon filtration works', text: ['Activated carbon has a very large internal surface area. As water passes through the bed, many dissolved contaminants are adsorbed onto that surface.'] },
      { title: 'Removal of chlorine, odour and organic compounds', text: ['Activated carbon water treatment is widely used as a water dechlorination system, including to protect RO membranes from chlorine. It also reduces odour, colour and many organic compounds.'] },
      { title: 'Industrial applications', list: ['Dechlorination before RO plants', 'Process water for food and beverage units', 'Improving taste and odour for hotels and institutions', 'Industrial water treatment pre-filtration'] },
      { title: 'Carbon filter media', text: ['The grade and quantity of carbon in an industrial carbon filter are chosen from your water quality and flow rate.'] },
      { title: 'Maintenance and carbon replacement', text: ['The bed is backwashed to remove trapped particles. Carbon gradually loses its adsorption capacity and must be replaced; timing depends on water quality and usage.'] },
    ],
  },
};
