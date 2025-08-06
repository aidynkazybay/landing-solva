// libraries
import type { FC } from 'react';
// components
import { Link } from 'react-router-dom';
import NavSubmenu from 'components/shared/Nav/Submenu';
// types
import type { NavItemType } from 'types/nav';

type NavItemProps = {
  item: NavItemType;
};

const NavItem: FC<NavItemProps> = ({ item }) => {
  const {
    label, link, submenu, visibleMobile,
  } = item;

  return (
    <li className={visibleMobile ? 'nav-item visible-mobile' : 'nav-item'}>
      <Link className="nav-link" to={link}>
        {label}
        {submenu && <span className="nav-arrow" />}
      </Link>
      {submenu && <NavSubmenu submenu={submenu} />}
    </li>
  );
};

export default NavItem;
