// libraries
import type { FC } from 'react';
// components
import AppDownload from 'components/shared/AppDownload';
import ContactInfo from 'components/shared/ContactInfo';
import Contacts from 'components/shared/Contacts';
import LanguageSwitcher from 'components/shared/LanguageSwitcher';
import Socials from 'components/shared/Socials';

type HeaderMenuBottomProps = {};

const HeaderMenuBottom: FC<HeaderMenuBottomProps> = () => (
  <div className="menu-bottom">
    <div className="menu-bottom-row">
      <ContactInfo className="menu-contact-info" />
      <LanguageSwitcher
        className="menu-language-switcher"
        language="ru"
      />
    </div>
    <div className="divider" />
    <Contacts className="menu-contacts" />
    <div className="menu-external-links">
      <AppDownload className="menu-app-download" />
      <Socials className="menu-socials" />
    </div>
  </div>
);

export default HeaderMenuBottom;
