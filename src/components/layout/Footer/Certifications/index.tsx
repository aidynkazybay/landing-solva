// libraries
import type { FC } from 'react';
// components
import FooterCertificationsItem from 'components/layout/Footer/Certifications/Item';
// constants
import { CERTIFICATIONS } from 'constants/certifications';
// types
import type { CertificationType } from 'types/certification';

type FooterCertificationsProps = {};

const FooterCertifications: FC<FooterCertificationsProps> = () => (
  <div className="footer-certifications">
    {CERTIFICATIONS.map((certification: CertificationType) => (
      <FooterCertificationsItem
        key={certification.id}
        item={certification}
      />
    ))}
  </div>
);

export default FooterCertifications;
