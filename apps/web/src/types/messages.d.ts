import type enAbout from '../../messages/en/about.json';
import type enAdmin from '../../messages/en/admin.json';
import type enAiCommit from '../../messages/en/ai-commit.json';
import type enArchive from '../../messages/en/archive.json';
import type enAxiom from '../../messages/en/axiom.json';
import type enContact from '../../messages/en/contact.json';
import type enFooter from '../../messages/en/footer.json';
import type enLanding from '../../messages/en/landing.json';
import type enNavbar from '../../messages/en/navbar.json';
import type enPrivacy from '../../messages/en/privacy.json';
import type enSite from '../../messages/en/site.json';
import type enSonderix from '../../messages/en/sonderix.json';
import type enSubstrate from '../../messages/en/substrate.json';

type Messages = {
  site: typeof enSite;
  navbar: typeof enNavbar;
  footer: typeof enFooter;
  landing: typeof enLanding;
  axiom: typeof enAxiom;
  sonderix: typeof enSonderix;
  about: typeof enAbout;
  contact: typeof enContact;
  archive: typeof enArchive;
  admin: typeof enAdmin;
  substrate: typeof enSubstrate;
  aiCommit: typeof enAiCommit;
  privacy: typeof enPrivacy;
};

declare module 'next-intl' {
  interface AppConfig {
    Messages: Messages;
  }
}
