// libraries
import type { FC } from 'react';
// components
import Contacts from 'components/shared/Contacts';
import NavSubmenuItem from 'components/shared/Nav/Submenu/Item';
import QuickLinks from 'components/shared/QuickLinks';
// constants
import { QUICK_LINKS_NAV } from 'constants/quick_links';
// types
import type {
  ColumnSubmenuType,
  SubmenuItemType,
  SubmenuType,
} from 'types/nav';

type NavSubmenuProps = {
  submenu: SubmenuType;
};

const NavSubmenu: FC<NavSubmenuProps> = ({ submenu }) => (
  <div className="nav-submenu">
    <div className="nav-submenu-content">
      {submenu.type === 'list' && (
        <ul className="nav-submenu-list list">
          {submenu.items.map((item: SubmenuItemType) => (
            <NavSubmenuItem key={item.id} item={item} />
          ))}
        </ul>
      )}
      {submenu.type === 'columns' && (
        <div className="nav-submenu-columns">
          {submenu.columns.map((column: ColumnSubmenuType) => (
            <div key={column.id} className="nav-submenu-column">
              <h5 className="nav-submenu-title">{column.title}</h5>
              <ul className="nav-submenu-list columns">
                {column.items.map((item: SubmenuItemType) => (
                  <NavSubmenuItem key={item.id} item={item} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
      <Contacts className="nav-contacts" />
    </div>
    <QuickLinks className="nav-quick-links" links={QUICK_LINKS_NAV} />
  </div>
);

export default NavSubmenu;
