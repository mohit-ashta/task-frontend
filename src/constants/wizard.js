import { SenderIcon, SettingsIcon, StatsIcon, TargetIcon } from '../icons';

export const WIZARD_STEPS = [
  { id: 'audience', label: 'Define Target Audience', Icon: TargetIcon },
  { id: 'sender', label: 'Sender Profiles', Icon: SenderIcon },
  { id: 'settings', label: 'Settings', Icon: SettingsIcon },
  { id: 'stats', label: 'Stats', Icon: StatsIcon },
];

export const WIZARD_STEP_ORDER = ['audience', 'sender', 'settings', 'stats'];
