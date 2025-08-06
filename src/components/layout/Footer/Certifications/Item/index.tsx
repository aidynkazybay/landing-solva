// libraries
import type { FC } from 'react';
// types
import type { CertificationType } from 'types/certification';

type FooterCertificationsItemProps = {
  item: CertificationType;
};

const FooterCertificationsItem: FC<FooterCertificationsItemProps> = ({
  item: { label, img },
}) => (
  <div className="footer-certification">
    <img
      alt={label}
      className="footer-certification-image"
      loading="lazy"
      src={img}
    />
  </div>
);

export default FooterCertificationsItem;
