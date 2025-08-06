// types
import type { IconType } from 'types/icon';

export interface SubmenuItemType {
  id: string;
  label: string;
  link: string;
  Icon?: IconType;
}

export interface ColumnSubmenuType {
  id: string;
  title: string;
  items: SubmenuItemType[];
}

export type SubmenuType =
  | {
    type: 'list';
    items: SubmenuItemType[];
  }
  | {
    type: 'columns';
    columns: ColumnSubmenuType[];
  };

export interface NavItemType {
  id: string;
  label: string;
  link: string;
  submenu?: SubmenuType;
  visibleMobile?: boolean;
}

export interface QuickLinkType {
  id: string;
  label: string;
  link: string;
  Icon: IconType;
}
