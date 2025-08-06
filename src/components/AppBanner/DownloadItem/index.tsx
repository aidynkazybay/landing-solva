// libraries
import type { FC } from 'react';
// types
import type { AppDownloadType } from 'types/appDownload';

type AppBannerDownloadItemProps = {
  item: AppDownloadType;
};

const AppBannerDownloadItem: FC<AppBannerDownloadItemProps> = ({ item }) => {
  const { label, link, img } = item;

  return (
    <li className="app-banner-list-item">
      <a
        className="app-banner-list-link"
        href={link}
        rel="noopener noreferrer"
        target="_blank"
      >
        <img
          alt={label}
          className="app-banner-list-image"
          loading="lazy"
          src={img}
        />
      </a>
    </li>
  );
};

export default AppBannerDownloadItem;
