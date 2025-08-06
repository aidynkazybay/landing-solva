// libraries
import type { FC } from 'react';
// types
import type { AppDownloadType } from 'types/appDownload';

type AppDownloadItemProps = {
  item: AppDownloadType;
};

const AppDownloadItem: FC<AppDownloadItemProps> = ({ item }) => {
  const { img, label, link } = item;

  return (
    <div className="app-download-item">
      <a
        className="app-download-link"
        href={link}
        rel="noopener noreferrer"
        target="_blank"
      >
        <img
          alt={label}
          className="app-download-img"
          loading="lazy"
          src={img}
        />
      </a>
    </div>
  );
};

export default AppDownloadItem;
