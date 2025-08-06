// libraries
import type { FC } from 'react';
// components
import ContactsItem from 'components/shared/Contacts/Item';
// constants
import { CONTACTS } from 'constants/contacts';

type ContactsProps = {
  className?: string;
};

const Contacts: FC<ContactsProps> = ({ className = '' }) => (
  <div className={`contacts ${className}`}>
    {CONTACTS.map((contact) => (
      <ContactsItem key={contact.id} item={contact} />
    ))}
  </div>
);

export default Contacts;
