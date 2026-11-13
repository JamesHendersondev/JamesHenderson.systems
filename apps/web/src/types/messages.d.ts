import type enAxiom from '../../messages/en/axiom.json';
import type enFooter from '../../messages/en/footer.json';
import type enLanding from '../../messages/en/landing.json';
import type enNavbar from '../../messages/en/navbar.json';
import type enSite from '../../messages/en/site.json';

type Messages = {
  site: typeof enSite;
  navbar: typeof enNavbar;
  footer: typeof enFooter;
  landing: typeof enLanding;
  axiom: typeof enAxiom;
};

declare module 'next-intl' {
  interface AppConfig {
    Messages: Messages;
  }
}
