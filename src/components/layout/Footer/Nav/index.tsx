// libraries
import type { FC } from 'react';
// components
import FooterNavItem from 'components/layout/Footer/Nav/Item';
// constants
import { FOOTER_NAV_ITEMS } from 'constants/footer_nav_items';

type FooterNavProps = {};

const FooterNav: FC<FooterNavProps> = () => (
  <div className="footer-nav">
    <ul className="footer-nav-list">
      {FOOTER_NAV_ITEMS.map((item) => (
        <FooterNavItem key={item.id} item={item} />
      ))}
    </ul>
  </div>
);

export default FooterNav;
