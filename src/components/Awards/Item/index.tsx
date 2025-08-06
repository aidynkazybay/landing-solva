// libraries
import type { FC } from 'react';

type AwardsItemProps = {
  title: string;
  text: string;
  img?: string;
};

const AwardsItem: FC<AwardsItemProps> = ({ title, text, img }) => (
  <div className="awards-item">
    <article className="award-card">
      <div className="award-card-img-wrapper">
        <img
          alt={title}
          className="award-card-img"
          loading="lazy"
          src={img}
        />
      </div>
      <p className="award-card-text">
        {text}
      </p>
    </article>
  </div>
);

export default AwardsItem;
