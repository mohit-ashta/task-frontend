import { useEffect } from 'react';
import { DEFAULT_PAGE_TITLE, SITE_DESCRIPTION, SITE_NAME } from '../constants/seo';

function setMetaTag(selector, attribute, value) {
  const element = document.querySelector(selector);
  if (element && value) {
    element.setAttribute(attribute, value);
  }
}

function setMetaProperty(property, content) {
  let element = document.querySelector(`meta[property="${property}"]`);

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute('property', property);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
}

export function useDocumentMeta({ title, description, path = '/' }) {
  useEffect(() => {
    const pageTitle = title || DEFAULT_PAGE_TITLE;
    const pageDescription = description || SITE_DESCRIPTION;
    const canonicalUrl = `${window.location.origin}${path}`;

    document.title = pageTitle;

    setMetaTag('meta[name="description"]', 'content', pageDescription);
    setMetaTag('meta[name="twitter:title"]', 'content', pageTitle);
    setMetaTag('meta[name="twitter:description"]', 'content', pageDescription);
    setMetaProperty('og:title', pageTitle);
    setMetaProperty('og:description', pageDescription);
    setMetaProperty('og:url', canonicalUrl);
    setMetaTag('link[rel="canonical"]', 'href', canonicalUrl);

    const schema = document.getElementById('app-schema');
    if (schema) {
      schema.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: SITE_NAME,
        description: pageDescription,
        url: canonicalUrl,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
      });
    }
  }, [title, description, path]);
}
