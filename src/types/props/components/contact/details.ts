import type { INJComponentSlot } from '../../shared';

export interface INJContactInfo {
  title?: string
  address?: string
  email?: string
  phone?: string
}

export type TNJContactInfo = React.ReactNode | INJContactInfo;

export interface INJOpeningHours {
  /** Day or day range as displayed, e.g. `Mon - Fri`. */
  days: string
  /** `HH:mm`. Leave `opens`/`closes` out for a closed day. */
  opens?: string
  closes?: string
}

export interface INJContactHours {
  title?: string
  hours: INJOpeningHours[]
}

export type TNJContactHours = React.ReactNode | INJContactHours;

/** Visible labels of the data mode, so sites in any language can use it. English defaults. */
export interface INJContactLabels {
  address: string
  email: string
  phone: string
  closed: string
}

export interface INJContactDetailsProps {
  className?: string
  njInfo: TNJContactInfo
  njOpeningHours?: TNJContactHours
  njLabels?: Partial<INJContactLabels>
}

export type TNJContactDetailsProps = INJComponentSlot | INJContactDetailsProps;
