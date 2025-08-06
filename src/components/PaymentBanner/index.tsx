// libraries
import type { FC } from 'react';
// components
import PaymentBannerContent from 'components/PaymentBanner/Content';

type PaymentBannerProps = {};

const PaymentBanner: FC<PaymentBannerProps> = () => (
  <section className="payment-banner section">
    <div className="payment-banner-inner">
      <PaymentBannerContent />
      <div className="payment-banner-img" role="img" />
    </div>
  </section>
);

export default PaymentBanner;
