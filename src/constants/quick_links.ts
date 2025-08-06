// constants
import { ROUTES } from 'constants/routes';
// static
import BookmarkIcon from 'assets/icons/bookmark.svg?react';
import GenderIcon from 'assets/icons/gender.svg?react';
import GlobeIcon from 'assets/icons/globe.svg?react';
import LocationPinIcon from 'assets/icons/location_pin_alt.svg?react';
import PencilIcon from 'assets/icons/pencil.svg?react';
import PhoneIcon from 'assets/icons/phone.svg?react';
import ThumbnailIcon from 'assets/icons/thumbnail.svg?react';
// types
import type { QuickLinkType } from 'types/nav';

export const QUICK_LINKS_HERO: QuickLinkType[] = [
  {
    id: 'quickLinkHero1',
    label: 'Помощь',
    link: ROUTES.HELP,
    Icon: ThumbnailIcon,
  },
  {
    id: 'quickLinkHero2',
    label: 'Наш вклад в общество',
    link: ROUTES.CONTRIBUTION,
    Icon: GlobeIcon,
  },
  {
    id: 'quickLinkHero3',
    label: 'Новости',
    link: ROUTES.NEWS,
    Icon: BookmarkIcon,
  },
  {
    id: 'quickLinkHero4',
    label: 'Блог. Для дела',
    link: ROUTES.DELO,
    Icon: PencilIcon,
  },
  {
    id: 'quickLinkHero5',
    label: 'Контакты',
    link: `${ROUTES.HELP}/${ROUTES.CONTACTS}`,
    Icon: PhoneIcon,
  },
];

export const QUICK_LINKS_NAV: QuickLinkType[] = [
  {
    id: 'quickLinkNav1',
    label: 'Помощь',
    link: ROUTES.HELP,
    Icon: ThumbnailIcon,
  },
  {
    id: 'quickLinkNav2',
    label: 'Наш вклад в общество',
    link: ROUTES.CONTRIBUTION,
    Icon: GlobeIcon,
  },
  {
    id: 'quickLinkNav3',
    label: 'Портал',
    link: ROUTES.PORTAL,
    Icon: GenderIcon,
  },
  {
    id: 'quickLinkNav4',
    label: 'Новости',
    link: ROUTES.NEWS,
    Icon: BookmarkIcon,
  },
  {
    id: 'quickLinkNav5',
    label: 'Контакты',
    link: `${ROUTES.HELP}/${ROUTES.CONTACTS}`,
    Icon: PhoneIcon,
  },
];

export const QUICK_LINKS_MENU: QuickLinkType[] = [
  {
    id: 'quickLinkMenu1',
    label: 'Помощь',
    link: ROUTES.HELP,
    Icon: ThumbnailIcon,
  },
  {
    id: 'quickLinkMenu2',
    label: 'Новости',
    link: ROUTES.NEWS,
    Icon: BookmarkIcon,
  },
  {
    id: 'quickLinkMenu3',
    label: 'Контакты',
    link: `${ROUTES.HELP}/${ROUTES.CONTACTS}`,
    Icon: PhoneIcon,
  },
  {
    id: 'quickLinkMenu4',
    label: 'Наш вклад в общество',
    link: ROUTES.CONTRIBUTION,
    Icon: GlobeIcon,
  },
  {
    id: 'quickLinkMenu5',
    label: 'Женское дело',
    link: `${ROUTES.DELO}/${ROUTES.WOMEN_IN_BUSINESS}`,
    Icon: GenderIcon,
  },
  {
    id: 'quickLinkMenu6',
    label: 'Карта отделений',
    link: ROUTES.SITE_MAP,
    Icon: LocationPinIcon,
  },
];
