# javarome.github.io

Personal page & résumé of Jérôme Beau — vanilla JS/CSS, built with Vite.

## Develop & build

```bash
npm install
npm run dev      # local dev server
npm run build    # outputs static site to dist/
npm run preview  # serve the production build
```

## Two sites, one build

The same `dist/` serves two sites, selected by hostname (see `src/site.js`):

| Domain | Version | Hosting |
|---|---|---|
| javarome.com | professional résumé (default) | GitHub Pages (`.github/workflows/main.yml`) |
| javarome.org | personal: side projects first, own title & statement | Netlify (`netlify.toml`) |

Two hosts are needed because GitHub Pages allows one custom domain per repository.
Each site also sets the order of its side projects (`projects` in `src/site.js`);
unlisted ones follow: ongoing, then finished, most recently ended first.

Use `?site=personal` or `?site=pro` to force a version locally.

## Structure

```
index.html            Home: introduction and a preview of each page
cv/index.html         Résumé: skills, experience, side projects, education; prints as a condensed PDF
projects/index.html   Side projects, searchable
articles/index.html   Articles, searchable
articles/<slug>/      Articles hosted here, one static page each
public/media/         Project visuals: <name>.webp images, <name>.mp4 silent loops with their .webp poster
public/media/articles/<slug>/   Images of an article
public/avatar.png     Avatar (served at site root as /avatar.png)
src/
  shell.js            Shared by all pages: site & language detection, header, footer, translations, URL parameters
  home.js             Home page
  cv.js, render.js    Résumé page: by-skill filter and rendering
  projects.js         Side projects page
  articles-page.js    Articles page
  article.js          Page of an article: chips, neighbours, link to its original
  code.js             Code excerpts of an article, as read-only CodeMirror editors
  toc.js              Structure of an article, beside it, or unfolding from a label at the top right;
                      the current section follows the scroll in CSS only
                      (`scroll-target-group`, `:target-current`), other browsers just show no highlight
  filter.js           Search by text and chips, used by both lists
  cards.js            Project, article and experience cards
  media.js            Project visuals, enlarged after 1.5 s of hover with a view transition
  live.js             Live sites shown in the enlarged view (`live` in `SIDE`), loaded ahead out of sight
  tags.js, dates.js, dom.js, early.js   Smaller building blocks
  site.js             Professional / personal sites: page, link and project order
  data.js             Résumé content (links, work, side projects, education, translations)
  articles.js         Articles (title, URL, date, subjects, summaries) and the sites listing each of them
  skills.js           Skill catalogue (name, URL, category, description) + implied-skill graph
  background.js       Animated WebGL gradient background
  styles.css          All styles, print included
```

## Notes

- **Language** is auto-detected from the browser (`navigator.language`); `?lang=fr`
  or `?lang=en` forces one.
- **Printable résumé**: print `/cv/` (or use its button) to get a condensed A4 version. An active skill
  filter applies to the printed version too.
- **Résumé filter** (`/cv/?skill=Java`): filters skills, experiences, side projects and education by skill
  name (implied skills included).
- **Project and article search** (`?q=text&tags=a,b`): an item must contain every word and carry every
  selected chip.
- **Skill cloud**: in the résumé, tag size reflects how many projects a skill was practised on.
- **Former addresses** (`/?skill=…`, `/#experience`, `/#projects`…) lead to the matching page.
- **"I started earlier"** opens a retro CRT terminal overlay, closed by clicking anywhere or pressing Esc.

## Editing content

- **Articles**: write `articles/<slug>/index.html` (copy an existing one: head, `<article class="card post">`,
  code as `<pre><code class="language-ts">`, or html, scss, json, sh, pascal, text), then
  add an entry to `src/articles.js`: `topic`, `tags` and `sk` (skills) are its chips, `sites` says where it is listed.
  javarome.com only lists those of medium.com/@javarome. An article hosted elsewhere only needs the entry, with its `url`.
- **Project visuals**: the `media` of a project in `src/data.js` is a `video`, an `image` or a `code` excerpt.

All résumé data lives in `src/data.js` (and skill definitions in `src/skills.js`).
Add or edit an experience/project there; the page re-renders automatically.
