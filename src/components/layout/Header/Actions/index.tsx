// libraries
import type { FC } from 'react';
// components
import HeaderActionsLink from 'components/layout/Header/Actions/Link';
import Button from 'components/shared/Button';
import LanguageSwitcher from 'components/shared/LanguageSwitcher';

type HeaderActionsProps = {};

const HeaderActions: FC<HeaderActionsProps> = () => (
  <div className="header-actions">
    <HeaderActionsLink />
    <LanguageSwitcher className="header-actions-language-switcher" language="kz" />
    <Button className="header-actions-button">
      Войти
    </Button>
  </div>
);

export default HeaderActions;
