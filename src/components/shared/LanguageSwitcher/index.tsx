// libraries
import type { FC } from 'react';

type LanguageSwitcherProps = {
  language: 'kz' | 'ru';
  className?: string;
};

const LanguageSwitcher: FC<LanguageSwitcherProps> = ({ language, className = '' }) => (
  <span className={`language-switcher ${className}`}>
    {language}
  </span>
);

export default LanguageSwitcher;
