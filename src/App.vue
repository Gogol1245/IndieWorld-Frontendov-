<script setup>
import { RouterLink, RouterView } from 'vue-router'
import { useWorldStore } from './stores/world'
const world = useWorldStore()
</script>
<template>
  <div class="site-shell">
    <div class="announcement"><span class="pixel-star">✦</span> NEW QUESTS. STRANGE WORLDS. INDIE GAMES. <span class="announcement-right">INDEPENDENT GAME ARCHIVE <span>↗</span></span></div>
    <header class="topbar">
      <RouterLink class="brand" to="/" aria-label="Indie World home"><span class="brand-icon">IW</span><span>INDIE<span class="brand-world">WORLD</span><small>INDIE GAME DATABASE</small></span></RouterLink>
      <nav class="main-nav"><RouterLink to="/">Home</RouterLink><RouterLink to="/games">Games</RouterLink><RouterLink to="/dispatches">Dispatches</RouterLink><RouterLink to="/community">Community</RouterLink></nav>
      <div class="nav-actions"><RouterLink class="saved-link" to="/saved">♡ <span>Saved</span><b>{{ world.saved.length }}</b></RouterLink><RouterLink class="submit-button" to="/submit">+ Submit a game</RouterLink></div>
    </header>
    <RouterView />
    <footer class="footer"><RouterLink class="brand footer-brand" to="/"><span class="brand-icon">IW</span><span>INDIE<span class="brand-world">WORLD</span><small>INDIE GAME DATABASE</small></span></RouterLink><p>An independent index of games, studios, and small-team experiments.</p><div><RouterLink to="/community">About</RouterLink><RouterLink to="/submit">Submit your game</RouterLink><a href="mailto:hello@indieworld.example">Contact</a></div><small>© 2026 INDIE WORLD · ARTWORK & PLAYER SCORES: STEAM</small></footer>
  </div>
</template>


