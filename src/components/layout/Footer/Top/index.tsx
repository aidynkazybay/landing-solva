// libraries
import type { FC } from 'react';
// components
import ContactInfo from 'components/shared/ContactInfo';
import Socials from 'components/shared/Socials';

type FooterTopProps = {};

const FooterTop: FC<FooterTopProps> = () => (
  <section className="footer-top">
    <Socials className="footer-socials" />
    <ContactInfo className="footer-contact-info" />
  </section>
);

export default FooterTop;
