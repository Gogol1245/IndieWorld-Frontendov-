<script setup>
import NewsCard from '../components/NewsCard.vue'
import PageHeading from '../components/PageHeading.vue'
import { dispatches, stardewGuide } from '../data/dispatches'
</script>
<template>
  <main class="page wrap">
    <PageHeading eyebrow="TRANSMISSIONS FROM THE PIXEL FRONTIER" title="Dispatches from" accent="indie worlds." description="Studio notes, fresh releases, and stories from the people building these strange little universes." />
    <article class="stardew-guide">
      <header class="stardew-guide-heading">
        <span class="news-tag green">FEATURE / DESIGN NOTES</span>
        <h2>{{ stardewGuide.title }}</h2>
        <p>{{ stardewGuide.introduction }}</p>
      </header>
      <div class="stardew-guide-body">
        <img :src="dispatches[0].image" alt="Stardew Valley official Steam artwork" loading="lazy">
        <div class="stardew-guide-copy">
          <section v-for="section in stardewGuide.sections" :key="section.heading">
            <h3>{{ section.heading }}</h3>
            <p>{{ section.body }}</p>
          </section>
          <p class="guide-conclusion">{{ stardewGuide.conclusion }}</p>
          <aside class="guide-sources">
            <b>FURTHER READING</b>
            <a v-for="source in stardewGuide.sources" :key="source.href" :href="source.href" target="_blank" rel="noopener noreferrer">{{ source.label }} ↗</a>
          </aside>
        </div>
      </div>
    </article>
    <div class="news-grid page-news"><NewsCard v-for="story in dispatches" :key="story.title" :story="story" /></div>
  </main>
</template>


