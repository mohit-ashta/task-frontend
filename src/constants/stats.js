export const STATS_METRICS = [
  { label: 'New Leads', value: '1,628', height: 100, color: '#7367F0', showInfo: false },
  { label: 'Invites Sent', value: '988', sub: '61%', subTone: 'success', height: 72, color: '#A3B8C9', showInfo: true },
  { label: 'Invites Accepted', value: '507', sub: '49%', subTone: 'warning', height: 56, color: '#D1EAE2', showInfo: true },
  { label: 'Messages Sent', value: '460', sub: '91%', subTone: 'success', height: 90, color: '#E3F4D1', showInfo: false },
  { label: 'Replies', value: '202', sub: '44%', subTone: 'warning', height: 40, color: '#DFF2D8', showInfo: true },
];

export const ACTION_STATS = [
  { label: 'Remaining Leads', value: '110' },
  { label: 'Profile Viewed', value: '45' },
  { label: 'Follow-up message', value: '10' },
  { label: 'Profile Followed', value: '140' },
  { label: 'InMails Sent', value: '20' },
  { label: 'Skills Endorsed', value: '50' },
  { label: 'Emails', value: '89' },
  { label: 'Comments Added', value: '54' },
];

export const REPLY_PERFORMANCE = [
  { label: 'Follow-up', pct: 80, color: '#3666EE', track: 'rgba(54, 102, 238, 0.14)' },
  { label: 'InMail', pct: 32, color: '#28C76F', track: 'rgba(40, 199, 111, 0.16)' },
  { label: 'Email', pct: 11, color: '#EA5455', track: 'rgba(234, 84, 85, 0.14)' },
  { label: 'Connection Message', pct: 79, color: '#3666EE', track: 'rgba(54, 102, 238, 0.14)' },
];

export const CAMPAIGN_ACTIVITIES = [
  {
    time: '09:14 AM',
    title: 'Campaign started',
    actorPrefix: 'by',
    actorName: 'Aman S.',
    actorLink: true,
    icon: 'rocket',
    color: '#456DF1',
  },
  {
    time: '10:30 AM',
    title: 'Reply received',
    actorPrefix: 'from',
    actorName: 'Suresh K.',
    actorLink: true,
    icon: 'reply',
    color: '#7A61EA',
  },
  {
    time: '10:35 AM',
    title: 'Follow-up message sent',
    actorPrefix: 'by',
    actorName: 'System',
    actorLink: false,
    icon: 'message',
    color: '#FF7769',
  },
  {
    time: '10:35 AM',
    title: 'Connection accepted',
    actorPrefix: 'by',
    actorName: 'Suresh K.',
    actorSuffix: '(Prospect)',
    actorLink: true,
    variant: 'branch',
  },
  {
    time: '10:45 AM',
    title: 'Campaign paused',
    actorPrefix: 'by',
    actorName: 'Aman S.',
    actorLink: true,
    icon: 'pause',
    color: '#FF9F43',
  },
];

export const REPLY_ANALYSIS = {
  percent: 80,
  label: 'Discussions',
  status: [
    { label: 'Positive', value: '12%', color: '#7367F0' },
    { label: 'Neutral', value: '14%', color: '#FF9F43' },
    { label: 'Negative', value: '8%', color: '#EA5455' },
  ],
};

export const TEAM_MEMBERS = [
  { src: '/flower.svg', alt: 'Team member 1' },
  { src: '/empty-campaigns.svg', alt: 'Team member 2' },
  { src: '/ai-pic.svg', alt: 'Team member 3' },
];

export const TEAM_AVATAR_COLORS = ['#7367F0', '#00CFE8', '#FF9F43'];
