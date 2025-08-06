// types
import type { ProductType } from 'types/product';

export const PRODUCTS: ProductType[] = [
  {
    id: 'product1',
    title: 'Микрокредит для ИП',
    text: 'без залога, на срок до 36 месяцев – малому бизнесу',
    highlight: 'До 4 000 000 ₸,',
  },
  {
    id: 'product2',
    title: 'Микрокредит на любые цели',
    text: 'на срок до 36 месяцев – частным лицам',
    highlight: 'До 4 000 000 ₸',
  },
  {
    id: 'product3',
    title: 'Микрокредит для самозанятых',
    text: 'без залога, на срок до 36 месяцев – малому бизнесу',
    highlight: 'До 4 000 000 ₸,',
  },
  {
    id: 'product4',
    title: 'Карта Лайт с кэшбэком',
    text: 'До 300 000 ₸ на цифровую карту – частным лицам',
    isCard: true,
  },
];
