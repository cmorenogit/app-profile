import { LINKEDIN_URL, STATUSLINE_URL, type HomeContent } from '@/data/home';
import { portrait } from '@/data/home/media';
import { HOME_UPDATED } from '@/data/home/updated';
import { featuredProjects } from '@/data/projects';

export const SITE = 'https://cesarmoreno.dev';

interface ListedWork {
  name: string;
  description: string;
  url: string;
}

const person = {
  '@type': 'Person',
  '@id': `${SITE}/#person`,
  name: 'César Moreno',
  alternateName: 'Cesar Moreno',
  jobTitle: 'Principal Engineer · AI Systems & Product',
  url: SITE,
  image: new URL(portrait, SITE).href,
  sameAs: [LINKEDIN_URL, 'https://github.com/cmorenogit'],
  worksFor: { '@type': 'Organization', name: 'Apprecio', url: 'https://apprecio.com' },
  knowsAbout: ['AI agents', 'AI Engineering', 'Product engineering', 'Web development'],
};

/** Tells search engines which name to show for the site. */
const website = {
  '@type': 'WebSite',
  '@id': `${SITE}/#website`,
  url: `${SITE}/`,
  name: 'César Moreno',
  alternateName: ['Cesar Moreno', 'cesarmoreno.dev'],
  inLanguage: ['en', 'es'],
  publisher: { '@id': person['@id'] },
};

/** The count always comes from the list itself, so both stay in step. */
const itemList = (name: string, works: ListedWork[]) => ({
  '@type': 'ItemList',
  name,
  numberOfItems: works.length,
  itemListElement: works.map((work, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: { '@type': 'CreativeWork', ...work },
  })),
});

export function pageJsonLd(title: string, description: string, url: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', url, name: title, description, author: { '@id': person['@id'] } },
      person,
      itemList(
        'Featured projects',
        featuredProjects.map((project) => ({
          name: project.title,
          description: project.description,
          url: `${SITE}/projects/${project.slug}`,
        })),
      ),
    ],
  };
}

export function homeJsonLd(t: HomeContent, url: string, lang: string) {
  const { ubero, daless, vinacer } = t.webs.items;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      website,
      {
        '@type': 'ProfilePage',
        url,
        name: t.meta.title,
        description: t.meta.description,
        inLanguage: lang,
        dateModified: HOME_UPDATED,
        isPartOf: { '@id': website['@id'] },
        mainEntity: { '@id': person['@id'] },
      },
      { ...person, description: t.meta.description },
      itemList(
        t.webs.heading,
        [ubero, daless, vinacer].map(({ name, body }) => ({
          name,
          description: body,
          url: `${url}#webs`,
        })),
      ),
      itemList(t.projects.label, [
        { name: 'Scribe', description: t.projects.scribe.body.join(' '), url: `${url}#scribe` },
        {
          name: 'Claude Statusline',
          description: t.projects.statusline.body.join(' '),
          url: STATUSLINE_URL,
        },
      ]),
    ],
  };
}
