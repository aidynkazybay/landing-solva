// static
import PhoneIcon from 'assets/icons/phone_alt.svg?react';
import WhatsappIcon from 'assets/icons/socials/whatsapp.svg?react';
// types
import type { ContactType } from 'types/contacts';

export const CONTACTS: ContactType[] = [
  {
    id: 'contact1',
    label: 'Написать WhatsApp',
    link: '/',
    Icon: WhatsappIcon,
  },
  {
    id: 'contact2',
    label: '+7 701 006-35-35',
    link: '/',
    Icon: PhoneIcon,
  },
];
