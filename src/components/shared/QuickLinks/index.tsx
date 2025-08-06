// libraries
import type { FC } from 'react';
// components
import QuickLinksItem from 'components/shared/QuickLinks/Item';
// types
import type { QuickLinkType } from 'types/nav';

type QuickLinksProps = {
  links: QuickLinkType[];
  className?: string;
};

const QuickLinks: FC<QuickLinksProps> = ({ links, className = '' }) => (
  <div className={`quick-links ${className}`}>
    {links.map((link: QuickLinkType) => (
      <QuickLinksItem key={link.id} item={link} />
    ))}
  </div>
);

export default QuickLinks;
