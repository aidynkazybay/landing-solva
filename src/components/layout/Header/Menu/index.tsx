// libraries
import type { FC } from 'react';
// components
import HeaderMenuBottom from 'components/layout/Header/Menu/Bottom';
import Nav from 'components/shared/Nav';
import QuickLinks from 'components/shared/QuickLinks';
// constants
import { QUICK_LINKS_MENU } from 'constants/quick_links';

type HeaderMenuProps = {
  isActive: boolean;
};

const HeaderMenu: FC<HeaderMenuProps> = ({ isActive }) => (
  <div className={`menu ${isActive ? 'active' : ''}`}>
    <Nav />
    <QuickLinks
      className="menu-quick-links"
      links={QUICK_LINKS_MENU}
    />
    <HeaderMenuBottom />
  </div>
);

export default HeaderMenu;
