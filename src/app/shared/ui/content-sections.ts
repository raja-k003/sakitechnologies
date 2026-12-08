import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentSection } from '../../core/data/sections';

/** Renders a page's body sections as alternating H2 blocks. */
@Component({
  selector: 'app-content-sections',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @for (s of sections(); track s.title; let odd = $odd) {
      <section class="section" [class.section--alt]="odd">
        <div class="container body">
          <h2>{{ s.title }}</h2>
          @for (p of s.text; track $index) {
            <p>{{ p }}</p>
          }
          @if (s.list) {
            @if (s.ordered) {
              <ol>
                @for (item of s.list; track item) { <li>{{ item }}</li> }
              </ol>
            } @else {
              <ul class="check-list">
                @for (item of s.list; track item) { <li>{{ item }}</li> }
              </ul>
            }
          }
          @if (s.link) {
            <p><a [routerLink]="s.link.path">{{ s.link.label }}</a></p>
          }
        </div>
      </section>
    }
  `,
  styles: `
    .body { max-width: 52rem; }
    h2 { font-size: var(--font-size-2xl); }
    ol { display: grid; gap: .5rem; padding-left: 1.25rem; }
  `,
})
export class ContentSections {
  readonly sections = input.required<ContentSection[]>();
}
