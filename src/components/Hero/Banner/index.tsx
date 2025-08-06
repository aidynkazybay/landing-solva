// libraries
import type { FC } from 'react';
import { Link } from 'react-router-dom';
// components
import Button from 'components/shared/Button';
// constants
import { ROUTES } from 'constants/routes';

type HeroBannerProps = {};

const HeroBanner: FC<HeroBannerProps> = () => (
  <div className="hero-banner">
    <div className="hero-banner-inner">
      <h1 className="hero-banner-title">
        Авто по Лайту
      </h1>
      <div className="hero-banner-content">
        <p className="hero-banner-text">
          Пользуйтесь Картой Лайт и выиграйте автомобиль и денежные призы!
        </p>
        <Button className="hero-banner-btn">
          Получить
          {' '}
          <span className="hidden-mobile">карту</span>
          <span className="visible-mobile">деньги!</span>
        </Button>
      </div>
    </div>
    <div className="hero-banner-img" role="img" />
    <Link className="hero-banner-link" to={ROUTES.HOME}>
      читать условия
    </Link>
  </div>
);

export default HeroBanner;
