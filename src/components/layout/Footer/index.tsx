// libraries
import type { FC } from 'react';
// components
import FooterBottom from 'components/layout/Footer/Bottom';
import FooterTop from 'components/layout/Footer/Top';

type FooterProps = {};

const Footer: FC<FooterProps> = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-inner">
        <FooterTop />
        <FooterBottom />
      </div>
    </div>
  </footer>
);

export default Footer;
