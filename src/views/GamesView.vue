<script setup>
import { computed, ref } from 'vue'
import { useWorldStore } from '../stores/world'
import GameCard from '../components/GameCard.vue'
import PageHeading from '../components/PageHeading.vue'
import EmptyState from '../components/EmptyState.vue'
const world = useWorldStore()
const genre = ref('All genres')
const query = ref('')
const genres = ['All genres', 'Cozy', 'Farming RPG', 'Horror / Adventure', 'Metroidvania', 'Turn-based RPG']
const games = computed(() => world.games.filter(game => (genre.value === 'All genres' || game.genre.toLowerCase() === genre.value.toLowerCase()) && `${game.title} ${game.studio} ${game.description} ${game.review}`.toLowerCase().includes(query.value.toLowerCase())))
</script>
<template><main class="page wrap"><PageHeading eyebrow="THE INDIE GAME DATABASE" title="Find your next" accent="side quest." description="Browse the archive, filter by genre, and save games for later."/><div class="catalog-tools"><input v-model="query" type="search" placeholder="⌕  Search games, studios, field notes…" aria-label="Search games"><select v-model="genre" aria-label="Filter by genre"><option v-for="item in genres" :key="item">{{ item }}</option></select><span>{{ games.length }} GAMES</span></div><div v-if="games.length" class="game-grid"><GameCard v-for="game in games" :key="game.id" :game="game" :saved="world.saved.includes(game.id)" @toggle="world.toggleSaved(game.id)" /></div><EmptyState v-else message="No signal in this part of the map." link="Reset the archive" to="/games"/></main></template>


