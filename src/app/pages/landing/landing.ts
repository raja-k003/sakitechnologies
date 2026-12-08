import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PAGES } from '../../core/config/pages';
import { LANDINGS, LandingKey } from '../../core/data/landing';
import { crumbs } from '../../core/seo/breadcrumbs';
import { faqSchema, webPageSchema } from '../../core/seo/schema';
import { SeoService } from '../../core/seo/seo.service';
import { ButtonDirective } from '../../shared/ui/button';
import { ContentSections } from '../../shared/ui/content-sections';
import { PageHeader } from '../../shared/ui/page-header';

/** Search landing pages. The route's `data.key` selects the content. */
@Component({
  selector: 'app-landing',
  imports: [NgOptimizedImage, RouterLink, ButtonDirective, ContentSections, PageHeader],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-header [breadcrumbs]="breadcrumbs" [title]="page.h1" [lead]="page.lead">
      <p class="cta"><a appButton routerLink="/contact">{{ page.cta }}</a></p>
    </app-page-header>
    @if (page.image; as img) {
      <div class="container">
        <div class="media media--contain media--square hero-img">
          <img [ngSrc]="img.src" [alt]="img.alt" fill priority sizes="(min-width: 900px) 28rem, 90vw" />
        </div>
      </div>
    }
    <app-content-sections [sections]="page.sections" />
    @if (page.capacities) {
      <section class="section" aria-labelledby="cap-title">
        <div class="container narrow">
          <h2 id="cap-title">Industrial RO plant capacity options</h2>
          <p>LPH means litres of treated water per hour. Raw water TDS suitability, feed water requirements, membrane and pump details, power and installation requirements depend on your project and are confirmed in the quotation.</p>
          <div class="table-wrap">
            <table class="table">
              <thead><tr><th scope="col">Capacity</th><th scope="col">Typical applications</th><th scope="col">Quotation</th></tr></thead>
              <tbody>
                @for (c of page.capacities; track c.capacity) {
                  <tr><th scope="row">{{ c.capacity }}</th><td>{{ c.note }}</td><td><a routerLink="/contact">Request quotation</a></td></tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      </section>
    }
    <section class="section section--alt" aria-labelledby="faq-title">
      <div class="container narrow">
        <h2 id="faq-title">Frequently asked questions</h2>
        <div class="accordion">
          @for (f of page.faqs; track f.q) {
            <details>
              <summary>{{ f.q }}</summary>
              <div class="accordion__body"><p>{{ f.a }}</p></div>
            </details>
          }
        </div>
        <p class="cta"><a appButton routerLink="/contact">{{ page.cta }}</a></p>
      </div>
    </section>
  `,
  styles: `
    .narrow { max-width: 52rem; }
    h2 { font-size: var(--font-size-2xl); }
    .cta { margin: 1.5rem 0 0; }
    .hero-img { max-width: 28rem; margin: 2rem auto 0; background: var(--color-surface); border: 1px solid var(--color-border); }
  `,
})
export class LandingPage {
  private readonly key = inject(ActivatedRoute).snapshot.data['key'] as LandingKey;
  protected readonly page = LANDINGS[this.key];
  protected readonly breadcrumbs = crumbs({ label: this.page.name });

  constructor() {
    const meta = PAGES[this.key];
    inject(SeoService).setPage({
      title: meta.title,
      description: meta.description,
      path: meta.path,
      breadcrumbs: this.breadcrumbs,
      jsonLd: [webPageSchema('WebPage', meta.title, meta.description, meta.path), faqSchema(this.page.faqs)],
    });
  }
}
