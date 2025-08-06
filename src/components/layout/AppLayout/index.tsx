// libraries
import type { FC } from 'react';
// components
import { Outlet } from 'react-router-dom';
import Footer from 'components/layout/Footer';
import Header from 'components/layout/Header';

type AppLayoutProps = {};

const AppLayout: FC<AppLayoutProps> = () => (
  <div className="wrapper">
    <Header />
    <main className="main">
      <div className="container">
        <Outlet />
      </div>
    </main>
    <Footer />
  </div>
);

export default AppLayout;
