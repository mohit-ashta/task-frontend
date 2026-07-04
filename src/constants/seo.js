export const SITE_NAME = 'Campaign Dashboard';
export const SITE_DESCRIPTION =
  'Manage outreach campaigns, track reply analytics, sync CRM data, and build target audiences from LinkedIn, CSV, and webhooks.';

export const DEFAULT_PAGE_TITLE = `${SITE_NAME} | Outreach Management`;

export const PAGE_SEO = {
  empty: {
    title: `Campaigns | ${SITE_NAME}`,
    description:
      'View and manage your outreach campaigns. Create new campaigns, import audiences, and monitor engagement from one dashboard.',
    path: '/',
  },
  campaignList: {
    title: `All Campaigns | ${SITE_NAME}`,
    description:
      'Browse all outreach campaigns with invite metrics, reply rates, CRM sync status, sender profiles, and daily limits.',
    path: '/campaigns',
  },
  campaignStats: {
    titleSuffix: `Analytics | ${SITE_NAME}`,
    description:
      'Review campaign performance with overview metrics, reply analysis, activity timeline, and channel-specific engagement stats.',
    path: '/campaigns/analytics',
  },
  advancedWizard: {
    title: `Create Campaign | ${SITE_NAME}`,
    description:
      'Launch an advanced outreach campaign by defining your audience, sender profiles, delivery settings, and performance goals.',
    path: '/campaigns/new',
  },
};
