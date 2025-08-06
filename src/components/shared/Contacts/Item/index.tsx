// libraries
import type { FC } from 'react';
// types
import type { ContactType } from 'types/contacts';

type ContactsItemProps = {
  item: ContactType;
};

const ContactsItem: FC<ContactsItemProps> = ({
  item: { label, link, Icon },
}) => (
  <div className="contacts-item">
    <a className="contacts-link" href={link}>
      <Icon className="contacts-icon" />
      {label}
    </a>
  </div>
);

export default ContactsItem;
