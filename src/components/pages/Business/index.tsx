// libraries
import type { FC } from 'react';
// components
import { Link, Outlet } from 'react-router-dom';
// constants
import { ROUTES } from 'constants/routes';

type BusinessProps = {};

const Business: FC<BusinessProps> = () => (
  <>
    <h2>Для бизнеса</h2>
    <Link to={ROUTES.BUSINESS_TYPE('microloan-ip')}>Микрокредит для ИП</Link>
    <br />
    <Link to={ROUTES.BUSINESS_TYPE('microloan-self-employed')}>Микрокредит для самозанятых</Link>
    <br />
    <Link to={ROUTES.BUSINESS_TYPE('microloan-products')}>Микрокредит на товары</Link>
    <br />
    <Link to={ROUTES.BUSINESS_TYPE('microloan-too')}>Микрокредит для ТОО</Link>
    <br />
    <Link to={ROUTES.BUSINESS_TYPE('factoring')}>Факторинг</Link>
    <Outlet />
  </>
);

export default Business;
