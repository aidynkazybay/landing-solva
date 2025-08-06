// libraries
import type { FC } from 'react';
// components
import HeroBanner from 'components/Hero/Banner';
import QuickLinks from 'components/shared/QuickLinks';
// constants
import { QUICK_LINKS_HERO } from 'constants/quick_links';

type HeroProps = {};

const Hero: FC<HeroProps> = () => (
  <section className="hero section">
    <div className="hero-inner">
      <HeroBanner />
      <QuickLinks
        className="hero-quick-links"
        links={QUICK_LINKS_HERO}
      />
    </div>
  </section>
);

export default Hero;
