// static
import amfokImg from 'assets/images/awards/amfok.png';
import gerbImg from 'assets/images/awards/gerb.png';
import visaAwardImg from 'assets/images/awards/visa_award.png';
// types
import type { AwardType } from 'types/award';

export const AWARDS: AwardType[] = [
  {
    id: 'award1',
    title: 'amfok',
    text: 'Являемся активным участником Ассоциации микрофинансовых организаций Казахстана (АМФОК)',
    img: amfokImg,
  },
  {
    id: 'award2',
    title: 'gerb',
    text: 'Работаем по лицензии АРРФР № 02.21.0004.М. от 06.03.2023 г. на осуществление микрофинансовой деятельности',
    img: gerbImg,
  },
  {
    id: 'award3',
    title: 'visa',
    text: 'Компания Solva отмечена наградой Visa за первый карточный продукт, выпущенный МФО',
    img: visaAwardImg,
  },
];
