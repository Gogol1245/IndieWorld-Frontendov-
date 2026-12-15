<script setup>
import { ref } from 'vue'
import { useWorldStore } from '../stores/world'
import PageHeading from '../components/PageHeading.vue'
const world = useWorldStore()
const submitted = ref(false)
const title = ref('')
const studio = ref('')
const genre = ref('Cozy')
const description = ref('')
const image = ref('')
const price = ref('')
const link = ref('')
function submitGame() {
  world.addGame({ title: title.value, studio: studio.value, genre: genre.value, description: description.value, image: image.value || 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1658150/36266fbf5c1a8e6a3f0071c10252dcc76ddd7276/header.jpg?t=1793351031', price: price.value || 'View store page', steam: link.value })
  submitted.value = true
}
</script>
<template><main class="page wrap submit-page"><PageHeading eyebrow="DEVELOPER TRANSMISSION / INBOUND" title="Put your game" accent="on the map." description="Add a game card to the archive. Your submission is saved in this browser."/><div class="submit-layout"><form class="submit-form" @submit.prevent="submitGame"><label>GAME TITLE<input v-model="title" required maxlength="60" placeholder="e.g. Mosslight Valley"></label><div class="form-row"><label>STUDIO / DEVELOPER<input v-model="studio" required placeholder="Your team name"></label><label>GENRE<select v-model="genre"><option>Cozy</option><option>Adventure</option><option>Farming RPG</option><option>Horror</option><option>Metroidvania</option><option>Platformer</option><option>Strategy</option></select></label></div><label>SHORT DESCRIPTION<textarea v-model="description" required maxlength="180" rows="3" placeholder="What is the game about? What makes it yours?"></textarea><small class="field-hint">{{ description.length }}/180</small></label><div class="form-row"><label>PRICE / RELEASE STATUS<input v-model="price" placeholder="Free / $14.99 / Coming soon"></label><label>STORE LINK<input v-model="link" type="url" placeholder="https://store.steampowered.com/..." required></label></div><label>ARTWORK IMAGE URL<input v-model="image" type="url" placeholder="Paste a Steam header image URL (optional)"></label><button class="button primary form-submit" type="submit">Transmit game <span>↗</span></button><p class="form-note">✦ The new card appears in the archive and stays on this device.</p><div v-if="submitted" class="success-message">✦ {{ title }} added to the archive. Transmission received.</div></form><aside class="submit-aside"><span class="aside-star">▣</span><h2>Small team.<br>Big <em>universe.</em></h2><p>Independent games start with someone making the thing they wish existed.</p><ul><li>✦ &nbsp; Show what you are building</li><li>✦ &nbsp; Reach curious players</li><li>✦ &nbsp; Find your people</li></ul></aside></div></main></template>



