import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'

const steamArtwork = {
  1658150: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1658150/36266fbf5c1a8e6a3f0071c10252dcc76ddd7276/header.jpg?t=1793351031',
  1594940: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1594940/cdaec3842335106c3d5dfe91997e2465b239f2f4/header.jpg?t=1789450035',
  1562430: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1562430/header.jpg?t=1793158823',
  2142790: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2142790/f65314989c7779a45a674bcc950092eed32c0b0f/header.jpg?t=1785944891',
  1030300: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1030300/825cc71ed73a41c2c172be2ed8c4d970838a4720/header.jpg?t=1797001238',
  1244090: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1244090/2e96ccd2714fafb5a8df7ddd97ff01fef2096b29/header.jpg?t=1796951944',
}
const steamImage = id => steamArtwork[id] || steamArtwork[1658150]
const steamPage = id => `https://store.steampowered.com/app/${id}/`

const initialGames = [
  { id: 1, title: 'Moonstone Island', studio: 'Studio Supersoft', genre: 'Cozy RPG', description: 'Build a home among 100 floating islands, befriend Spirits, and learn alchemy.', image: steamImage(1658150), price: 'View on Steam', rating: '85% positive', review: 'A breezy mash-up of life sim, creature collecting, and deck-building. The island-hopping gives the familiar farming loop a real sense of discovery; its many systems can take a little time to click.', steam: steamPage(1658150), featured: true },
  { id: 2, title: 'Little Witch in the Woods', studio: 'SUNNY SIDE UP', genre: 'Cozy Adventure', description: 'Play apprentice witch Ellie: brew potions, explore the woods, and help the village.', image: steamImage(1594940), price: 'View on Steam', rating: '90% positive', review: 'Its pixel-art forest feels like a storybook you can wander through. Potion crafting and small village quests are the draw, though this one is happiest when you slow down for character dialogue.', steam: steamPage(1594940) },
  { id: 3, title: 'DREDGE', studio: 'Black Salt Games', genre: 'Horror / Adventure', description: 'Fish a remote archipelago, upgrade your trawler, and uncover what waits in the fog.', image: steamImage(1562430), price: 'View on Steam', rating: '96% positive', review: 'A wonderfully tight fishing loop becomes a low-key cosmic horror story. Every trip asks you to risk one more catch before night falls; the tension and atmosphere do most of the heavy lifting.', steam: steamPage(1562430) },
  { id: 4, title: 'Fields of Mistria', studio: 'NPC Studio', genre: 'Farming RPG', description: 'Restore a village, grow a magical farm, and get to know its many residents.', image: steamImage(2142790), price: 'View on Steam', rating: '97% positive', review: 'A sharp, expressive pixel-art farming RPG with a lively cast and a generous amount to do. Magic and seasonal village events make the routine feel fresh; the big appeal is watching the town grow with you.', steam: steamPage(2142790) },
  { id: 5, title: 'Hollow Knight: Silksong', studio: 'Team Cherry', genre: 'Metroidvania', description: 'Guide Hornet through a vast, haunted kingdom of silk, song, and dangerous foes.', image: steamImage(1030300), price: 'View on Steam', rating: '93% positive', review: 'Hornet’s fast, precise movement gives this hand-drawn metroidvania its own rhythm. Its demanding fights and layered world reward curiosity and practice, so expect a real challenge alongside the gorgeous art.', steam: steamPage(1030300) },
  { id: 6, title: 'Sea of Stars', studio: 'Sabotage Studio', genre: 'Turn-based RPG', description: 'Two Solstice Warriors combine sun and moon magic in a colorful classic-style RPG.', image: steamImage(1244090), price: 'View on Steam', rating: '88% positive', review: 'A bright, lovingly animated turn-based RPG with timed attacks that keep encounters hands-on. Exploration and presentation are its strongest cards; the story leans into familiar genre beats with plenty of charm.', steam: steamPage(1244090) },
]

export const useWorldStore = defineStore('world', () => {
  const saved = ref(JSON.parse(localStorage.getItem('indieworld-saved') || '[]'))
  const storedGames = JSON.parse(localStorage.getItem('indieworld-games') || 'null')
  const games = ref(storedGames?.length ? storedGames.map(oldGame => {
    const currentGame = initialGames.find(game => game.id === oldGame.id)
    return currentGame
      ? { ...oldGame, ...currentGame }
      : { ...oldGame, rating: oldGame.rating || 'NEW', review: oldGame.review || 'Just added to the archive. Be the first to share your take.' }
  }) : initialGames)
  const savedGames = computed(() => games.value.filter(game => saved.value.includes(game.id)))

  watch(saved, value => localStorage.setItem('indieworld-saved', JSON.stringify(value)), { deep: true })
  watch(games, value => localStorage.setItem('indieworld-games', JSON.stringify(value)), { deep: true })

  function toggleSaved(id) {
    saved.value = saved.value.includes(id)
      ? saved.value.filter(item => item !== id)
      : [...saved.value, id]
  }

  function addGame(game) {
    games.value.unshift({
      ...game,
      id: Date.now(),
      rating: 'NEW',
      review: 'Just added to the archive. Be the first to share your take.',
    })
  }

  return { games, saved, savedGames, toggleSaved, addGame }
})
