import type { INJContactInfo, INJOpeningHours } from './props/components/contact/details';

/**
 * Site-wide settings of one client site: brand, SEO defaults, contact details. Each site fills it in its own
 * config file (e.g. `src/config/site.config.ts`). Fields only some businesses have are optional.
 */
export interface INJSiteConfig {
  brand: {
    name: string
    tagline?: string
  }
  seo: {
    /** Production origin without trailing slash, e.g. `https://example.com`. Used for canonical/OG URLs. */
    siteUrl: string
    /** `<html lang>` */
    lang: string
    /** Title of the home page and of pages without their own title. */
    defaultTitle: string
    /** Page titles: `%s` is replaced by the page title, e.g. `%s | Brand`. */
    titleTemplate: string
    description: string
    /** Default social preview image (path or URL), 1200x630. */
    ogImage?: string
  }
  contact: Omit<INJContactInfo, 'title'>
  openingHours?: INJOpeningHours[]
  socials?: INJSocialLink[]
  map?: {
    embedUrl: string
    /** Accessible name of the map iframe. */
    title: string
  }
}

export interface INJSocialLink {
  /** Accessible name, e.g. `Instagram`. */
  label: string
  url: string
}
