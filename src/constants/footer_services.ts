// constants
import { ROUTES } from 'constants/routes';
// types
import type { FooterServiceType } from 'types/footer';

export const INDIVIDUALS_SERVICES: FooterServiceType[] = [
  {
    id: 'individualsService1',
    label: 'Карта Solva Lite',
    link: ROUTES.INDIVIDUALS_TYPE('card-solva-lite'),
  },
  {
    id: 'individualsService2',
    label: 'Микрокредит онлайн',
    link: ROUTES.INDIVIDUALS_TYPE('microloan-online'),
  },
  {
    id: 'individualsService3',
    label: 'Рефинансирование кредитов',
    link: ROUTES.INDIVIDUALS_TYPE('refinancing'),
  },
];

export const BUSINESS_SERVICES: FooterServiceType[] = [
  {
    id: 'businessService1',
    label: 'Для малого бизнеса',
    link: ROUTES.BUSINESS_TYPE('small-businesses'),
  },
  {
    id: 'businessService2',
    label: 'Для самозанятых',
    link: ROUTES.BUSINESS_TYPE('self-employed'),
  },
  {
    id: 'businessService3',
    label: 'Микрокредит для ТОО',
    link: ROUTES.BUSINESS_TYPE('microloan-too'),
  },
  {
    id: 'businessService4',
    label: 'Факторинг',
    link: ROUTES.BUSINESS_TYPE('factoring'),
  },
];
