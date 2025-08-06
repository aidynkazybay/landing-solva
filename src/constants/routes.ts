export const ROUTES = {
  ROOT: '/',
  HOME: '/',
  ABOUT: '/about',
  DOCS: '/docs',
  INVESTORS: '/investors',
  SITE_MAP: '/sitemap',
  NEWS: '/news',
  PORTAL: '/portal',

  HELP: '/help',
  CONTACTS: 'contacts',

  DELO: '/delo',
  WOMEN_IN_BUSINESS: 'women-in-business',
  MEETINGS: 'meetings',

  CONTRIBUTION: '/contribution',
  CONTRIBUTION_TYPE: (type: string = URL_PARAMS.CONTRIBUTION_TYPE) => `/contribution/${type}`,

  BUSINESS: '/business',
  BUSINESS_TYPE: (type: string = ':businessType') => `/business/${type}`,

  INDIVIDUALS: '/individuals',
  INDIVIDUALS_TYPE: (type: string = ':individualsType') => `/individuals/${type}`,
} as const;

export const URL_PARAMS = {
  INDIVIDUALS_TYPE: ':individualsType',
  BUSINESS_TYPE: ':businessType',
  CONTRIBUTION_TYPE: ':contributionType',
} as const;
