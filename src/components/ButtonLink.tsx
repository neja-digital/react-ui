import type { ElementType } from 'react';
import classnames from 'classnames';
import type { TNJButtonLinkProps } from '@/types/props';
import { getColorStyle, getModifierClasses } from '../utils';

const DEFAULT_CLASS_NAME = 'nj-button';

/**
 * Navigation styled as a button: always renders a link, never a <button>. Use NJButton for actions on the page
 * (submit, open, toggle) and NJButtonLink for anything that goes somewhere (a page, a #section, tel:, mailto:).
 * Renders an <a> by default; pass `as` for a router link, e.g. <NJButtonLink as={Link} to="/menu">.
 */
export default function NJButtonLink<T extends ElementType = 'a'>(props: TNJButtonLinkProps<T>) {
  const {
    as, children, className, style, njSize, njTextSize, njVariant, njRounded, njBorder, njColor, ...rest
  } = props as TNJButtonLinkProps<'a'> & { as?: ElementType };
  const Component: ElementType = as ?? 'a';

  const classList = classnames(
    DEFAULT_CLASS_NAME,
    className,
    getModifierClasses({ njSize, njTextSize, njVariant, njRounded, njBorder }),
  );

  return (
    <Component className={classList} style={getColorStyle('--button-color', njColor, style, { onColor: true })} {...rest}>
      {children}
    </Component>
  );
}
