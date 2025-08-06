// libraries
import type { FC } from 'react';
// types
import type { SocialType } from 'types/social';

type SocialsItemProps = {
  item: SocialType;
};

const SocialsItem: FC<SocialsItemProps> = ({ item }) => {
  const { link, Icon } = item;

  return (
    <div className="socials-item">
      <a
        className="socials-link"
        href={link}
        rel="noopener noreferrer"
        target="_blank"
      >
        <Icon className="socials-icon" />
      </a>
    </div>
  );
};

export default SocialsItem;
