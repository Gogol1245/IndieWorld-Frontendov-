<script setup>
defineProps({ story: Object })
</script>
<template><article class="news-card"><div class="news-image" :style="{ backgroundImage: `url('${story.image}')` }"><span :class="['news-tag', story.color]">{{ story.category }}</span><span class="news-arrow">↗</span></div><div class="news-meta">{{ story.date }} <span>·</span> FIELD DISPATCH</div><h3>{{ story.title }}</h3><p v-if="story.summary" class="news-summary">{{ story.summary }}</p><span class="news-credit">GAME ART VIA STEAM</span></article></template>


