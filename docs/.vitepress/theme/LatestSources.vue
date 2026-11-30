<script setup lang="ts">
import { withBase } from 'vitepress'
import { data as sources } from '../../sources.data'

const latest = sources.slice(0, 6)
</script>

<template>
  <section class="latest-sources">
    <div class="latest-sources__inner">
      <p class="latest-sources__eyebrow">Archive · newest first</p>
      <h2 class="latest-sources__title">Latest entries</h2>
      <p class="latest-sources__lede">
        Summaries of published reporting. Each entry states what the source concluded and links out.
      </p>

      <ul v-if="latest.length" class="latest-sources__list">
        <li v-for="entry in latest" :key="entry.url" class="latest-sources__item">
          <a class="latest-sources__link" :href="withBase(entry.url)">
            <span class="latest-sources__meta">
              <time :datetime="entry.date">{{ entry.date }}</time>
              <span aria-hidden="true"> · </span>
              <span>{{ entry.outlet }}</span>
              <span aria-hidden="true"> · </span>
              <span>{{ entry.category }}</span>
            </span>
            <span class="latest-sources__headline">{{ entry.title }}</span>
            <span v-if="entry.takeaway" class="latest-sources__takeaway">{{
              entry.takeaway
            }}</span>
          </a>
        </li>
      </ul>

      <p v-else class="latest-sources__empty">No entries yet.</p>

      <p class="latest-sources__more">
        <a :href="withBase('/sources/')">Browse the full archive →</a>
      </p>
    </div>
  </section>
</template>

<style scoped>
.latest-sources {
  padding: 1.5rem 24px 3.5rem;
  border-top: 1px solid var(--vp-c-divider);
  background: linear-gradient(
    180deg,
    var(--vp-c-bg-alt) 0%,
    var(--vp-c-bg) 55%
  );
}

.latest-sources__inner {
  max-width: 960px;
  margin: 0 auto;
}

.latest-sources__eyebrow {
  font-family: var(--rs-mono, ui-monospace, monospace);
  font-size: 0.72rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--rs-stamp, #c45c26);
  margin: 0 0 0.5rem;
}

.latest-sources__title {
  font-size: 1.5rem;
  font-weight: 650;
  letter-spacing: -0.02em;
  margin: 0 0 0.4rem;
  color: var(--vp-c-text-1);
}

.latest-sources__lede {
  margin: 0 0 1.5rem;
  color: var(--vp-c-text-2);
  max-width: 40rem;
  line-height: 1.55;
}

.latest-sources__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.latest-sources__item {
  margin: 0;
}

.latest-sources__link {
  display: block;
  text-decoration: none;
  padding: 0.9rem 1rem;
  border-left: 3px solid var(--vp-c-brand-1);
  background: var(--vp-c-bg-soft);
  transition: border-color 0.2s ease, background 0.2s ease;
}

.latest-sources__link:hover {
  border-left-color: var(--rs-stamp, #c45c26);
  background: var(--vp-c-bg-elv);
}

.latest-sources__meta {
  display: block;
  font-family: var(--rs-mono, ui-monospace, monospace);
  font-size: 0.72rem;
  letter-spacing: 0.04em;
  color: var(--vp-c-text-3);
  margin-bottom: 0.35rem;
}

.latest-sources__headline {
  display: block;
  color: var(--vp-c-text-1);
  font-weight: 600;
  font-size: 1.05rem;
  line-height: 1.35;
}

.latest-sources__takeaway {
  display: block;
  margin-top: 0.35rem;
  color: var(--vp-c-text-2);
  font-size: 0.9rem;
  line-height: 1.45;
}

.latest-sources__empty,
.latest-sources__more {
  margin: 1.25rem 0 0;
  color: var(--vp-c-text-2);
}

.latest-sources__more a {
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.latest-sources__more a:hover {
  text-decoration: underline;
}
</style>
