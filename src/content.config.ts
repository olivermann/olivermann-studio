import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { parse } from 'yaml';

// Post types drive the blog filter tabs and the home page sections.
// writing / video / podcast together form "Storytelling".
// award posts appear in the Speaking & Leadership group (see lib/posts.ts).
// indigenous-engagement is a secondary tag shown under Research & Indigenous Engagement.
const POST_TYPES = [
  'case-study',
  'writing',
  'video',
  'podcast',
  'research',
  'speaking',
  'indigenous-engagement',
  'event',
  'award',
] as const;

const blog = defineCollection({
  loader: glob({
    pattern: '**/index.md',
    base: './src/content/blog',
    generateId: ({ entry }) => entry.replace(/\/index\.md$/, ''),
  }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string().min(1),
        date: z.date(),
        types: z.array(z.enum(POST_TYPES)).nonempty(),
        draft: z.boolean().default(false),
        role: z.string().optional(), // speaking posts: "Moderator", "Speaker", etc. Event posts: "Organizer" or "Co-organizer".
        readingTime: z.string().optional(), // e.g. "11 min read", shown at the end of the byline
        skillsTags: z.array(z.string()).default([]),
        heroImage: image().optional(),
        heroImageAlt: z.string().optional(),
        heroCaption: z.string().optional(), // optional visible caption under the hero image (simple HTML links allowed, e.g. photo credits)
        heroVideoId: z.string().optional(),
        excerpt: z.string().min(1),
        // Event posts: a single-row photo gallery (5 to 10 photos), in display order.
        // Put <div class="gallery-here"></div> in the post body where the gallery should appear;
        // without it, the gallery shows at the end of the post.
        gallery: z
          .array(z.object({ src: image(), alt: z.string().min(1, 'Every gallery photo needs alt text.') }))
          .default([]),
        featured: z.boolean().default(false),
        // Event posts shown on the home page Events row (flagship events). Falls back to the latest 3 if none are flagged.
        flagship: z.boolean().default(false),
        featuredRank: z.number().int().min(1).max(4).optional(),
        // Republished stories: shows an "originally published on ..." note at the bottom of the post.
        // The note uses the post's own date as the original publication date.
        originalUrl: z.string().url().optional(),
        originalSite: z.string().optional(), // display name, e.g. "communityengagement.ubc.ca"
        originalHideDate: z.boolean().default(false), // true: the origin note omits the date (used for republished event pages)
        externalLink: z
          .string()
          .url()
          .optional()
          .or(z.literal(''))
          .transform((v) => (v ? v : undefined)),
      })
      .superRefine((d, ctx) => {
        if (d.heroImage && d.heroVideoId) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Set heroImage OR heroVideoId, not both.',
          });
        }
        if (d.heroImage && !d.heroImageAlt) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'heroImageAlt is required whenever heroImage is set.',
          });
        }
      }),
});

const photos = defineCollection({
  loader: file('./src/data/photos.yaml', {
    parser: (text) =>
      (parse(text) as Record<string, unknown>[]).map((p) => ({ id: p.src, ...p })),
  }),
  schema: z
    .object({
      id: z.string(),
      src: z.string().min(1),
      alt: z.string().min(1, 'Every photo needs descriptive alt text.'),
      category: z.enum(['headshot', 'event', 'creative']),
      date: z.coerce.date(),
      caption: z.string().optional(),
      people: z.string().optional(),
      storyUrl: z.string().url().optional(),
      flickrAlbum: z.string().url().optional(),
      linkUrl: z.string().url().optional(),
    })
    .superRefine((p, ctx) => {
      if (p.storyUrl && p.category !== 'headshot') {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `storyUrl is only allowed on headshot photos (found on "${p.src}").`,
        });
      }
      if (p.linkUrl && p.category !== 'event') {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `linkUrl is only allowed on event photos (found on "${p.src}").`,
        });
      }
      if (p.flickrAlbum && p.category !== 'event') {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `flickrAlbum is only allowed on event photos (found on "${p.src}", a ${p.category}).`,
        });
      }
    }),
});

export const collections = { blog, photos };
