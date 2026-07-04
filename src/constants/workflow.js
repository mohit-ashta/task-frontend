import { AdvancedWorkflowIllustration, StandardWorkflowIllustration } from '../icons';

export const WORKFLOW_BREADCRUMBS = {
  advanced: 'Advance Campaign',
  standard: 'Standard Campaign',
};

export const WORKFLOW_OPTIONS = [
  {
    id: 'advanced',
    title: 'Advanced Workflow',
    description: 'Best for high-volume outreach',
    features: ['Conditional logic', 'Multiple paths', 'More control'],
    recommended: true,
    Illustration: AdvancedWorkflowIllustration,
  },
  {
    id: 'standard',
    title: 'Standard Workflow',
    description: 'Best for beginners',
    features: ['Linear steps', 'No conditions', 'Easy Setup'],
    recommended: false,
    Illustration: StandardWorkflowIllustration,
  },
];
