import { defineConfig } from 'astro/config';

// BASE_PATH is set by the deploy workflow. It's "/blep.com" while the site is
// served from bleppie.github.io/blep.com/, and empty once www.blep.com points here.
const base = (process.env.BASE_PATH || '').replace(/\/$/, '');

// Prefix root-relative links in Markdown (e.g. "/works/traces/") with the base path.
function rehypeBase() {
  const walk = (node) => {
    if (node.type === 'element') {
      for (const attr of ['href', 'src']) {
        const v = node.properties?.[attr];
        if (typeof v === 'string' && v.startsWith('/') && !v.startsWith('//')) node.properties[attr] = base + v;
      }
    }
    node.children?.forEach(walk);
  };
  return (tree) => { if (base) walk(tree); };
}

// Open links to other websites, and PDFs, in a new browser tab.
// (Links to pages on this site open in the same tab as usual.)
function rehypeNewTab() {
  const opensInNewTab = (href) => /^https?:\/\//.test(href) || /\.pdf$/i.test(href);
  const walk = (node) => {
    if (node.type === 'element' && node.tagName === 'a' && opensInNewTab(String(node.properties?.href || ''))) {
      node.properties.target = '_blank';
      node.properties.rel = 'noopener';
    }
    node.children?.forEach(walk);
  };
  return walk;
}

const oldDesignResearchPages = [
  '/rd/', '/rd/all/', '/rd/asrt-body-assembly/', '/rd/asrt-timeline/', '/rd/brown-framework/',
  '/rd/design-blocks/', '/rd/future-music-blender/', '/rd/iballs/', '/rd/junkyard-jumbotron/',
  '/rd/lights-inclusion/', '/rd/merl-display/', '/rd/ntag-orb/', '/rd/robot-vision/',
  '/rd/special-effects/', '/rd/special-effects/dinosaur-input-device/', '/rd/virtual-fish-tank/',
];

export default defineConfig({
  site: 'https://www.blep.com',
  base: base || '/',
  trailingSlash: 'always',
  markdown: { rehypePlugins: [rehypeBase, rehypeNewTab] },
  redirects: {
    // The old "All" page was a duplicate of the Artwork page.
    '/works/all/': `${base}/works/`,
    // The Design/Research section was removed; its old addresses go to Artwork.
    ...Object.fromEntries(oldDesignResearchPages.map((p) => [p, `${base}/works/`])),
  },
});
