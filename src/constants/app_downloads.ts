// static
import appStoreImg from 'assets/images/apps/app_store.png';
import appStoreDarkImg from 'assets/images/apps/app_store_dark.png';
import googlePlayImg from 'assets/images/apps/google_play.png';
import googlePlayDarkImg from 'assets/images/apps/google_play_dark.png';
// types
import type { AppDownloadType } from 'types/appDownload';

export const APP_DOWNLOADS: AppDownloadType[] = [
  {
    id: 'app1',
    link: '/',
    label: 'Скачать в Google Play',
    img: googlePlayDarkImg,
  },
  {
    id: 'app2',
    link: '/',
    label: 'Скачать в App Store',
    img: appStoreDarkImg,
  },
];

export const APP_BANNER_DOWNLOADS: AppDownloadType[] = [
  {
    id: 'appbanner1',
    link: '/',
    label: 'Скачать в Google Play',
    img: googlePlayImg,
  },
  {
    id: 'appbanner2',
    link: '/',
    label: 'Скачать в App Store',
    img: appStoreImg,
  },
];
