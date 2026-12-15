<script setup>
defineProps({
  game: { type: Object, required: true },
  saved: { type: Boolean, default: false },
})
defineEmits(['toggle'])
</script>
<template>
  <article class="game-card">
    <div class="game-cover"><img :src="game.image" :alt="`${game.title} official Steam artwork`" loading="lazy"><span class="game-genre">{{ game.genre }}</span><button class="save-button" :class="{ saved }" :aria-label="saved ? 'Remove from saved games' : 'Save game'" @click="$emit('toggle')">{{ saved ? '♥' : '♡' }}</button><span v-if="game.featured" class="featured-tag">✦ RADAR PICK</span></div>
    <div class="game-info"><div class="game-title-row"><h3>{{ game.title }}</h3></div><small>{{ game.studio }}</small><p>{{ game.description }}</p><div class="steam-score"><span>{{ game.rating === 'NEW' ? 'NEW SUBMISSION' : 'STEAM REVIEWS' }}</span><b>{{ game.rating === 'NEW' ? '★ NEW' : `★ ${game.rating}` }}</b></div><div class="editor-review"><span>INDIE WORLD REVIEW</span><p>{{ game.review }}</p></div><div class="game-bottom"><span>PC · STEAM</span><a :href="game.steam" target="_blank" rel="noopener noreferrer">Open Steam page <span>↗</span></a></div></div>
  </article>
</template>
