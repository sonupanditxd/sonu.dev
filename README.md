# sonu.dev

Personal portfolio of Sonu Kumar, live at [sonudev.vercel.app](https://sonudev.vercel.app/).

Built with [Next.js 13](https://nextjs.org/) (App Router), [Tailwind CSS](https://tailwindcss.com/), [Contentlayer](https://contentlayer.dev/) and [Upstash Redis](https://upstash.com/), deployed on [Vercel](https://vercel.com/).

## Pages

| Route              | What it is                                                                  |
| ------------------ | --------------------------------------------------------------------------- |
| `/`                | Home: hero, about, highlights, experience, skills, education, contact, CV   |
| `/projects`        | Project list from `content/projects/*.mdx`, with view counts from Redis     |
| `/projects/[slug]` | Project write-up (MDX); each visit is counted via `pages/api/incr.ts`       |
| `/contact`         | Email, GitHub and X links                                                   |

The old `/blogs`, `/experience`, `/skills` and `/resume` routes permanently redirect to `/` (see `next.config.mjs`).

## Project structure

```
app/
  page.tsx               Home page (server component)
  data/profile.ts        All home page content: profile, experience, skills
  components/home/       Home page sections
  components/nav.tsx     Shared navigation
  projects/              Project list and detail pages
  contact/               Contact page
  sitemap.ts, robots.ts  SEO routes
content/projects/        Project write-ups (MDX, via Contentlayer)
pages/api/incr.ts        Edge function that increments project view counts
public/sonu_kumar.pdf    CV linked from the site
```

## Editing content

- **Profile, highlights, experience, skills, education:** edit `app/data/profile.ts`. The current role (title and company) is the `currentRole` field.
- **Projects:** add or edit an `.mdx` file in `content/projects/`. Set `published: true` in the frontmatter to list it.
- **CV:** replace `public/sonu_kumar.pdf`.
- **Social preview image:** `public/og.png` (1200×630).

## Running locally

Requires Node.js 18+ and pnpm.

```sh
git clone https://github.com/sonupanditxd/sonu.dev.git
cd sonu.dev
pnpm install
pnpm dev
```

Then open http://localhost:3000.

### Environment variables

Copy `.env.example` to `.env`. Only Upstash is used:

| Variable                   | Purpose                              |
| -------------------------- | ------------------------------------ |
| `UPSTASH_REDIS_REST_URL`   | Upstash Redis REST endpoint          |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash Redis REST token             |

Both are optional locally: without them the site builds and runs, and view counts show as 0.

## Scripts

| Command      | What it does                         |
| ------------ | ------------------------------------ |
| `pnpm dev`   | Start the dev server                 |
| `pnpm build` | Production build                     |
| `pnpm start` | Serve the production build           |
| `pnpm fmt`   | Lint and format with Rome            |

## Credits

Originally based on [chronark.com](https://github.com/chronark/chronark.com) by Andreas Thomas.

## License

See [LICENSE](LICENSE).
