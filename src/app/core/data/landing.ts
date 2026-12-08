import { Faq } from './content';
import { SiteImage } from './images';
import { ContentSection } from './sections';

export type LandingKey = 'industrialRo' | 'waterTreatment' | 'roServices';

export interface Landing {
  /** Short name used in breadcrumbs. */
  name: string;
  h1: string;
  lead: string;
  sections: ContentSection[];
  /** Plant sizes quoted per project. Add a specification here only once it is confirmed. */
  capacities?: { capacity: string; note: string }[];
  faqs: Faq[];
  cta: string;
  image?: SiteImage;
}

const plantImage: SiteImage = { src: '/assets/products/commercial-ro-plant.webp', alt: 'Reverse osmosis plant with filter vessels, dosing tank, cartridge filters and pump' };

export const LANDINGS: Record<LandingKey, Landing> = {
  industrialRo: {
    name: 'Industrial RO plants',
    h1: 'Industrial RO Plant Manufacturer & Supplier',
    lead: 'Custom-built industrial reverse osmosis systems from 1,000 LPH upwards, designed around your water analysis and daily demand.',
    image: plantImage,
    sections: [
      { title: 'What is an industrial RO plant?', text: ['An industrial RO plant is a water treatment system that uses reverse osmosis membranes to reduce dissolved salts and impurities in large volumes of water. It is also called an industrial reverse osmosis system, industrial RO water treatment plant or industrial water purification system.', 'As an industrial RO plant manufacturer and industrial RO plant supplier based in Chennai, we size each high capacity RO plant for the water it will treat and the use the treated water is meant for.'] },
      { title: 'How does an industrial RO system work?', text: ['Raw water is pre-treated to protect the membranes, then a high-pressure pump drives it through them. Treated water is collected in a storage tank and the concentrated reject water is drained or reused where suitable.'], ordered: true, list: ['Raw water storage', 'Sand filtration for suspended solids', 'Activated carbon for chlorine, odour and organic matter', 'Softening or antiscalant dosing, where the water needs it', 'Micron cartridge filtration', 'Reverse osmosis', 'UV or other post-treatment, if required', 'Treated water storage'] },
      { title: 'Industrial RO plant components', list: ['Multi-grade sand and activated carbon filter vessels', 'Antiscalant dosing system, where required', 'Cartridge filters', 'High-pressure multistage pump', 'RO membranes and membrane housings', 'Control panel, with options for auto-flushing and dry-run and low-pressure protection', 'Pressure gauges, flow meters and TDS readings', 'Clean-in-place (CIP) arrangement for membrane cleaning'] },
      { title: 'Industries that require industrial RO plants', list: ['Manufacturing units and factories', 'Food processing and bottling units', 'Pharmaceutical manufacturers', 'Hospitals', 'Large institutions and commercial complexes'] },
      { title: 'Industrial RO plant installation process', ordered: true, list: ['Water analysis and site visit', 'Capacity and process design', 'Plant layout and quotation', 'Installation of vessels, pump, membranes and pipework', 'Commissioning and on-site checks', 'Operator guidance'] },
      { title: 'Benefits of industrial reverse osmosis systems', list: ['Reduces dissolved salts (TDS)', 'Treated water suited to your process, in the volume you need', 'Pre-treatment helps protect membranes and downstream equipment', 'Reject recirculation can be designed in, where the water allows, to reduce water sent to drain'] },
      { title: 'Industrial RO plant maintenance', text: ['Regular backwashing, dosing checks, and pressure, flow and TDS readings keep the plant working properly. Cartridge filters, filter media and membranes are replaced when performance drops. We offer annual maintenance contracts.'], link: { label: 'See our RO plant services', path: '/ro-plant-services' } },
    ],
    capacities: [
      { capacity: '1,000 LPH RO plant', note: 'Small industrial units and institutions' },
      { capacity: '2,000 LPH RO plant', note: 'Larger processing units and facilities' },
      { capacity: '5,000 LPH RO plant', note: 'High-volume process water' },
      { capacity: '10,000 LPH RO plant', note: 'Large factories and plants' },
    ],
    faqs: [
      { q: 'What is the industrial RO plant price?', a: 'Price depends on capacity, feed water quality, pre-treatment, materials and automation. We quote after a water analysis and site visit.' },
      { q: 'What capacity does my unit need?', a: 'It depends on daily water demand, operating hours and feed water quality. We test the water and size the plant before quoting.' },
      { q: 'What raw water TDS can the plant handle?', a: 'Membranes and pumps are selected for the TDS in your water analysis. The limits for your plant are stated in the quotation.' },
      { q: 'Do industrial RO membranes need cleaning?', a: 'Yes. Periodic cleaning removes scale and fouling. How often depends on your feed water and pre-treatment.' },
    ],
    cta: 'Request an industrial RO plant quotation',
  },
  waterTreatment: {
    name: 'Industrial water treatment plants',
    h1: 'Industrial Water Treatment Plants',
    lead: 'Industrial water treatment solutions that combine filtration, softening and reverse osmosis to suit your raw water and the quality you need.',
    image: plantImage,
    sections: [
      { title: 'Complete water treatment solutions', text: ['An industrial water treatment plant links several stages, each removing a different problem. As a water treatment plant manufacturer and supplier in Chennai, we design industrial water treatment systems from a raw water analysis.'] },
      { title: 'Raw water treatment process', text: ['An example process is shown below. Each stage protects the next: filters remove particles and chlorine before water reaches the membranes. The actual design depends on your raw water analysis and the treated water quality required.'], ordered: true, list: ['Raw water storage', 'Pressure sand filter', 'Activated carbon filter', 'Water softener (if required)', 'Micron cartridge filter', 'Reverse osmosis system', 'UV or post-treatment (if required)', 'Product water storage'] },
      { title: 'Water filtration systems', text: ['An industrial water filtration system uses sand filters for suspended solids, activated carbon filters for chlorine, odour and organic matter, and iron filters where groundwater carries iron.'], link: { label: 'Industrial sand filters', path: '/products/sand-filters' } },
      { title: 'Reverse osmosis treatment', text: ['Where dissolved salts must be reduced, reverse osmosis is the main stage of industrial water purification.'], link: { label: 'Industrial RO plants', path: '/industrial-ro-plants' } },
      { title: 'Water softening systems', text: ['Softening removes calcium and magnesium hardness that causes scale in boilers, pipelines and process equipment.'], link: { label: 'Industrial water softeners', path: '/products/water-softeners' } },
      { title: 'Water treatment applications', list: ['Manufacturing and process water', 'Food processing and bottling', 'Pharmaceutical units', 'Hospitals and institutions', 'Hotels and apartment complexes'] },
      { title: 'Customized water treatment plant design', text: ['We consider your water source, analysis results, daily demand, intended use and available space, then propose only the stages your water needs.'] },
    ],
    faqs: [{ q: 'Do I need every stage in the process?', a: 'No. The stages are chosen from your raw water analysis and the treated water quality you need.' }],
    cta: 'Request a water treatment plant proposal',
  },
  roServices: {
    name: 'RO plant services',
    h1: 'Industrial & Commercial RO Plant Services',
    lead: 'Industrial RO plant maintenance, installation, repair and annual maintenance contracts in Chennai.',
    sections: [
      { title: 'Industrial RO plant installation', text: ['Our RO plant installation services cover pre-treatment vessels, pump, membranes and pipework, followed by commissioning, on-site checks and operator guidance.'] },
      { title: 'RO plant annual maintenance contracts', text: ['RO plant AMC services include scheduled visits for backwashing, dosing checks, and pressure, flow and TDS readings.'] },
      { title: 'RO membrane cleaning and replacement', text: ['Scale and fouling reduce output and raise TDS. We clean membranes and carry out RO membrane replacement when performance does not recover.'] },
      { title: 'Pump and motor maintenance', text: ['We check pump pressure, leaks and faults as part of industrial RO plant service and repair.'] },
      { title: 'Filter media replacement', text: ['Cartridge filters, sand and activated carbon media are checked and replaced when performance drops.'] },
      { title: 'RO plant troubleshooting and repair', text: ['We help with commercial RO plant repair and troubleshooting, including:'], list: ['Low output', 'High treated water TDS', 'Pump faults', 'Leaks'] },
    ],
    faqs: [{ q: 'How often should an RO plant be serviced?', a: 'It depends on your feed water, running hours and pre-treatment. We suggest a schedule after inspecting the plant.' }],
    cta: 'Request service',
  },
};
