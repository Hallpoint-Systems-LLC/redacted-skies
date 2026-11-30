# Archive

<p class="classification">Classification: REAL PRESS // CLEARANCE: PUBLIC</p>

<div class="file-stamp">SOURCE ARCHIVE</div>

<p class="source-badge">Published journalism &amp; science reporting — summarized + linked</p>

Redacted Skies collects **real external articles** — press clippings, science writeups, and reputable reporting on UAP and the search for life beyond Earth.

Each page summarizes what the source concluded, then links out. Categories with no entries are hidden; new groups (for example Government & Disclosure, or Hearings & Documents) appear automatically once an article uses that `category` in frontmatter.

## Open clippings

<ArchiveIndex />

## How this archive works

<div class="dossier-meta">

<strong>DESK:</strong> <code>SOURCES // REDACTED SKIES</code><br>
<strong>PROTOCOL:</strong> <code>SUMMARIZE + LINK OUT // NO FULL-TEXT REPUBLISH</code><br>
<strong>POLICY:</strong> <code>REAL PUBLISHED SOURCES ONLY</code><br>
<strong>SORT:</strong> <code>NEWEST FIRST BY FRONTMATTER DATE</code>

</div>

1. One markdown page per article (`docs/sources/<slug>.md`).
2. Frontmatter: `title`, `date`, `outlet`, `author`, `externalUrl`, `category`, `takeaway`, `tags`.
3. Accurate summary of what researchers/journalists concluded — no invented claims.
4. Prominent outbound link to the original; never paste the full article.
5. Home and this index load entries via VitePress `createContentLoader` (`docs/sources.data.ts`) — new pages appear automatically after you add frontmatter and a sidebar link.

Adding another clipping? See [CONTRIBUTING](/sources/CONTRIBUTING).
