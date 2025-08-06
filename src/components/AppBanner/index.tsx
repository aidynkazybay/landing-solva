// libraries
import type { FC } from 'react';
// components
import AppBannerDownloadItem from 'components/AppBanner/DownloadItem';
import { APP_BANNER_DOWNLOADS } from 'constants/app_downloads';
// types
import type { AppDownloadType } from 'types/appDownload';

type AppBannerProps = {};

const AppBanner: FC<AppBannerProps> = () => (
  <section className="app-banner section">
    <div className="app-banner-inner">
      <div className="app-banner-content">
        <h2 className="app-banner-title">
          Мобильное
          <br />
          приложение Solva
        </h2>
        <p className="app-banner-text">
          Простой способ подать заявку на микрокредит и погашать платежи
          – в вашем смартфоне
        </p>
        <ul className="app-banner-list">
          {APP_BANNER_DOWNLOADS.map((item: AppDownloadType) => (
            <AppBannerDownloadItem key={item.id} item={item} />
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default AppBanner;
