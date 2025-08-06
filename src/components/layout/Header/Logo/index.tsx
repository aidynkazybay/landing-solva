// libraries
import type { FC } from 'react';
// components
import { Link } from 'react-router-dom';
// constants
import { ROUTES } from 'constants/routes';
// static
import LogoIcon from 'assets/icons/logo.svg?react';

type HeaderLogoProps = {};

const HeaderLogo: FC<HeaderLogoProps> = () => (
  <Link className="header-logo" to={ROUTES.HOME}>
    <LogoIcon className="header-logo-icon" />
  </Link>
);

export default HeaderLogo;
