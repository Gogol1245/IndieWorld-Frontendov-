<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useWorldStore } from '../stores/world'
import GameCard from '../components/GameCard.vue'
import NewsCard from '../components/NewsCard.vue'
import SectionHeading from '../components/SectionHeading.vue'
import { dispatches } from '../data/dispatches'
const world = useWorldStore()
const activeGenre = ref('All')
const genres = ['All', 'Cozy', 'RPG', 'Horror', 'Metroidvania', 'Roguelike', 'Platformer', 'Deckbuilder', 'Sandbox']
const genreIcons = { All: '▣', Cozy: '✿', RPG: '⚔', Horror: '☠', Metroidvania: '◇', Roguelike: '✴', Platformer: '▰', Deckbuilder: '▤', Sandbox: '⬚' }
const genreMap = {
  Cozy: ['cozy', 'farming'],
  RPG: ['rpg'],
  Horror: ['horror', 'dredge'],
  Metroidvania: ['metroidvania', 'dead cells', 'hollow knight'],
  Roguelike: ['roguelike', 'hades', 'balatro', 'slay the spire'],
  Platformer: ['platformer', 'celeste', 'cuphead'],
  Deckbuilder: ['deckbuilder', 'balatro', 'slay the spire'],
  Sandbox: ['sandbox', 'terraria'],
}
const filteredGames = computed(() => activeGenre.value === 'All'
  ? world.games.filter(game => game.underTheRadar).slice(0, 4)
  : world.games.filter(game => genreMap[activeGenre.value]?.some(tag => `${game.genre} ${game.title}`.toLowerCase().includes(tag))).slice(0, 4))
const news = dispatches.slice(0, 3)
function subscribe(event) {
  const form = event.target
  if (form.reportValidity()) { window.alert('Demo form only: connect a mailing-list service to collect sign-ups.'); form.reset() }
}
</script>
<template>
  <main>
    <section class="hero wrap">
      <div class="hero-copy"><div class="eyebrow"><span class="live-dot"></span> INDIE GAME DATABASE / ONLINE</div><h1>Find your next<br><span>side quest.</span><i>✦</i></h1><p>Farming sims, haunted seas, and pixel RPGs. An index of games worth your time.</p><div class="hero-buttons"><RouterLink class="button primary" to="/games">Browse the archive <span>→</span></RouterLink><RouterLink class="button ghost" to="/submit">Submit your game <span>↗</span></RouterLink></div><div class="hero-stats"><div><b>{{ world.games.length }}</b><small>GAMES IN THE INDEX</small></div><div><b>{{ genres.length - 1 }}</b><small>GENRE FILTERS</small></div><div><b>{{ world.games.length }}</b><small>STORE LINKS</small></div></div></div>
      <div class="hero-art"><div class="hero-image" role="img" aria-label="Moonstone Island Steam game artwork"></div><div class="art-label label-one">✦ &nbsp; CURRENTLY EXPLORING</div><div class="art-label label-two">PRESS START <span>▶</span></div><div class="hero-note"><span>✿</span><div><b>RADAR PICK / 001</b><small>Moonstone Island</small></div><span class="note-arrow">↗</span></div><span class="pixel-deco deco-a">✳</span><span class="pixel-deco deco-b">✦</span></div>
    </section>
    <section class="genre-strip"><div class="wrap genre-inner"><b>CHOOSE YOUR QUEST</b><div class="genre-list"><button v-for="genre in genres" :key="genre" :class="{ selected: activeGenre === genre }" @click="activeGenre = genre"><span>{{ genreIcons[genre] }}</span>{{ genre }}</button></div><RouterLink to="/games">ALL GENRES <span>→</span></RouterLink></div></section>
    <section class="section wrap"><SectionHeading :eyebrow="activeGenre === 'All' ? `UNDER THE RADAR / ${world.games.filter(game => game.underTheRadar).length} PICKS` : `THE GAME ARCHIVE / ${world.games.length} GAMES`" :title="activeGenre === 'All' ? 'Hidden games on the' : 'Games on the'" accent="radar" link="Browse all" to="/games"/><div class="game-grid"><GameCard v-for="game in filteredGames" :key="game.id" :game="game" :saved="world.saved.includes(game.id)" @toggle="world.toggleSaved(game.id)" /></div></section>
    <section class="feature-band"><div class="wrap feature-inner"><div class="feature-pixel">▣</div><div><span class="eyebrow">DEVELOPER CHANNEL / OPEN</span><h2>Got a build?<br><em>Send it to the archive.</em></h2><p>Add a description and a store link. Give curious players a new game to check out.</p><RouterLink class="button light" to="/submit">Add a listing <span>↗</span></RouterLink></div><div class="feature-stamp">INSERT<br>COIN<br><b>✳</b><br>PLAY</div></div></section>
    <section class="section wrap news-section"><SectionHeading eyebrow="FROM THE PIXEL PRESS / LATEST" title="Dispatches from" accent="the frontier" link="All dispatches" to="/dispatches"/><div class="news-grid"><NewsCard v-for="story in news" :key="story.title" :story="story" /></div></section>
    <section class="newsletter wrap"><div><span class="eyebrow">TRANSMISSION INCOMING</span><h2>Good games. Low noise.</h2><p>A small weekly dispatch of indie finds and dev stories.</p></div><form @submit.prevent="subscribe"><label class="sr-only" for="email">Your email address</label><input id="email" type="email" placeholder="you@email.com" required><button type="submit">Get the dispatch <span>→</span></button></form></section>
  </main>
</template>


