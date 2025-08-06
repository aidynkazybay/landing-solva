// libraries
import type { FC } from 'react';
// components
import SocialsItem from 'components/shared/Socials/Item';
// constants
import { SOCIALS } from 'constants/socials';
// types
import type { SocialType } from 'types/social';

type SocialsProps = {
  className?: string;
};

const Socials: FC<SocialsProps> = ({ className = '' }) => (
  <div className={`socials ${className}`}>
    {SOCIALS.map((item: SocialType) => (
      <SocialsItem key={item.id} item={item} />
    ))}
  </div>
);

export default Socials;
