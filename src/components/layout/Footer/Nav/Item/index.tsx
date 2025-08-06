// libraries
import type { FC } from 'react';
// components
import { Link } from 'react-router-dom';
// types
import type { FooterNavItemType } from 'types/footer';

type FooterNavItemProps = {
  item: FooterNavItemType;
};

const FooterNavItem: FC<FooterNavItemProps> = ({ item }) => {
  const { label, link, visibleMobile } = item;

  const classList = ['footer-nav-item'];

  if (visibleMobile === true) {
    classList.push('visible-mobile');
  }

  if (visibleMobile === false) {
    classList.push('hidden-mobile');
  }

  return (
    <li className={classList.join(' ')}>
      <Link className="footer-nav-link" to={link}>
        {label}
      </Link>
    </li>
  );
};

export default FooterNavItem;
