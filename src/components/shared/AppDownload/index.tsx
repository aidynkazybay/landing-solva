// libraries
import type { FC } from 'react';
// components
import AppDownloadItem from 'components/shared/AppDownload/Item';
// constants
import { APP_DOWNLOADS } from 'constants/app_downloads';
// types
import type { AppDownloadType } from 'types/appDownload';

type AppDownloadProps = {
  className?: string;
};

const AppDownload: FC<AppDownloadProps> = ({ className = '' }) => (
  <div className={`app-download ${className}`}>
    {APP_DOWNLOADS.map((item: AppDownloadType) => (
      <AppDownloadItem key={item.id} item={item} />
    ))}
  </div>
);

export default AppDownload;
