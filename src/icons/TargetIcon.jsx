import { CheckCircleIcon } from './CheckCircleIcon';

export function TargetIcon({ active, completed }) {
  if (completed) return <CheckCircleIcon />;

  const stroke = active ? '#FFFFFF' : '#B9B9C3';

  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M8.25 4.5H15.75" stroke={stroke} strokeWidth="1.125" strokeLinecap="round" />
      <path d="M8.25 9H15.75" stroke={stroke} strokeWidth="1.125" strokeLinecap="round" />
      <path d="M8.25 13.5H15.75" stroke={stroke} strokeWidth="1.125" strokeLinecap="round" />
      <path
        d="M2.25 5.54464C2.25 5.54464 3 6.03349 3.375 6.75C3.375 6.75 4.5 3.9375 6 3"
        stroke={stroke}
        strokeWidth="1.125"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2.25 13.7947C2.25 13.7947 3 14.2835 3.375 15C3.375 15 4.5 12.1875 6 11.25"
        stroke={stroke}
        strokeWidth="1.125"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
