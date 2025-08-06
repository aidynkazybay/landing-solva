// libraries
import type { FC } from 'react';
// components
import FooterServicesItem from 'components/layout/Footer/Services/Item';
// types
import type { FooterServiceType } from 'types/footer';

type FooterServicesProps = {
  title: string;
  services: FooterServiceType[];
};

const FooterServices: FC<FooterServicesProps> = ({
  title,
  services,
}) => (
  <div className="footer-services">
    <h3 className="footer-services-title">
      {title}
    </h3>
    <ul className="footer-services-list">
      {services.map((service) => (
        <FooterServicesItem
          key={service.id}
          item={service}
        />
      ))}
    </ul>
  </div>
);

export default FooterServices;
