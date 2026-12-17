import type { Language } from '../types';
import type { SiteContent } from './types';

export * from './types';

const localeCache: Partial<Record<Language, SiteContent>> = {};

export async function loadSiteContent(language: Language): Promise<SiteContent> {
  const cached = localeCache[language];
  if (cached) {
    return cached;
  }

  const content =
    language === 'ar'
      ? (await import('./ar')).AR_CONTENT
      : (await import('./en')).EN_CONTENT;

  localeCache[language] = content;
  return content;
}
