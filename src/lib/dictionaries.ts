import type { Locale } from '@/i18n-config';
import { i18n } from '@/i18n-config';

const dictionaries: Record<string, () => Promise<any>> = {
  es: () => import('./dictionaries/es.json').then((module) => module.default),
  ca: () => import('./dictionaries/ca.json').then((module) => module.default),
};

export const getDictionary = async (locale: Locale) => {
  // Safe access with fallback to default locale to prevent runtime errors
  const loader = dictionaries[locale] || dictionaries[i18n.defaultLocale];
  return loader();
};
