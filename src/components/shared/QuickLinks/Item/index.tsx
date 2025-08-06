// libraries
import type { FC } from 'react';
// components
import { Link } from 'react-router-dom';
// types
import type { QuickLinkType } from 'types/nav';

type QuickLinksItemProps = {
  item: QuickLinkType;
};

const QuickLinksItem: FC<QuickLinksItemProps> = ({ item }) => {
  const { label, link, Icon } = item;

  return (
    <div className="quick-links-item">
      <Link className="quick-links-link" to={link}>
        <Icon className="quick-links-icon" />
        {label}
      </Link>
    </div>
  );
};

export default QuickLinksItem;
