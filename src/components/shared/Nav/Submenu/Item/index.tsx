// libraries
import type { FC } from 'react';
// components
import { Link } from 'react-router-dom';
// types
import type { SubmenuItemType } from 'types/nav';

type NavSubmenuItemProps = {
  item: SubmenuItemType;
};

const NavSubmenuItem: FC<NavSubmenuItemProps> = ({ item }) => {
  const { label, link, Icon } = item;

  return (
    <li className="nav-submenu-item">
      <Link className="nav-submenu-link" to={link}>
        {Icon && <Icon className="nav-submenu-icon" />}
        {label}
      </Link>
    </li>
  );
};

export default NavSubmenuItem;
