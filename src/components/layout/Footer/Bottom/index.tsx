// libraries
import type { FC } from 'react';
// components
import FooterCertifications from 'components/layout/Footer/Certifications';
import FooterCopyright from 'components/layout/Footer/Copyright';
import FooterNav from 'components/layout/Footer/Nav';
import FooterServices from 'components/layout/Footer/Services';
import AppDownload from 'components/shared/AppDownload';
// constants
import {
  BUSINESS_SERVICES,
  INDIVIDUALS_SERVICES,
} from 'constants/footer_services';

type FooterBottomProps = {};

const FooterBottom: FC<FooterBottomProps> = () => (
  <section className="footer-bottom">
    <FooterServices services={INDIVIDUALS_SERVICES} title="Частным лицам" />
    <FooterServices services={BUSINESS_SERVICES} title="Для бизнеса" />
    <div className="footer-extras">
      <AppDownload className="footer-app-download" />
      <FooterCertifications />
    </div>
    <FooterNav />
    <FooterCopyright />
  </section>
);

export default FooterBottom;
