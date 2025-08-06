// libraries
import { type FC, useEffect, useState } from 'react';
// components
import HeaderActions from 'components/layout/Header/Actions';
import HeaderLogo from 'components/layout/Header/Logo';
import HeaderMenu from 'components/layout/Header/Menu';
import Burger from 'components/shared/Burger';

type HeaderProps = {};

const Header: FC<HeaderProps> = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => setIsOpen((prev) => !prev);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'auto';
  }, [isOpen]);

  return (
    <header className="header">
      <div className="container">
        <div className="header-inner">
          <HeaderLogo />
          <Burger isActive={isOpen} onClick={handleToggle} />
          <HeaderMenu isActive={isOpen} />
          <HeaderActions />
        </div>
      </div>
    </header>
  );
};

export default Header;
