<script setup>
import { useWorldStore } from '../stores/world'
import GameCard from '../components/GameCard.vue'
import PageHeading from '../components/PageHeading.vue'
import EmptyState from '../components/EmptyState.vue'
const world = useWorldStore()
</script>
<template><main class="page wrap"><PageHeading eyebrow="SAVED FOR YOUR NEXT SESSION" title="Your personal" accent="backlog." :description="world.saved.length ? 'The games you bookmarked for a later run.' : 'No saves yet. Bookmark a game and it will wait here for you.'"/><div v-if="world.savedGames.length" class="game-grid"><GameCard v-for="game in world.savedGames" :key="game.id" :game="game" :saved="true" @toggle="world.toggleSaved(game.id)" /></div><EmptyState v-else message="♡ / INVENTORY EMPTY" link="Browse the archive" to="/games"/></main></template>


