import { LinkedInIcon, LookalikeIcon, UploadIcon, WebhookIcon } from '../icons';

export const IMPORT_METHODS = [
  {
    id: 'linkedin',
    title: 'LinkedIn Search',
    description: '(Basic, Sales Nav, Post, Group or Event URL)',
    Icon: LinkedInIcon,
  },
  {
    id: 'csv',
    title: 'Upload CSV File',
    description: 'Upload LinkedIn profiles via CSV.',
    linkText: 'Download Sample',
    Icon: UploadIcon,
  },
  {
    id: 'lookalike',
    title: 'Lookalike Audience',
    description: 'Use Lead Finder to find audience.',
    Icon: LookalikeIcon,
  },
  {
    id: 'webhook',
    title: 'Inbound Webhook',
    description: 'Sync leads from zapier, etc. in real time',
    Icon: WebhookIcon,
  },
];
