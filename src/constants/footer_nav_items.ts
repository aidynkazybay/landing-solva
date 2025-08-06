// constants
import { ROUTES } from 'constants/routes';
// types
import type { FooterNavItemType } from 'types/footer';

export const FOOTER_NAV_ITEMS: FooterNavItemType[] = [
  {
    id: 'footerNavItem1',
    label: 'О нас',
    link: ROUTES.ABOUT,
  },
  {
    id: 'footerNavItem2',
    label: 'Документы',
    link: ROUTES.DOCS,
  },
  {
    id: 'footerNavItem3',
    label: 'Частным лицам',
    link: ROUTES.INDIVIDUALS,
  },
  {
    id: 'footerNavItem4',
    label: 'Бизнесу',
    link: ROUTES.BUSINESS,
  },
  {
    id: 'footerNavItem5',
    label: 'Помощь',
    link: ROUTES.HELP,
  },
  {
    id: 'footerNavItem6',
    label: 'Наш вклад в общество',
    link: ROUTES.CONTRIBUTION,
  },
  {
    id: 'footerNavItem7',
    label: 'Блог. Для дела',
    link: ROUTES.DELO,
    visibleMobile: true,
  },
  {
    id: 'footerNavItem8',
    label: 'Женское дело',
    link: `${ROUTES.DELO}/${ROUTES.WOMEN_IN_BUSINESS}`,
    visibleMobile: false,
  },
  {
    id: 'footerNavItem9',
    label: 'Инвесторам',
    link: ROUTES.INVESTORS,
  },
  {
    id: 'footerNavItem10',
    label: 'Карта сайта',
    link: ROUTES.SITE_MAP,
  },
  {
    id: 'footerNavItem11',
    label: 'Новости',
    link: ROUTES.NEWS,
  },
  {
    id: 'footerNavItem12',
    label: 'Финансовая грамотность',
    link: `${ROUTES.DELO}/${ROUTES.MEETINGS}`,
  },
  {
    id: 'footerNavItem13',
    label: 'Контакты',
    link: `${ROUTES.HELP}/${ROUTES.CONTACTS}`,
  },
];
