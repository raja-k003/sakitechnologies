/** A titled block of body copy on a product or landing page. */
export interface ContentSection {
  title: string;
  text?: string[];
  list?: string[];
  /** Render the list as numbered steps. */
  ordered?: boolean;
  link?: { label: string; path: string };
}
