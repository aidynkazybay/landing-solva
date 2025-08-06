// libraries
import type { FC } from 'react';
// components
import AppBanner from 'components/AppBanner';
import Awards from 'components/Awards';
import Hero from 'components/Hero';
import Loan from 'components/Loan';
import PaymentBanner from 'components/PaymentBanner';
import Products from 'components/Products';

type HomeProps = {};

const Home: FC<HomeProps> = () => (
  <>
    <Hero />
    <Products />
    <Loan />
    <AppBanner />
    <Awards />
    <PaymentBanner />
  </>
);

export default Home;
