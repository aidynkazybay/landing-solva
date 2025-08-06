// constants
import { ROUTES } from 'constants/routes';
// static
import CardIcon from 'assets/icons/credit_card.svg?react';
// types
import type { NavItemType } from 'types/nav';

export const NAV_ITEMS: NavItemType[] = [
  {
    id: 'nav1',
    label: 'Частным лицам',
    link: ROUTES.INDIVIDUALS,
    submenu: {
      type: 'list',
      items: [
        {
          id: 'nav1submenu1',
          label: 'Solva Карта',
          link: ROUTES.INDIVIDUALS_TYPE('card-solva-lite'),
          Icon: CardIcon,
        },
        {
          id: 'nav1submenu2',
          label: 'Рефинансирование кредита',
          link: ROUTES.INDIVIDUALS_TYPE('refinancing'),
        },
        {
          id: 'nav1submenu3',
          label: 'Микрокредит онлайн',
          link: ROUTES.INDIVIDUALS_TYPE('microloan-online'),
        },
      ],
    },
  },
  {
    id: 'nav2',
    label: 'Бизнесу',
    link: ROUTES.BUSINESS,
    submenu: {
      type: 'columns',
      columns: [
        {
          id: 'nav2column1',
          title: 'Для ИП и самозанятых',
          items: [
            {
              id: 'nav2column1submenu1',
              label: 'Микрокредит для ИП',
              link: ROUTES.BUSINESS_TYPE('microloan-ip'),
            },
            {
              id: 'nav2column1submenu2',
              label: 'Микрокредит для самозанятых',
              link: ROUTES.BUSINESS_TYPE('microloan-self-employed'),
            },
            {
              id: 'nav2column1submenu3',
              label: 'Микрокредит на товары',
              link: ROUTES.BUSINESS_TYPE('microloan-products'),
            },
          ],
        },
        {
          id: 'nav2column2',
          title: 'Для ТОО',
          items: [
            {
              id: 'nav2column2submenu1',
              label: 'Микрокредит для ТОО',
              link: ROUTES.BUSINESS_TYPE('microloan-too'),
            },
            {
              id: 'nav2column2submenu2',
              label: 'Факторинг',
              link: ROUTES.BUSINESS_TYPE('factoring'),
            },
          ],
        },
      ],
    },
  },
  {
    id: 'nav3',
    label: 'Инвесторам',
    link: ROUTES.INVESTORS,
  },
  {
    id: 'nav4',
    label: 'Блог. Для дела',
    link: ROUTES.DELO,
    visibleMobile: true,
    submenu: {
      type: 'list',
      items: [
        {
          id: 'nav4submenu1',
          label: 'Женское дело',
          link: `${ROUTES.DELO}/${ROUTES.WOMEN_IN_BUSINESS}`,
        },
        {
          id: 'nav4submenu2',
          label: 'Финансовая грамотность',
          link: `${ROUTES.DELO}/${ROUTES.MEETINGS}`,
        },
      ],
    },
  },
];
