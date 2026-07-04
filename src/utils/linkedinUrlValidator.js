export function validateLinkedInUrl(url) {
  const trimmed = url.trim();

  if (!trimmed) {
    return { valid: false, error: 'Please paste a URL' };
  }

  return { valid: true, error: '' };
}
