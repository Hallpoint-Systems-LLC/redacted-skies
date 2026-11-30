<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { data as sources } from '../../sources.data'
import { CATEGORY_ORDER } from '../../sourceCategories'

const grouped = computed(() => {
  const map = new Map<string, typeof sources>()

  for (const entry of sources) {
    const list = map.get(entry.category) ?? []
    list.push(entry)
    map.set(entry.category, list)
  }

  const known = CATEGORY_ORDER.filter((name) => map.has(name))
  const extras = [...map.keys()]
    .filter((name) => !(CATEGORY_ORDER as readonly string[]).includes(name))
    .sort((a, b) => a.localeCompare(b))

  return [...known, ...extras].map((category) => ({
    category,
    entries: (map.get(category) ?? []).sort(
      (a, b) => +new Date(b.date) - +new Date(a.date)
    )
  }))
})
</script>

<template>
  <div class="archive-index">
    <section
      v-for="group in grouped"
      :key="group.category"
      class="archive-index__group"
    >
      <h2>{{ group.category }}</h2>
      <div class="archive-index__table-wrap">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Outlet</th>
              <th>Title</th>
              <th>Takeaway</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="entry in group.entries" :key="entry.url">
              <td>
                <time :datetime="entry.date">{{ entry.date }}</time>
              </td>
              <td>{{ entry.outlet }}</td>
              <td>
                <a :href="withBase(entry.url)">{{ entry.title }}</a>
              </td>
              <td>{{ entry.takeaway }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <p v-if="!grouped.length" class="archive-index__empty">
      No published entries yet. See
      <a :href="withBase('/sources/CONTRIBUTING')">how to add a source</a>.
    </p>
  </div>
</template>

<style scoped>
.archive-index__group {
  margin-bottom: 2rem;
}

.archive-index__table-wrap {
  overflow-x: auto;
}

.archive-index__empty {
  color: var(--vp-c-text-2);
}
</style>
