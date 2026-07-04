import { CheckCircleIcon } from './CheckCircleIcon';

export function StepDotIcon({ active, completed }) {
  if (completed) return <CheckCircleIcon />;

  return (
    <span className={`wizard-step-dot${active ? ' wizard-step-dot--active' : ''}`} />
  );
}
