// libraries
import type { FC } from 'react';

type ContactInfoProps = {
  className?: string;
};

const ContactInfo: FC<ContactInfoProps> = ({ className = '' }) => (
  <div className={`contact-info ${className}`}>
    <a className="contact-info-phone" href="tel:+77010063535">
      +7 701 006 35 35
    </a>
    <span className="contact-info-hours">
      с 9:00 до 20:00
    </span>
  </div>
);

export default ContactInfo;
