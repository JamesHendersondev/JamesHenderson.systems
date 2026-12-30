import { hasLocale } from 'next-intl';
import { routing } from './routing';

export type MessageNamespace =
  | 'site'
  | 'navbar'
  | 'footer'
  | 'landing'
  | 'axiom'
  | 'sonderix'
  | 'about'
  | 'contact'
  | 'archive'
  | 'admin'
  | 'substrate'
  | 'aiCommit'
  | 'privacy';

const NAMESPACE_LOADERS: Record<
  MessageNamespace,
  (locale: string) => Promise<Record<string, unknown>>
> = {
  site: (l) => import(`../../messages/${l}/site.json`).then((m) => m.default),
  navbar: (l) => import(`../../messages/${l}/navbar.json`).then((m) => m.default),
  footer: (l) => import(`../../messages/${l}/footer.json`).then((m) => m.default),
  landing: (l) => import(`../../messages/${l}/landing.json`).then((m) => m.default),
  axiom: (l) => import(`../../messages/${l}/axiom.json`).then((m) => m.default),
  sonderix: (l) => import(`../../messages/${l}/sonderix.json`).then((m) => m.default),
  about: (l) => import(`../../messages/${l}/about.json`).then((m) => m.default),
  contact: (l) => import(`../../messages/${l}/contact.json`).then((m) => m.default),
  archive: (l) => import(`../../messages/${l}/archive.json`).then((m) => m.default),
  admin: (l) => import(`../../messages/${l}/admin.json`).then((m) => m.default),
  substrate: (l) => import(`../../messages/${l}/substrate.json`).then((m) => m.default),
  aiCommit: (l) => import(`../../messages/${l}/ai-commit.json`).then((m) => m.default),
  privacy: (l) => import(`../../messages/${l}/privacy.json`).then((m) => m.default),
};

export const getScopedMessages = async (
  rawLocale: string,
  namespaces: readonly MessageNamespace[],
): Promise<Record<string, Record<string, unknown>>> => {
  const locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale;

  const entries = await Promise.all(
    namespaces.map(async (ns) => {
      const data = await NAMESPACE_LOADERS[ns](locale);
      return [ns, data] as const;
    }),
  );

  return Object.fromEntries(entries);
};
