<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useWorldStore } from '../stores/world'
import GameCard from '../components/GameCard.vue'
import NewsCard from '../components/NewsCard.vue'
import SectionHeading from '../components/SectionHeading.vue'
const world = useWorldStore()
const activeGenre = ref('All')
const genres = ['All', 'Cozy', 'RPG', 'Horror', 'Metroidvania']
const genreMap = { Cozy: ['cozy'], RPG: ['rpg'], Horror: ['horror'], Metroidvania: ['metroidvania'] }
const filteredGames = computed(() => activeGenre.value === 'All' ? world.games.slice(0, 4) : world.games.filter(game => genreMap[activeGenre.value]?.some(tag => `${game.genre} ${game.title}`.toLowerCase().includes(tag))).slice(0, 4))
const news = [
 { category: 'DEV LOG', date: 'DEC 12, 2026', title: 'Moonstone Island: building a life across 100 floating islands', image: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1658150/36266fbf5c1a8e6a3f0071c10252dcc76ddd7276/header.jpg?t=1793351031', color: 'purple' },
 { category: 'PIXEL ART', date: 'DEC 10, 2026', title: 'Why Fields of Mistria makes every season feel alive', image: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2142790/f65314989c7779a45a674bcc950092eed32c0b0f/header.jpg?t=1785944891', color: 'green' },
 { category: 'WEEKLY PICKS', date: 'DEC 08, 2026', title: 'Six indie worlds worth getting lost in this week', image: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1562430/header.jpg?t=1793158823', color: 'orange' },
]
function subscribe(event) {
  const form = event.target
  if (form.reportValidity()) { window.alert('Demo form only: connect a mailing-list service to collect sign-ups.'); form.reset() }
}
</script>
<template>
  <main>
    <section class="hero wrap">
      <div class="hero-copy"><div class="eyebrow"><span class="live-dot"></span> INDIE GAME DATABASE / ONLINE</div><h1>Find your next<br><span>side quest.</span><i>✦</i></h1><p>Farming sims, haunted seas, and pixel RPGs. An index of games worth your time.</p><div class="hero-buttons"><RouterLink class="button primary" to="/games">Browse the archive <span>→</span></RouterLink><RouterLink class="button ghost" to="/submit">Submit your game <span>↗</span></RouterLink></div><div class="hero-stats"><div><b>{{ world.games.length }}</b><small>GAMES IN THE INDEX</small></div><div><b>4</b><small>GENRE FILTERS</small></div><div><b>{{ world.games.length }}</b><small>STORE LINKS</small></div></div></div>
      <div class="hero-art"><div class="hero-image" role="img" aria-label="Moonstone Island Steam game artwork"></div><div class="art-label label-one">✦ &nbsp; CURRENTLY EXPLORING</div><div class="art-label label-two">PRESS START <span>▶</span></div><div class="hero-note"><span>✿</span><div><b>RADAR PICK / 001</b><small>Moonstone Island</small></div><span class="note-arrow">↗</span></div><span class="pixel-deco deco-a">✳</span><span class="pixel-deco deco-b">✦</span></div>
    </section>
    <section class="genre-strip"><div class="wrap genre-inner"><b>CHOOSE YOUR QUEST</b><div class="genre-list"><button v-for="(genre, i) in genres" :key="genre" :class="{ selected: activeGenre === genre }" @click="activeGenre = genre"><span>{{ ['▣','✿','⚔','☠','◇'][i] }}</span>{{ genre }}</button></div><RouterLink to="/games">ALL GENRES <span>→</span></RouterLink></div></section>
    <section class="section wrap"><SectionHeading :eyebrow="`THE GAME ARCHIVE / 01—${world.games.length}`" title="Games on the" accent="radar" link="Browse all" to="/games"/><div class="game-grid"><GameCard v-for="game in filteredGames" :key="game.id" :game="game" :saved="world.saved.includes(game.id)" @toggle="world.toggleSaved(game.id)" /></div></section>
    <section class="feature-band"><div class="wrap feature-inner"><div class="feature-pixel">▣</div><div><span class="eyebrow">DEVELOPER CHANNEL / OPEN</span><h2>Got a build?<br><em>Send it to the archive.</em></h2><p>Add a description and a store link. Give curious players a new game to check out.</p><RouterLink class="button light" to="/submit">Add a listing <span>↗</span></RouterLink></div><div class="feature-stamp">INSERT<br>COIN<br><b>✳</b><br>PLAY</div></div></section>
    <section class="section wrap news-section"><SectionHeading eyebrow="FROM THE PIXEL PRESS / LATEST" title="Dispatches from" accent="the frontier" link="All dispatches" to="/dispatches"/><div class="news-grid"><NewsCard v-for="story in news" :key="story.title" :story="story" /></div></section>
    <section class="newsletter wrap"><div><span class="eyebrow">TRANSMISSION INCOMING</span><h2>Good games. Low noise.</h2><p>A small weekly dispatch of indie finds and dev stories.</p></div><form @submit.prevent="subscribe"><label class="sr-only" for="email">Your email address</label><input id="email" type="email" placeholder="you@email.com" required><button type="submit">Get the dispatch <span>→</span></button></form></section>
  </main>
</template>


