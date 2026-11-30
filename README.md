# Redacted Skies

**A curated archive of real reporting on UAP and the search for extraterrestrial life.**

**Live:** https://witty-desert-0e0aa7810.5.azurestaticapps.net/

Redacted Skies summarizes published journalism and science coverage — honestly, respectfully, and always with a link to the original. No invented cases, people, dates, documents, or quotes. Tone keeps a quiet declassified-file aesthetic; the facts stay with the sources.

Built with [VitePress](https://vitepress.dev) (Vue 3) and ready for [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/).

## Local development

Requirements: Node.js 18+ (20+ recommended) and npm.

```bash
npm install
npm run dev
```

Dev server defaults to `http://localhost:5173`.

## Build & preview

```bash
npm run build
npm run preview
```

| Script | Command | Purpose |
| --- | --- | --- |
| `dev` | `vitepress dev docs` | Local hot-reload server |
| `build` | `vitepress build docs` | Production static build |
| `preview` | `vitepress preview docs` | Preview the production build |

**Build output directory:** `docs/.vitepress/dist`

That folder is what Azure Static Web Apps (and any static host) should serve. It is gitignored.

## Project layout

```
.
├── docs/                      # VitePress site root
│   ├── .vitepress/
│   │   ├── config.ts          # Theme, nav, sidebar, dark archive vibe
│   │   └── theme/             # Custom CSS + LatestSources / ArchiveIndex
│   ├── public/                # Favicon, logo, OG placeholder, SWA config
│   ├── sources/               # Real press clippings — summarize + link out
│   │   ├── index.md           # Archive index (auto-grouped by category)
│   │   ├── CONTRIBUTING.md    # How to add the next article
│   │   └── *.md               # One page per external article
│   ├── sources.data.ts        # createContentLoader for home + archive lists
│   ├── sourceCategories.ts    # Preferred category display order
│   ├── index.md               # Home hero + latest entries
│   └── about.md               # What the archive is / how to suggest a source
├── .github/workflows/
│   └── azure-static-web-apps-witty-desert-0e0aa7810.yml
├── package.json
└── README.md
```

## Azure Static Web Apps setup

1. **Create a Static Web App** in the Azure Portal (or via CLI).
2. Connect this GitHub repository (or deploy with a deployment token).
3. Add a repository secret named **`AZURE_STATIC_WEB_APPS_API_TOKEN_WITTY_DESERT_0E0AA7810`** with the deployment token from the Azure SWA resource (Manage deployment token).
4. Push (or merge) to `main`. The workflow in `.github/workflows/azure-static-web-apps-witty-desert-0e0aa7810.yml` builds and deploys.

### Workflow path settings (must match this repo)

| Setting | Value |
| --- | --- |
| `app_location` | `/` (repo root — where `package.json` lives) |
| `api_location` | `""` (no API) |
| `output_location` | `docs/.vitepress/dist` |
| `app_build_command` | `npm run build` |

Triggers: push to `main` only (no pull-request preview deploys).

`docs/public/staticwebapp.config.json` is copied into the build output. It sets a 404 navigation fallback only — **not** an SPA rewrite to `index.html`, so VitePress multi-page routes keep working.

## Content map

- **Home** — brand hero, what the archive is, latest entries (auto from frontmatter)
- **Archive (`/sources/`)** — real external articles grouped by category (only non-empty groups)
- **About** — policy, selection rules, GitHub issues link for suggestions
- **Contribute** — steps to add a clipping

### Adding a real article

1. Add `docs/sources/<slug>.md` with frontmatter (`title`, `date`, `outlet`, `author`, `externalUrl`, `category`, `takeaway`, `tags`).
2. Summarize accurately; link to the original; do **not** paste full article text.
3. Add the page under the **Archive** sidebar group in `docs/.vitepress/config.ts`.
4. Home and `/sources/` update automatically via `docs/sources.data.ts`.

Details: [`docs/sources/CONTRIBUTING.md`](docs/sources/CONTRIBUTING.md).

## License

MIT — see project license if added. Archive pages summarize third-party journalism and link out; they are not full-text reprints.
