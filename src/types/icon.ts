// libraries
import type { FC, SVGProps } from 'react';

export type IconType = FC<SVGProps<SVGSVGElement> & {
  /** Заголовок иконки для доступности */
  title?: string;
  /** ID заголовка для aria-labelledby */
  titleId?: string;
  /** Описание иконки для доступности */
  desc?: string;
  /** ID описания для aria-describedby */
  descId?: string;
}>;
