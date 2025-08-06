// libraries
import type { FC } from 'react';
// components
import { Link, Outlet } from 'react-router-dom';
// constants
import { ROUTES } from 'constants/routes';

type ContributionProps = {};

const Contribution: FC<ContributionProps> = () => (
  <>
    <h2>Наш вклад в общество</h2>
    <div>
      <Link to={ROUTES.CONTRIBUTION_TYPE('employee')}>Вклад сотрудников</Link>
      <br />
      <Link to={ROUTES.CONTRIBUTION_TYPE('corporate')}>Корпоративный вклад</Link>
    </div>
    <Outlet />
  </>
);

export default Contribution;
