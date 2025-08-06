// libraries
import { type FC } from 'react';

type BurgerProps = {
  isActive: boolean;
  onClick: () => void;
};

const Burger: FC<BurgerProps> = ({ isActive, onClick }) => (
  <button
    className={`burger-button ${isActive ? 'active' : ''}`}
    onClick={onClick}
    type="button"
  >
    <span />
  </button>
);

export default Burger;
