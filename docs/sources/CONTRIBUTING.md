# Adding a source

<p class="classification">Classification: INTERNAL // CLEARANCE: EDITOR</p>

<div class="file-stamp">SOURCES PROTOCOL</div>

Redacted Skies is a **real-sources-only** archive. Every page under `docs/sources/` must summarize a published external article and link out. Do not invent cases, people, dates, documents, or quotes.

## 1. Create a page

Path: `docs/sources/<slug>.md`  
Slug from the topic, e.g. `beta-pictoris-b-radio-signals.md`.

### Frontmatter template

```yaml
---
title: Short internal title
date: YYYY-MM-DD
outlet: Publication name
author: Author name
externalUrl: https://example.com/original-article
category: Science
takeaway: "One-line summary of what the source concluded"
tags:
  - topic-one
  - topic-two
---
```

### Categories

Use an existing category when it fits. Preferred names (rendered only when at least one entry uses them):

- `Government & Disclosure`
- `Hearings & Documents`
- `Claims & Testimony`
- `Science`
- `Sightings`

A new category string is fine when none of the above fit — it will appear on the archive index automatically (sorted after the preferred list). Do **not** add placeholder or example entries.

`date`, `category`, and `takeaway` also feed the home-page “Latest entries” list and the archive index via `docs/sources.data.ts`. You do **not** need to hand-edit those listings. Preferred category order lives in `docs/sourceCategories.ts`.

## 2. Page body checklist

- Stamp it as **real press** (`Classification: REAL PRESS`, `source-badge`, file stamp `PRESS CLIPPING`).
- Light Redacted Skies framing is fine; **never invent conclusions** or claim aliens unless the source does (and even then, quote carefully).
- Accurate summary + key facts table.
- **Prominent outbound link** to the original.
- Optional “Related on Redacted Skies” links to other real archive pages only.
- **Do not** paste the full article (copyright). Summarize + link out.

## 3. Nav / sidebar

1. Add the page under the **Archive** group in `docs/.vitepress/config.ts` (sidebar). Nav already points at `/sources/`.
2. Tag the page frontmatter so related clippings stay findable (e.g. `exoplanet`, `sighting`, `uap`, place names).

Home and `/sources/` pick up new articles from frontmatter automatically. The sidebar list is the one hand-maintained step so the doc outline stays tidy.

## 4. Policy

| Allowed | Not allowed |
| --- | --- |
| Published journalism, science press, official hearing records with a public URL | Invented dossiers, composite witnesses, fictional case IDs |
| Accurate summaries + outbound links | Full-text republication |
| Stating the source’s mundane conclusion when that is what they reported | Overclaiming alien contact the source did not claim |

If it isn’t a published external source with a URL, it doesn’t belong in this repo’s site content.

## 5. Suggest without writing markdown

Open an issue: [Hallpoint-Systems-LLC/redacted-skies/issues](https://github.com/Hallpoint-Systems-LLC/redacted-skies/issues).
