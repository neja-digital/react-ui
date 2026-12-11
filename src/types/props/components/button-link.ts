import type { ElementType } from 'react';
import type { TNJColor } from '../../theme';
import type { INJProps, TNJPolymorphicProps } from '../shared';

export interface INJButtonLinkOwnProps extends INJProps {
  children: React.ReactNode
  njColor?: TNJColor
}

// A plain <a> must have an href (a link without one is not focusable and not a link for assistive tech).
// With `as` (e.g. a router Link) the rendered component's own required props apply instead, e.g. `to`.
// `role` is left out on purpose: a link styled as a button is still a link.
export type TNJButtonLinkProps<T extends ElementType = 'a'> =
  Omit<TNJPolymorphicProps<T, INJButtonLinkOwnProps>, 'role'>
  & (T extends 'a' ? { href: string } : object);
