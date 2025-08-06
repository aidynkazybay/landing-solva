// static
import FacebookIcon from 'assets/icons/socials/facebook.svg?react';
import InstagramIcon from 'assets/icons/socials/instagram.svg?react';
import LinkedinIcon from 'assets/icons/socials/linkedin.svg?react';
import TelegramIcon from 'assets/icons/socials/telegram.svg?react';
// types
import type { SocialType } from 'types/social';

export const SOCIALS: SocialType[] = [
  {
    id: 'social1',
    link: '/',
    Icon: InstagramIcon,
  },
  {
    id: 'social2',
    link: '/',
    Icon: FacebookIcon,
  },
  {
    id: 'social3',
    link: '/',
    Icon: LinkedinIcon,
  },
  {
    id: 'social4',
    link: '/',
    Icon: TelegramIcon,
  },
];
