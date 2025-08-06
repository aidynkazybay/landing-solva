// libraries
import type { FC } from 'react';
// components
import { Link, Outlet } from 'react-router-dom';
// constants
import { ROUTES } from 'constants/routes';

type DeloProps = {};

const Delo: FC<DeloProps> = () => (
  <>
    <h2>Блог. Для дела</h2>
    <Link to={ROUTES.WOMEN_IN_BUSINESS}>Женское дело</Link>
    <br />
    <Link to={ROUTES.MEETINGS}>Финансовая грамотность</Link>
    <Outlet />
  </>
);

export default Delo;
