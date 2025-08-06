// libraries
import type { FC } from 'react';
// components
import { Outlet } from 'react-router-dom';

type HelpProps = {};

const Help: FC<HelpProps> = () => (
  <>
    <h2>Помощь</h2>
    <Outlet />
  </>
);

export default Help;
