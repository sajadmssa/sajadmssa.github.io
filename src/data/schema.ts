// JSON-LD (schema.org) for each page type. Everything here is also visible on the page.
// The full Person is written once, on the home page; other pages refer to it by @id.
import { SITE, contact, projects, projectTitle, projectSub, ui, type Lang, type Project } from './site';

const PERSON = `${SITE}/#person`;
const WEBSITE = `${SITE}/#website`;
const pageUrl = (p: Project, lang: Lang) => `${SITE}/${lang}/projects/${p.id}/`;
const personRef = (lang: Lang) => ({ '@type': 'Person', '@id': PERSON, name: ui[lang].name, url: `${SITE}/${lang}/` });

export function homeSchema(lang: Lang) {
  const t = ui[lang];
  const url = `${SITE}/${lang}/`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite', '@id': WEBSITE, url: `${SITE}/`, name: t.name, alternateName: t.altName,
        inLanguage: ['ar', 'en'], publisher: { '@id': PERSON },
      },
      {
        '@type': 'ProfilePage', '@id': `${url}#profile`, url, name: t.title, description: t.description,
        inLanguage: lang, isPartOf: { '@id': WEBSITE },
        mainEntity: {
          '@type': 'Person', '@id': PERSON, name: t.name, alternateName: t.altName, url,
          image: `${SITE}/assets/img/portrait.webp`, description: t.hero.lead,
          jobTitle: lang === 'ar' ? 'مطوّر برمجيات' : 'Software Developer',
          email: `mailto:${contact.email}`, telephone: contact.phoneIntl,
          address: { '@type': 'PostalAddress', addressLocality: lang === 'ar' ? 'بغداد' : 'Baghdad', addressCountry: 'IQ' },
          alumniOf: { '@type': 'CollegeOrUniversity', name: t.journey.degree.at },
          knowsLanguage: ['ar', 'en'],
          sameAs: [contact.linkedin, contact.github, contact.facebook, contact.instagram, contact.tiktok, contact.youtube, contact.storePublisher],
        },
      },
      {
        '@type': 'ItemList', '@id': `${url}#project-list`, name: t.projects.title, numberOfItems: projects.length,
        itemListElement: projects.map((p, i) => ({
          '@type': 'ListItem', position: i + 1, name: projectTitle(p, lang), url: pageUrl(p, lang),
        })),
      },
    ],
  };
}

export function projectSchema(p: Project, lang: Lang) {
  const os = /^(Windows|Android)/.exec(p.platform)?.[1];
  const img = (s: string) => `${SITE}/assets/img/${s}.webp`;
  // No price or rating: the site states neither.
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication', '@id': `${pageUrl(p, lang)}#app`, url: pageUrl(p, lang),
    name: projectTitle(p, lang), alternateName: projectSub(p, lang), description: p.summary[lang],
    applicationCategory: p.category,
    ...(os && { operatingSystem: os }),
    creativeWorkStatus: ui[lang].projects.status[p.status],
    featureList: p.features[lang],
    ...(p.icon && { image: img(p.icon) }),
    ...(p.screens.length > 0 && { screenshot: p.screens.map(img) }),
    ...(p.store && { installUrl: p.store }),
    ...(p.download && { downloadUrl: p.download }),
    ...(p.store && { sameAs: p.store }),
    author: personRef(lang),
  };
}
