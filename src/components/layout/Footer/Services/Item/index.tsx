// libraries
import type { FC } from 'react';
// components
import { Link } from 'react-router-dom';
// types
import type { FooterServiceType } from 'types/footer';

type FooterServicesItemProps = {
  item: FooterServiceType;
};

const FooterServicesItem: FC<FooterServicesItemProps> = ({ item }) => {
  const { label, link } = item;

  return (
    <li className="footer-services-item">
      <Link className="footer-services-link" to={link}>
        {label}
      </Link>
    </li>
  );
};

export default FooterServicesItem;
