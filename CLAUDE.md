# CLAUDE.md — Anand (@itanand) Portfolio

This file tells Claude Code how to build and maintain this project. Read it fully before making changes.

---

## 1. Project Overview

A personal portfolio website for **Anand (handle: `itanand`)**, a Sr. DevOps Engineer. It is the "rich GitHub profile first page" experience taken further: a polished landing page with a typing-animated hero, badges, a timeline of experience, live GitHub stats, and dedicated sections for work, articles, talks, and resources.

A first-time visitor (recruiter, client, collaborator, conference organizer, reader) should understand in under 30 seconds **who Anand is, what he does, and where to see proof**.

**Primary goals**
1. Showcase selected work (projects, case studies, open-source contributions) with outcomes.
2. Host articles (Markdown/MDX), and link out to Medium posts.
3. List talks, workshops, and appearances with slides/video.
4. Curate resources (tools, reading lists, DevOps/AWS cheat sheets, interview prep).
5. Make contact and collaboration (email, LinkedIn) effortless.

**Tone:** professional and direct, still warm. Plain language, specifics over adjectives. No emoji in the hero, quick facts, footer or article body (Dec 2026: Anand asked for a more professional site).

---

## 2. About the Owner (source of truth)

> Claude: use only the facts below or in `src/content/`. Do **not** invent employers, metrics, projects, or quotes. Anything marked `TODO` must render as a visible placeholder and be flagged in your task summary.

| Field | Value |
|---|---|
| Name | Anand Mohan (handle `itanand`; `site.name` is "Anand") |
| Hero tagline lines | "I'm Anand Mohan." / "I build cloud platforms." / "I automate infrastructure." / "I ship software reliably." |
| Title | Sr. DevOps Engineer |
| Current role | DevOps Engineer at **8848 Digital LLP** (Aug 2023 – Present) |
| Freelance | Was a **Top Rated** freelancer on Upwork (Mar 2020 – early 2021, exact month unconfirmed). No longer freelancing there: no "hire me on Upwork" CTAs. |
| Focus areas | DevOps, AWS and cloud services, open-source technologies, software development, freelancing |
| Currently learning | Securing DevOps processes (DevSecOps) and Golang |
| Ask me about | DevOps, AWS services, freelancing, open source, technical interview help |
| Open to | Collaboration (via LinkedIn) |
| Experience | 5+ years |
| Photo | `public/images/anand.jpg` (TODO) |
| Resume/CV | `public/Anand-CV.pdf` (TODO) |

**Bio (from existing GitHub README, lightly edit for the site)**
Seasoned Sr. DevOps Engineer with expertise in open-source technologies, software development, cloud services, and freelancing. Passionate about building robust platforms, exploring the open-source community and cloud services, and sharing what he learns with others. Actively learning and applying DevOps practices (and now security within them) to keep growing.

**Experience timeline** (render as a timeline, newest first)

| Role | Organization | Period |
|---|---|---|
| DevOps Engineer | 8848 Digital LLP | Aug 2023 – Present |
| Open Source Advocate | Collegepur | Jan 2024 – Present |
| DevOps Engineer & Developer Advocate | CloudPlinth Technologies Pvt Ltd | May 2023 – Aug 2023 |
| Software Engineer, Infra / DevOps | HeaTRec Solutions Pvt Ltd | May 2022 – Aug 2023 |
| Freelancer (Top Rated) | Upwork | Mar 2020 – 2021 |
| Analytics Associate | Accenture | Nov 2021 – Apr 2022 |
| Founder & CEO | Webshilla (webshilla.com) | Mar 2019 – Oct 2021 |
| Development Intern | CCTech | Apr 2021 – Jul 2021 |

Updated Dec 2026 from Anand's LinkedIn profile (https://www.linkedin.com/in/itanand/), which wins over the old README where they differ. Also from LinkedIn: 3x AWS Certified; based in Motihari, Bihar; B.Tech (Hons) Computer Science, Rajasthan Technical University (2016–2020); spoke at DevFest Motihari 2026; projects Launchpad (internal, 8848 Digital), DevOps Interview Prep and Pintrust.

Also: **Founder & Instructor, Unusual Engineer** (YouTube channel), and four tech internships (CCTech, Varada, Zenrays, WERP India).

**Links**

| Channel | URL |
|---|---|
| Website (current) | https://itanand.netlify.app/ |
| LinkedIn | https://www.linkedin.com/in/itanand/ |
| X / Twitter | https://x.com/itanand_ |
| Medium | https://medium.com/@itanand |
| Instagram | https://instagram.com/data.integer |
| Upwork | https://www.upwork.com/freelancers/itanand/ |
| YouTube | https://www.youtube.com/channel/unusualengineer |
| Webshilla | https://www.webshilla.com |
| Email | hey.itanand@gmail.com |
| GitHub | https://github.com/itanand |

**Data cleanup to confirm with Anand (do not silently pick)**
- Twitter handle appears as both `@iamanand`/`itanand` and `itanand_`. Use `itanand_` (the working link) until confirmed.
- The old email badge links to `ehey.itanand@gmail.com` (typo). Use `hey.itanand@gmail.com`.
- Several experience-table links are malformed (`href="[https://…]"`). Rebuild them as clean URLs.

---

## 3. Site Map

| Route | Purpose |
|---|---|
| `/` | GitHub-profile-style landing page (see Section 7) |
| `/about` | Full bio, expertise, experience timeline, photo, CV download |
| `/frappe-erpnext` | Frappe and ERPNext setup, hosting and DevOps: what Anand can help with, deployment layouts, tools, contact. Main landing page for ERPNext/Frappe searches |
| `/work` | Projects and case studies, filter by tag (AWS, DevOps, Open Source, Freelance) |
| `/work/[slug]` | Case study: problem → approach → outcome → role/stack → links |
| `/writing` | Article index (search + tag filter), includes external Medium posts |
| `/writing/[slug]` | Article page with reading time, TOC, related posts |
| `/talks` | Talks, workshops, YouTube/Unusual Engineer sessions, slides/video |
| `/resources` | Curated resources by category (DevOps, AWS, Security, Interview prep, Freelancing) |
| `/contact` | Email (primary CTA), LinkedIn, social links |
| `/rss.xml` | RSS feed for articles |
| `/404` | Friendly not-found page |

---

## 4. Tech Stack

- **Framework:** Astro 6 (static output) with MDX. Astro 7 needs Node >= 22.23.4; upgrade Node first, then Astro.
- **Styling:** Tailwind CSS 4, configured in `src/styles/global.css` (no `tailwind.config`)
- **Content:** Astro Content Collections with Zod schemas
- **Language:** TypeScript (strict)
- **Hosting:** GitHub Pages from the `itanand.github.io` repo, deployed by `.github/workflows/deploy-pages.yml` (Settings → Pages → Source: GitHub Actions). GitHub Pages cannot set custom HTTP headers.
- **Extras:** `@astrojs/sitemap`, `@astrojs/rss`, Pagefind (search), Shiki (code highlighting), `satori` + `sharp` (social preview images), `simple-icons`, Fontsource (self-hosted Poppins and JetBrains Mono)
- **Dependency overrides:** `package.json` pins patched `sharp` and `esbuild`; review them when upgrading Astro
- **GitHub data:** fetch at build time via the GitHub GraphQL/REST API (token in env var `GITHUB_TOKEN`, never committed). In CI the token comes from the repository secret `GH_STATS_TOKEN` (a read-only fine-grained PAT); the deploy workflow also rebuilds daily. Without a token the heatmap, commit total and pinned repos are replaced by a placeholder.

Do **not** depend on third-party stats image cards (e.g. `github-readme-stats.vercel.app`, `komarev` view counters) in the production site; they rate-limit and break. Build native components instead.

If the stack changes, update this file in the same commit.

---

## 5. Project Structure

```
.
├── CLAUDE.md
├── astro.config.mjs
├── eslint.config.mjs
├── public/
│   ├── images/
│   ├── favicon.svg
│   └── Anand-CV.pdf
└── src/
    ├── content.config.ts    # collection schemas
    ├── components/
    │   ├── hero/            # TypingHero, SocialBadges
    │   ├── Timeline.astro   # experience timeline
    │   ├── TechGrid.astro   # skills/tools icon grid
    │   ├── GithubStats.astro
    │   ├── Card.astro, Tag.astro, Section.astro, Nav.astro, Footer.astro
    ├── layouts/             # BaseLayout, ArticleLayout, CaseStudyLayout
    ├── pages/
    ├── content/
    │   ├── work/            # *.mdx
    │   ├── writing/         # *.mdx
    │   ├── talks/           # *.md
    │   ├── resources/       # *.yaml
    │   └── experience/      # *.yaml (one per role)
    ├── lib/                 # content queries, GitHub data, icons, OG images, JSON-LD
    ├── scripts/             # client scripts (filter + search)
    ├── data/
    │   └── site.ts          # name, tagline lines, bio, socials, nav (single source of truth)
    └── styles/global.css
```

**Rule:** personal info lives in `src/data/site.ts` and `src/content/experience/` only. Never hard-code it in components.

---

## 6. Content Schemas (`src/content.config.ts`)

**Work**: `title, summary (≤160), date, role, tags[], stack[], cover?, links{live,repo,writeup}, featured, draft`

**Writing**: `title, description (≤160), pubDate, updatedDate?, tags[], cover?, canonicalUrl? (for Medium cross-posts), externalUrl? (link-out only), draft`

**Talks**: `title, event, date, location, type (talk|workshop|panel|podcast|video), abstract, slides?, video?, featured`

**Resources**: `title, url, category, description`

**Experience**: `role, org, orgUrl, start, end? (omit = Present), summary?, highlights[]`

Drafts must never appear in production builds, sitemap, or RSS. They do appear in `npm run dev`; `writing/article-template.mdx` is a permanent draft to copy from.

---

## 7. Design Direction: "Rich GitHub Profile, Elevated"

The home page should feel like a standout GitHub profile README rendered as a real website: dark, techy, personal, full of small delightful UI details, but cleaner and faster.

**Home page sections, in order**
1. **Hero**
   - Eyebrow line: "Senior DevOps & Platform Engineer" (uppercase mono).
   - Terminal-style code snippet decoration (e.g. a `<h1> Hello world! </h1>` code block with syntax highlighting) as a nod to the original README.
   - **Typing animation** (CSS/JS, no external SVG service) cycling through `site.taglines`. Respect `prefers-reduced-motion` (show static text).
   - CTAs: "View my work", "Get in touch" (mailto, short label rather than the full address), "Read articles".
   - Backdrop: faded dot grid and two slowly drifting coral/purple blurred blobs (static under reduced motion).
   - The terminal plays a short shell session once (under 5 seconds); every line keeps its space, so there is no layout shift.
   - Stats strip under the hero (`stats` in `site.ts`).
2. **Social badges row**: pill badges (shields-style, self-built) for LinkedIn, X, Medium, Instagram, Email, YouTube, GitHub.
3. **About blurb + "Quick facts" card list** (no emoji; gradient accent bar): currently, certified, speaking, learning, ask me about, open to.
4. **What I do**: 3–4 cards (DevOps and CI/CD, AWS and cloud, Open source, Freelance delivery).
5. **Tech stack grid**: icon grid (use `simple-icons`/`devicon` SVGs inlined at build).
   **Certifications**: cards from `certifications` in `site.ts`, linking to LinkedIn.
6. **Experience timeline**: vertical timeline, current role highlighted with a "Now" pill.
7. **GitHub stats**: native components for contribution heatmap, top languages, pinned repos, star/commit totals, fed by build-time API data.
8. **Featured work** (3 cards, gradient border), **Latest articles** (3), **Speaking / Unusual Engineer** (the featured talk as a highlighted card, then other talks).
9. **CTA footer**: "Let's work together" with a "Get in touch" email button and LinkedIn; a link to open-source work on GitHub.

**Visual system**
- **Theme:** dark-first (near-black background around `#0d1117`/`#151515`, GitHub-like surfaces), with a light theme via `prefers-color-scheme` and a manual toggle.
- **Accent colors** (from the existing README): coral red `#F74C4C` (primary accent / typing text) and purple `#BB2ACF` (secondary / icons). Define as Tailwind tokens; check contrast.
- **Typography:** Poppins (600 for headings, as in the current hero) or a close alternative for display; clean sans for body; monospace (JetBrains Mono or Fira Code) for code/terminal accents. Body 17–18px, line-height ~1.7, max ~70ch.
- **Components:** rounded cards with 1px borders and subtle glow on hover, pill badges, gradient accent underline for section titles, terminal-window chrome (three dots) for code snippets.
- **Layout:** mobile-first from 360px; content max-width ~1100px.
- **Motion:** subtle (sections fade/slide in on scroll via `data-reveal` on `Section`, hover lift, pointer-following spotlight on link cards). Always respect `prefers-reduced-motion`.
- **Command palette:** Ctrl+K / Cmd+K or the nav "Jump to" button opens quick navigation to pages, work, articles, profiles and actions (`CommandPalette.astro`, `src/scripts/palette.ts`).
- **Avoid:** autoplay media, heavy canvas/particle backgrounds, third-party tracking widgets, template-looking stock imagery.

---

## 8. Engineering Standards

- TypeScript strict; no `any` without a justifying comment.
- Small, typed, reusable components; semantic HTML.
- Astro `<Image />` for images, always with `alt`.
- Minimal client JS (islands only for typing animation, theme toggle, search, command palette, scroll reveals and card spotlight).
- No new dependency without asking.
- Commit messages: imperative and concise.

---

## 9. Quality Bars

- **Accessibility (WCAG 2.2 AA):** contrast ≥ 4.5:1, visible focus, keyboard navigation, skip link, meaningful link text; emoji are decorative (`aria-hidden`) or paired with text.
- **Performance:** Lighthouse ≥ 95 across all four categories; LCP < 2.5s; CLS < 0.1; self-hosted fonts with `font-display: swap`.
- **SEO:** target searches for "Anand Mohan", "itanand", Frappe/ERPNext DevOps and ERPNext setup. Use the full name "Anand Mohan" (`site.name`) in titles and JSON-LD; keep wording natural, never keyword-stuffed or superlative ("best"). Home has JSON-LD `WebSite` + `Person` (with `knowsAbout` from `expertise` in `site.ts`); `/frappe-erpnext` adds a `Service`. `site.googleSiteVerification` holds the Search Console HTML-tag code. Also: unique title/description per page, Open Graph/Twitter cards (generated OG images), JSON-LD (`Person` on home/about, `Article` on posts), sitemap, robots.txt, canonical URLs, RSS.
- **Privacy:** privacy-friendly analytics (Plausible/Umami) or none. No visitor-counter images.

---

## 10. Commands

```bash
npm install
npm run dev
npm run build
npm run preview
npm run check     # astro check + lint
```

Run `npm run check` and `npm run build` before declaring any task complete.

---

## 11. How Claude Should Work Here

**Do**
- Read this file and `src/data/site.ts` at the start of each task.
- Make focused changes and explain what changed and why.
- Use real content; mark gaps with `TODO:` placeholders and list them in the summary.
- Write copy in Anand's voice: first person, warm, direct, professional.
- Verify mobile and both themes for every UI change.
- Update this file when conventions change.

**Don't**
- Invent projects, clients, metrics, talks, or dates.
- Commit secrets (`GITHUB_TOKEN`) or unprovided personal details.
- Add heavy client-side frameworks or third-party image widgets.
- Restyle unrelated areas while fixing a bug.
- Leave `console.log`, dead code, or broken links.

---

## 12. Build Roadmap

1. [x] Scaffold Astro + Tailwind + MDX, content collections, `site.ts`
2. [x] BaseLayout, Nav, Footer, theme toggle, design tokens
3. [x] Home: TypingHero, SocialBadges, quick facts, What I do
4. [x] Home: TechGrid, Timeline, GithubStats (build-time data)
5. [x] About page
6. [x] Work index + case study template
7. [x] Writing index + article template (TOC, reading time, RSS, Medium link-outs)
8. [x] Talks page
9. [x] Resources page
10. [x] Contact page, 404
11. [x] SEO, OG images, sitemap
12. [x] Accessibility + performance pass
13. [ ] Deploy to GitHub Pages, daily rebuild, custom domain

---

## 13. Content Checklist for Anand

- [x] Tech stack / tools list (taken from LinkedIn)
- [ ] Confirm the data-cleanup items in Section 2
- [ ] 3–6 featured projects with outcomes and links (work, open source, freelance)
- [ ] Medium articles to import or link, plus any new ones
- [ ] Talks list and Unusual Engineer videos (titles, dates, links)
- [ ] 10–20 starter resources
- [ ] Headshot and CV
- [ ] Preferred domain