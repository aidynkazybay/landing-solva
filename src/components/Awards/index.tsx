// libraries
import type { FC } from 'react';
// components
import AwardsItem from 'components/Awards/Item';
// constants
import { AWARDS } from 'constants/awards';

type AwardsProps = {};

const Awards: FC<AwardsProps> = () => (
  <section className="awards section">
    <div className="awards-inner">
      <h2 className="awards-title">
        Наши награды
      </h2>
      <div className="awards-list">
        {AWARDS.map(({ id, ...rest }) => (
          <AwardsItem key={id} {...rest} />
        ))}
      </div>
    </div>
  </section>
);

export default Awards;
