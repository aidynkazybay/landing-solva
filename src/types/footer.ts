interface FooterLinkType {
  id: string;
  label: string;
  link: string;
}

export type FooterServiceType = FooterLinkType;

export type FooterNavItemType = FooterLinkType & {
  visibleMobile?: boolean;
};
