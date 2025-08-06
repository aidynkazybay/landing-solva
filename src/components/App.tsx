// libraries
import type { FC } from 'react';
// components
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import AppLayout from 'components/layout/AppLayout';
import About from 'components/pages/About';
import Business from 'components/pages/Business';
import BusinessType from 'components/pages/BusinessType';
import Contacts from 'components/pages/Contacts';
import Contribution from 'components/pages/Contribution';
import ContributionType from 'components/pages/ContributionType';
import Delo from 'components/pages/Delo';
import Docs from 'components/pages/Docs';
import Help from 'components/pages/Help';
import Home from 'components/pages/Home';
import Individuals from 'components/pages/Individuals';
import IndividualsType from 'components/pages/IndividualsType';
import Investors from 'components/pages/Investors';
import Meetings from 'components/pages/Meetings';
import News from 'components/pages/News';
import Portal from 'components/pages/Portal';
import SiteMap from 'components/pages/SiteMap';
import WomenInBusiness from 'components/pages/WomenInBusiness';
// constants
import { ROUTES, URL_PARAMS } from 'constants/routes';

export const App: FC = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<AppLayout />} path={ROUTES.ROOT}>
        <Route element={<Home />} index />
        <Route element={<About />} path={ROUTES.ABOUT} />
        <Route element={<Docs />} path={ROUTES.DOCS} />
        <Route element={<Portal />} path={ROUTES.PORTAL} />
        <Route element={<News />} path={ROUTES.NEWS} />
        <Route element={<SiteMap />} path={ROUTES.SITE_MAP} />
        <Route element={<Investors />} path={ROUTES.INVESTORS} />
        <Route element={<Individuals />} path={ROUTES.INDIVIDUALS}>
          <Route element={<IndividualsType />} path={URL_PARAMS.INDIVIDUALS_TYPE} />
        </Route>
        <Route element={<Business />} path={ROUTES.BUSINESS}>
          <Route element={<BusinessType />} path={URL_PARAMS.BUSINESS_TYPE} />
        </Route>
        <Route element={<Help />} path={ROUTES.HELP}>
          <Route element={<Contacts />} path={ROUTES.CONTACTS} />
        </Route>
        <Route element={<Contribution />} path={ROUTES.CONTRIBUTION}>
          <Route element={<ContributionType />} path={URL_PARAMS.CONTRIBUTION_TYPE} />
        </Route>
        <Route element={<Delo />} path={ROUTES.DELO}>
          <Route element={<WomenInBusiness />} path={ROUTES.WOMEN_IN_BUSINESS} />
          <Route element={<Meetings />} path={ROUTES.MEETINGS} />
        </Route>
      </Route>
    </Routes>
  </BrowserRouter>
);
