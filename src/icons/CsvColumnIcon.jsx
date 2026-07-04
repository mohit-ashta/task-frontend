export function CsvColumnIcon({ type }) {
  const color = '#3666EE';

  if (type === 'building') {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M3 13V5.5L8 3L13 5.5V13H3Z" stroke={color} strokeWidth="1.1" strokeLinejoin="round" />
        <path d="M6 13V9H10V13" stroke={color} strokeWidth="1.1" />
      </svg>
    );
  }

  if (type === 'briefcase') {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="2.5" y="5" width="11" height="8" rx="1.5" stroke={color} strokeWidth="1.1" />
        <path d="M6 5V4.25C6 3.56 6.56 3 7.25 3H8.75C9.44 3 10 3.56 10 4.25V5" stroke={color} strokeWidth="1.1" />
      </svg>
    );
  }

  if (type === 'calendar') {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="2.5" y="4" width="11" height="9.5" rx="1.5" stroke={color} strokeWidth="1.1" />
        <path d="M5.5 2.5V4.5M10.5 2.5V4.5M2.5 7H13.5" stroke={color} strokeWidth="1.1" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="8" cy="5.5" r="2.25" stroke={color} strokeWidth="1.1" />
      <path d="M3.5 13.5C3.5 11.01 5.51 9 8 9C10.49 9 12.5 11.01 12.5 13.5" stroke={color} strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}
