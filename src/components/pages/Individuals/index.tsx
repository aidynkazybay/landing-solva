// libraries
import type { FC } from 'react';
// components
import { Link, Outlet } from 'react-router-dom';
// constants
import { ROUTES } from 'constants/routes';

type IndividualsProps = {};

const Individuals: FC<IndividualsProps> = () => (
  <>
    <h2>Для частных лиц</h2>
    <Link to={ROUTES.INDIVIDUALS_TYPE('card-solva-lite')}>Solva Карта</Link>
    <br />
    <Link to={ROUTES.INDIVIDUALS_TYPE('refinancing')}>Рефинансирование кредита</Link>
    <br />
    <Link to={ROUTES.INDIVIDUALS_TYPE('microloan-online')}>Микрокредит онлайн</Link>
    <Outlet />
  </>
);

export default Individuals;
