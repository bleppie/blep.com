import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Every page of the site is a folder under src/content/pages/ holding an
// index.md plus its images. The folder path is the URL:
//   src/content/pages/works/traces/namaste/index.md  →  /works/traces/namaste/
// Front matter is checked against this schema when the site builds, so a
// typo or a missing image stops the build instead of publishing a broken page.
const pages = defineCollection({
  loader: glob({ pattern: '**/index.md', base: './src/content/pages' }),
  schema: ({ image }) => {
    // One item in a page's media list.
    const mediaItem = z.union([
      z.object({ image: image(), caption: z.string().optional() }).strict(), // - image: ./photo.jpg
      z.object({ gif: z.string(), caption: z.string().optional() }).strict(),  // - gif: /files/animation.gif
      z.object({ youtube: z.string() }).strict(),                             // - youtube: VIDEO_ID
      z.object({ vimeo: z.string() }).strict(),                               // - vimeo: VIDEO_ID
    ]);
    return z.object({
      slug: z.string(),                 // URL path, matches the folder
      title: z.string(),
      order: z.number(),                // position among its siblings
      media: z.string().optional(),     // e.g. "digital prints mounted in lightboxes"
      year: z.union([z.number(), z.string()]).optional(),
      thumb: image().optional(),        // used in the parent's grid
      content: z.array(mediaItem).default([]), // first one is shown large, the rest two per row
      // home page only
      slides: z.array(z.object({ image: image(), title: z.string(), link: z.string() })).optional(),
      sections: z.array(z.object({ title: z.string(), link: z.string(), blurb: z.string() })).optional(),
    });
  },
});

export const collections = { pages };
