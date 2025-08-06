// libraries
import type { FC } from 'react';
// components
import NavItem from 'components/shared/Nav/Item';
// constants
import { NAV_ITEMS } from 'constants/nav';

type NavProps = {};

const Nav: FC<NavProps> = () => (
  <nav className="nav">
    <ul className="nav-list">
      {NAV_ITEMS.map((item) => (
        <NavItem key={item.id} item={item} />
      ))}
    </ul>
  </nav>
);

export default Nav;
