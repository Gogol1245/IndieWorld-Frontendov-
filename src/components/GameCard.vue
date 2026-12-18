<script setup>
defineProps({
  game: { type: Object, required: true },
  saved: { type: Boolean, default: false },
})
defineEmits(['toggle'])
</script>
<template>
  <article class="game-card">
    <div class="game-cover"><img :src="game.image" :alt="`${game.title} official game artwork`" loading="lazy"><span class="game-genre">{{ game.genre }}</span><button class="save-button" :class="{ saved }" :aria-label="saved ? 'Remove from saved games' : 'Save game'" @click="$emit('toggle')">{{ saved ? '♥' : '♡' }}</button><span v-if="game.featured" class="featured-tag">✦ RADAR PICK</span></div>
    <div class="game-info">
      <div class="game-title-row"><h3>{{ game.title }}</h3></div>
      <small>{{ game.studio }}</small>
      <p>{{ game.description }}</p>
      <div v-if="game.rating" class="steam-score">
        <span>{{ game.scoreLabel || (game.rating === 'NEW' ? 'NEW SUBMISSION' : 'STEAM REVIEWS') }}</span>
        <b>{{ game.rating === 'NEW' ? '★ NEW' : `★ ${game.rating}` }}</b>
      </div>
      <div v-if="game.peakPlayers" class="player-peak">
        <span>STEAMDB ALL-TIME PEAK</span>
        <a :href="game.steamDb" target="_blank" rel="noopener noreferrer">{{ game.peakPlayers.toLocaleString('en-US') }} players ↗</a>
      </div>
      <div class="editor-review"><span>INDIE WORLD REVIEW</span><p>{{ game.review }}</p></div>
      <div class="game-bottom"><span>PC · {{ game.platform || 'STEAM' }}</span><a :href="game.steam" target="_blank" rel="noopener noreferrer">{{ game.storeLabel || 'Open Steam page' }} <span>↗</span></a></div>
    </div>
  </article>
</template>
