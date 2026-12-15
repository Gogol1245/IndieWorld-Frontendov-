<script setup>
import { RouterLink } from 'vue-router'
import PageHeading from '../components/PageHeading.vue'
</script>
<template><main class="page wrap community-page"><PageHeading eyebrow="PLAYERS MAKE THE PARTY" title="A gathering place for" accent="indie people." description="Indie World connects the people who make independent games with the people who love getting lost in them."/><div class="community-grid"><article><span>🎮</span><h2>Find your next favorite</h2><p>Explore hand-picked games by genre, mood, or the notes we left in the margins.</p><RouterLink to="/games">Open the archive →</RouterLink></article><article><span>✍</span><h2>Put your game on the map</h2><p>Share what you are making and give curious players a new world to discover.</p><RouterLink to="/submit">Submit a game →</RouterLink></article><article><span>✉</span><h2>Get the dispatch</h2><p>A small weekly roundup of indie finds, studio notes, and strange ideas.</p><RouterLink to="/dispatches">Read dispatches →</RouterLink></article></div><div class="community-banner"><div><span class="eyebrow">DEVELOPER TRANSMISSION</span><h2>Your game.<br>In the archive.</h2></div><RouterLink class="button primary" to="/submit">Start here <span>→</span></RouterLink></div></main></template>


