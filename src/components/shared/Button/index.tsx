// libraries
import type { FC, ReactNode } from 'react';
// constants
import { BUTTON_VARIANTS } from 'constants/button';
// types
import type { ButtonVariant } from 'types/button';

type ButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
};

const Button: FC<ButtonProps> = ({
  children,
  variant = BUTTON_VARIANTS.PRIMARY,
  className = '',
}) => (
  <button className={`button button--${variant} ${className}`} type="button">
    {children}
  </button>
);

export default Button;
