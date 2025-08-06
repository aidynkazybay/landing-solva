// libraries
import type { FC } from 'react';
// components
import Button from 'components/shared/Button';
// constants
import { BUTTON_VARIANTS } from 'constants/button';

type PaymentBannerContentProps = {};

const PaymentBannerContent: FC<PaymentBannerContentProps> = () => (
  <div className="payment-banner-content">
    <h2 className="payment-banner-title">
      Платеж можно
      <br />
      внести прямо на сайте!
    </h2>
    <Button
      className="payment-banner-btn"
      variant={BUTTON_VARIANTS.OUTLINED}
    >
      <span className="hidden-mobile">Оплатить</span>
      <span className="visible-mobile">Получить деньги</span>
    </Button>
  </div>
);

export default PaymentBannerContent;
