import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PAGES } from '../../core/config/pages';
import { SITE } from '../../core/config/site.config';
import { findPreset, tokensToCssVars } from '../../core/theme/themes';
import { crumbs } from '../../core/seo/breadcrumbs';
import { SeoService } from '../../core/seo/seo.service';
import { serviceSchema, webPageSchema } from '../../core/seo/schema';
import { Breadcrumbs } from '../../shared/ui/breadcrumbs';
import { ButtonDirective } from '../../shared/ui/button';
// import { CtaBand } from '../../shared/ui/cta-band';
import { Icon } from '../../shared/ui/icon';

@Component({
  selector: 'app-services',
  imports: [NgOptimizedImage, RouterLink, Breadcrumbs, ButtonDirective, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './services.html',
  styleUrl: './services.scss',
  // Page-scoped Saki theme: applies the 'saki' preset tokens to this page only (header/footer keep the user's theme).
  host: { '[style]': 'themeVars' },
})
export class Services {
  protected readonly themeVars = tokensToCssVars(findPreset('saki')?.tokens ?? {});
  protected readonly site = SITE;
  protected readonly breadcrumbs = crumbs({ label: 'Services' });
  protected readonly img = { src: '/images/soft-water-kitchen-tap.webp', alt: 'Child washing hands under clean running water at a kitchen tap' };
  protected readonly services = [
    { icon: 'gauge', title: 'On-site water testing', text: 'We measure hardness, iron and turbidity at your tap and explain what they mean for your home.' },
    { icon: 'wrench', title: 'Installation', text: 'Softeners, filters and RO purifiers installed neatly with no civil work, usually within a day.' },
    { icon: 'layers', title: 'Resin recharge & replacement', text: 'Restore softening capacity with recharging guidance and Purolite resin replacement.' },
    { icon: 'timer', title: 'Maintenance visits', text: 'Periodic checks, backwash and cleaning to keep systems running at full capacity.' },
    { icon: 'drop', title: 'RO purifier service', text: 'Supply, installation and servicing of RO + UV purifiers for safe drinking water.' },
    { icon: 'users', title: 'Apartments & businesses', text: 'Larger-capacity plants sized for apartment blocks, offices and commercial kitchens.' },
  ];
  protected readonly roImg = { src: '/assets/products/commercial-ro-plant.webp', alt: 'Commercial RO plant with two filter vessels, dosing tank, cartridge filters and pump' };
  protected readonly roServices = [
    { icon: 'gauge', title: 'Site survey & sizing', text: 'We test your water, estimate daily demand and check space, power and drainage before recommending a capacity.' },
    { icon: 'wrench', title: 'Installation & commissioning', text: 'Pre-treatment vessels, pump, membranes and pipework are installed, then the plant is run and checked on site.' },
    { icon: 'layers', title: 'Filter & membrane replacement', text: 'Cartridge filters, filter media and RO membranes are checked and replaced when performance drops.' },
    { icon: 'timer', title: 'Maintenance visits', text: 'Backwashing, dosing checks, and pressure, flow and TDS readings to keep the plant working properly.' },
    { icon: 'shield', title: 'Troubleshooting & repair', text: 'Help with low output, high TDS, pump faults and leaks.' },
    { icon: 'users', title: 'Operator guidance', text: 'We show your staff how to run the plant day to day and what warning signs to watch for.' },
  ];
  protected readonly industrialFeatures = [
    { icon: 'layers', title: 'Multi-stage pre-treatment', text: 'Multi-grade sand and activated carbon filters, with antiscalant dosing where your water needs it, protect the membranes.' },
    { icon: 'gauge', title: 'High-pressure pumping', text: 'Multistage pumps and membrane housings selected for your capacity and the salt level of your feed water.' },
    { icon: 'timer', title: 'Controls & monitoring', text: 'Control panel options with auto-flushing, dry-run and low-pressure protection, and TDS and flow readings.' },
    { icon: 'drop', title: 'Water recovery', text: 'Reject recirculation can be designed in, where your water allows, to reduce the water sent to drain.' },
    { icon: 'wrench', title: 'Membrane cleaning', text: 'Clean-in-place (CIP) arrangements to wash scale and fouling out of the membranes.' },
    { icon: 'shield', title: 'Installation & AMC', text: 'Water analysis, plant layout, installation, commissioning and annual maintenance contracts.' },
  ];
  protected readonly industrialFaqs = [
    { q: 'What capacity does my unit need?', a: 'It depends on your daily water demand, operating hours and feed water quality. We test the water and size the plant before quoting.' },
    { q: 'How long does delivery and installation take?', a: 'It depends on the capacity and the options chosen. We confirm the schedule with your proposal.' },
    { q: 'Do industrial RO membranes need cleaning?', a: 'Yes. Periodic cleaning removes scale and fouling. How often depends on your feed water and how well the pre-treatment is maintained.' },
  ];
  protected readonly highlights = [
    'High output with low maintenance',
    'Longer life for appliances, fittings and clothes',
    'Smoother skin and richer lather with less soap',
    'Stain-free vessels and kitchenware',
    'Up to 20% lower water-heating costs a year, by our estimate',
  ];
  protected readonly steps = [
    { icon: 'calendar', title: 'Schedule your appointment', text: 'Pick a time that suits you by phone, WhatsApp or the enquiry form.' },
    { icon: 'gauge', title: 'Get professional advice', text: 'We test your water and recommend the right system and size.' },
    { icon: 'users', title: 'Meet our expert team', text: 'Skilled technicians install and commission the system.' },
    { icon: 'shield', title: 'Enjoy better water', text: `With a ${SITE.warrantyYears}-year warranty and support whenever you need it.` },
  ];

  constructor() {
    const p = PAGES.services;
    inject(SeoService).setPage({ title: p.title, description: p.description, path: p.path, breadcrumbs: this.breadcrumbs, jsonLd: [webPageSchema('WebPage', p.title, p.description, p.path), serviceSchema(p.path, this.services)] });
  }
}
