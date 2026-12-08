import { ChangeDetectionStrategy, Component, ElementRef, PLATFORM_ID, afterNextRender, inject, signal } from '@angular/core';
import { NgOptimizedImage, isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PAGES } from '../../core/config/pages';
import { SITE } from '../../core/config/site.config';
import { GALLERY } from '../../core/data/content';
import { image } from '../../core/data/images';
import { crumbs } from '../../core/seo/breadcrumbs';
import { SeoService } from '../../core/seo/seo.service';
import { webPageSchema } from '../../core/seo/schema';
import { Breadcrumbs } from '../../shared/ui/breadcrumbs';
// import { CtaBand } from '../../shared/ui/cta-band';
import { Icon } from '../../shared/ui/icon';

@Component({
  selector: 'app-about',
  imports: [NgOptimizedImage, RouterLink, Breadcrumbs, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  protected readonly site = SITE;
  protected readonly breadcrumbs = crumbs({ label: 'About us' });
  protected readonly img = image('technician-ro-plant-installation', 'Technician fitting pipework on a newly installed RO water treatment plant');

  /** Figures shown on the intro stats band. */
  protected readonly stats = [
    { target: 38, suffix: '+', label: 'Qualified technicians' },
    { target: 450, suffix: '+', label: 'Completed projects' },
    { target: 5, suffix: 'k+', label: 'Happy customers' },
  ];
  protected readonly counts = signal(this.stats.map((s) => s.target));

  protected readonly industries = ['Factories and manufacturing', 'Food processing and bottling', 'Pharmaceutical units', 'Hospitals and clinics', 'Hotels and restaurants', 'Schools and colleges', 'Apartments', 'Offices'];
  protected readonly projects = GALLERY.slice(0, 6);
  protected readonly reasons = [
    { title: 'Experience', text: `${SITE.yearsOfExperience} years in water treatment.` },
    { title: 'Water tested first', text: 'A free on-site water test before we recommend a system.' },
    { title: 'Sized to your needs', text: 'Capacity and stages chosen for your water and daily demand.' },
    { title: 'Installation included', text: 'We install and commission the system on site.' },
    { title: 'Warranty', text: `A ${SITE.warrantyYears}-year warranty.` },
    { title: 'After-sales support', text: 'Servicing and annual maintenance contracts.' },
  ];

  protected readonly filters = [
    { name: 'Water softener', link: '/products/water-softeners', img: '/assets/products/water-softener-plant-chennai.webp', alt: 'Twin water softener vessels installed on a terrace',
      text: 'Removes calcium and magnesium hardness to limit scale on pipes, boilers, kitchen and laundry equipment.' },
    { name: 'Sand filter', link: '/products/sand-filters', img: '/assets/products/industrial-pressure-sand-filter.webp', alt: 'Industrial pressure sand filter vessels',
      text: 'Traps suspended solids and turbidity from borewell, tanker and sump water.' },
    { name: 'Iron filter', link: '/products/iron-filters', img: '/assets/products/iron-removal-filter-plant.webp', alt: 'Iron removal filter vessels',
      text: 'Reduces iron that stains fittings, tiles and fabrics and can foul equipment.' },
    { name: 'Carbon filter', link: '/products/carbon-filters', img: '/assets/products/industrial-activated-carbon-filter.webp', alt: 'Industrial activated carbon filter vessels',
      text: 'Activated carbon reduces chlorine, odour and organic matter.' },
  ];

  constructor() {
    const p = PAGES.about;
    inject(SeoService).setPage({ title: p.title, description: p.description, path: p.path, breadcrumbs: this.breadcrumbs, jsonLd: webPageSchema('AboutPage', p.title, p.description, p.path) });

    // Count the figures up the first time the stats band scrolls into view.
    afterNextRender(() => {
      const el = this.host.nativeElement.querySelector('.stats');
      if (!this.isBrowser || !el || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
      this.counts.set(this.stats.map(() => 0));
      const io = new IntersectionObserver((entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / 1400, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          this.counts.set(this.stats.map((s) => Math.round(s.target * eased)));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
      io.observe(el);
    });
  }
}
