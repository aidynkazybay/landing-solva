// libraries
import type { FC } from 'react';
// components
import { Link } from 'react-router-dom';
// constants
import { ROUTES } from 'constants/routes';
// static
import LocationIcon from 'assets/icons/location_pin.svg?react';

type HeaderActionsLinkProps = {};

const HeaderActionsLink: FC<HeaderActionsLinkProps> = () => (
  <Link className="header-actions-link" to={ROUTES.SITE_MAP}>
    <LocationIcon className="header-actions-link-icon" />
    Карта отделений
  </Link>
);

export default HeaderActionsLink;
