export function SectionChevronIcon({ open }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={open ? 'wizard-icon-chevron--open' : ''}
    >
      <path
        d="M4 6L8 10L12 6"
        stroke="#5E5873"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
