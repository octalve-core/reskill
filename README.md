# Re-Skill Nigeria — Octalve

A responsive public website, expression-of-interest registration, partnership enquiries and lightweight programme registration management. Built with Next.js App Router, strict TypeScript, Tailwind CSS 4, Motion, Lucide, shadcn-compatible component conventions and PostgreSQL on Neon. No beneficiary portal, dashboard, payments or automated emails in this phase.

## Local development
Requires Node.js 24 and pnpm 11.25.0.
```bash
pnpm install --frozen-lockfile
pnpm dev
pnpm check
```

## Independent sections
```
src/
  app/                       # routes, SEO files, API handlers, minimal global CSS
  components/layout/         # header, footer
  components/ui/             # shared UI primitives
  features/home/
    home.tsx                 # composes the sections, not their styling
    components/
      hero.tsx
      hero-visual.tsx        # independent, responsive orbit graphic
      hero-artwork.tsx       # orbit / impact visual slideshow
      overview.tsx
      reskill.tsx
      course.tsx
      impact.tsx
      projectphase.tsx
      partner.tsx
      cta.tsx
  features/programmes/       # searchable programme catalogue and cards
  features/forms/            # independent registration/enquiry form
  lib/                       # typed content, server validation and persistence
public/images/               # supplied brand asset and illustrative images
db/                          # version-controlled SQL migrations
scripts/                     # migrate, summarize, export and update statuses
```
## Deploy on Vercel
1. Import `octalve-core/reskill` with production branch `main`. Next.js preset, root directory repository root, Node.js 24. The Frankfurt runtime region aligns with the dedicated Neon region.
2. Copy `.env.example` to `.env.local` for local development. Use the Neon direct owner connection for `DATABASE_URL_UNPOOLED` **locally only** and the pooled restricted app-role connection as Vercel's server-only `DATABASE_URL`. Never commit secrets or production exports.
3. The dedicated Neon project below has already had migration 001 applied to production and preview. For a new database run `pnpm db:migrate` and apply `db/app_role_permissions.sql` after creating a dedicated role (test migrations on an isolated branch first).
4. In Vercel set `NEXT_PUBLIC_SITE_URL` to the confirmed final HTTPS URL. Set `FORM_RATE_LIMIT_SECRET` to a unique random 32+ character string. Verify the approved privacy notice, operational owner, retention policy and registration eligibility. Set `REGISTRATION_ENABLED=true` only when approved. Redeploy. If unset/false, public content works and forms explicitly indicate submissions are unavailable.
5. Test both forms on a preview deployment connected to an isolated test branch before opening public registration. Confirm a record is stored, duplicate protection works and error messaging is clear. No private data is sent to GitHub.

## Provisioned Neon project
- Project: Reskill Nigeria (Octalve Vault organization), ID `lingering-wind-40623345`, PostgreSQL 17, Frankfurt.
- Production branch: `production`, database: `reskill`. Migration 001 applied; zero registrations/enquiries at setup.
- Separate branch: `preview` for validation (contains synthetic QA records; never use its data in production).
- Runtime login: `reskill_app` on each branch. In the Neon console's Connect dialog choose the intended branch, database reskill, role reskill_app, and pooled connection. Store the returned connection string only in Vercel's environment variable settings. Keep the owner connection for migrations and private local management, not the web runtime.
- The role is narrowed using `db/app_role_permissions.sql` to insert records, check duplicate keys and maintain rate limits. It cannot read beneficiary names/messages, delete applications, or change application status.

## Registration operations (no dashboard)
Use an authorised local machine with the direct admin connection in `.env.local`.
```bash
pnpm registrations summary registrations
pnpm registrations summary partnerships
pnpm registrations export registrations received
pnpm registrations export partnerships
pnpm registrations status registrations <record-uuid> contacted
pnpm registrations prune-limits
```
Statuses: received, reviewed, contacted, closed. Private exports are saved into gitignored `exports/`; protect and delete exports when no longer needed. Run pruning periodically. No public records API, account system, dashboard or analytics. For production consider Vercel Firewall rate limiting or CAPTCHA in addition to the built-in per-client quota and honeypot.

## Content and decisions
- Executive proposal: national training targets, eight digital pathways, four implementation phases, foundation and strategic partner, contact details. Targets are not presented as achievements.
- Registration is an expression of interest, not an admission offer; no dates, prices, certificates, endorsements or verified partners invented.
- Suggested programme topics are indicative, pending curriculum approval.
- Orbit assets, inner-page backgrounds and overview photographs are AI-generated illustrations, not actual participant/event evidence. Replace with consented real images as available; Cloudinary can be added when real asset management is required.
- Octalve credited as developer; public partnership title/logo requires approval.
- The privacy notice is a draft operational description that programme leadership must review before enabling collection. Confirm responsibilities, retention and service providers before launch.
- Paystack, Cloudinary uploads, administrative shadcn UI, dashboards and automation are deliberately deferred.

## References
- https://3mtt.nitda.gov.ng/ — separate beneficiary/provider pathways and visible skills.
- https://tailwindcss.com/docs/installation/framework-guides/nextjs — Tailwind v4 setup.
- https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots — crawler metadata.
- https://neon.com/docs/connect/connection-pooling — pooled app / direct migration connections.

## Brand and hero architecture
- The sole primary brand token is `--color-brand: #047823` in `src/app/globals.css`. Forest is a complementary dark tone, not a second primary.
- The homepage hero composes `hero-visual.tsx` with four separately optimized local WebP satellites. Positions and animation are independent of the hero copy. The identity stays centrally dominant.
- Each of the 15 inner-page heroes has its own local WebP background, mapped in `src/lib/page-hero-images.ts`. Change only the relevant mapping or file to replace a photograph. The shared PageIntro supplies responsive green overlay, title, breadcrumb and description; images are decorative, optimized with Next Image, and require no third-party image host.
- Mobile navigation is a native modal dialog with animated panel, focus management, Escape/scrim dismissal, scroll locking and reduced-motion support. It does not reflow page content.
- https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/ — accessible modal navigation behavior.
- https://nextjs.org/docs/app/api-reference/components/image — local image optimization.

## Updating partner logos

Upload approved logos directly to `public/images/partners/`, commit to GitHub and deploy. Both the homepage and the Partnerships page discover the files during Next.js rendering/build; no component edits, database, Cloudinary or manual manifest are required. A Git-connected Vercel production deployment picks up the new contents on the next build. Removing a file removes the corresponding partner on the next deployment. Replacing a logo under the same filename changes its content-based cache key automatically. In local development, refresh the page after changing files (restart the dev server if a route is cached).

- Accepted formats: PNG, WebP, JPG/JPEG, AVIF and SVG (case-insensitive). Only upload trusted, sanitised SVGs; the folder is public.
- Use original, approved colour logos suitable for a white background. Transparent PNG/WebP is ideal; aim for a high-resolution asset under 300 KB with minimal surrounding whitespace.
- Name files with each organisation's official name. Optional numeric prefixes determine display order: `01-JAC Group.png`, `02-Example Organisation.webp`. Prefixes and underscore/hyphen separators are removed from the accessible image names.
- The section is hidden when the folder is empty. It shows two slots on mobile, three on tablets, and five on desktops; collections that fill a viewport slide in a continuous loop, smaller collections are centered without unnecessary duplication.
- Visitors can pause/resume scrolling; hovering pauses it, offscreen scrolling is suspended, and reduced-motion preferences show all logos in a static wrapping grid.
- Only add organisations that have approved public use of their logo and partnership representation. Do not place private documents or credentials in this public folder.

## Home hero artwork

The existing orbit illustration and `public/images/hero-impact.webp` rotate every seven seconds using the existing Motion dependency. The transparent WebP retains the source artwork's full 2240 × 2320 resolution; Next Image serves appropriately sized variants. The hero copy and CTA layout remain fixed. Hovering anywhere on the green hero banner, keyboard focus within it, offscreen artwork, and hidden browser tabs suspend rotation; the current transition is allowed to finish. Reduced-motion users see the static orbit. The second image must load successfully before rotation starts. The visual intentionally has no separate carousel controls or pagination indicators.
