// libraries
import type { FC } from 'react';

type FooterCopyrightProps = {};

const FooterCopyright: FC<FooterCopyrightProps> = () => (
  <p className="footer-copyright">
    АО «МФО ОнлайнКазФинанс», Лицензия на осуществление
    микрофинансовой деятельности № 02.21.0004.М. от 06.03.2023 года,
    выдана Управлением региональных представителей в городе Алматы
    Агентства Республики Казахстан по регулированию и развитию
    финансового рынка.
  </p>
);

export default FooterCopyright;
