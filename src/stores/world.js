import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'

const steamArtwork = {
  1658150: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1658150/36266fbf5c1a8e6a3f0071c10252dcc76ddd7276/header.jpg?t=1793351031',
  1594940: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1594940/cdaec3842335106c3d5dfe91997e2465b239f2f4/header.jpg?t=1789450035',
  1562430: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1562430/header.jpg?t=1793158823',
  2142790: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2142790/f65314989c7779a45a674bcc950092eed32c0b0f/header.jpg?t=1785944891',
  1030300: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1030300/825cc71ed73a41c2c172be2ed8c4d970838a4720/header.jpg?t=1797001238',
  1244090: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1244090/2e96ccd2714fafb5a8df7ddd97ff01fef2096b29/header.jpg?t=1796951944',
  413150: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/413150/header.jpg',
  504230: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/504230/header.jpg',
  1145360: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1145360/header.jpg',
  105600: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/105600/header.jpg',
  391540: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/391540/header.jpg',
  268910: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/268910/header.jpg',
  588650: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/588650/header.jpg',
  1868140: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1868140/header.jpg',
  2379780: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2379780/header.jpg',
  646570: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/646570/header.jpg',
  1901370: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1901370/header.jpg',
  1562700: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1562700/header.jpg',
  1586800: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1586800/header.jpg',
  1740300: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1740300/header.jpg',
  420530: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/420530/header.jpg',
  913740: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/913740/header.jpg',
  1055540: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1055540/header.jpg',
  1307580: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1307580/header.jpg',
  531510: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/531510/header.jpg',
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
  { id: 7, title: 'Stardew Valley', studio: 'ConcernedApe', genre: 'Farming RPG', description: 'Turn an overgrown farm into a home, make friends in Pelican Town, and build a life at your own pace.', image: steamImage(413150), price: 'View on Steam', rating: '98% positive', review: 'A remarkably cohesive farm-life RPG where small routines grow into a world of relationships, exploration, and long-term goals. Its warmth comes from letting players choose what matters to them; the open-ended pace will not suit anyone looking for constant direction.', steam: steamPage(413150) },
  { id: 8, title: 'Celeste', studio: 'Maddy Makes Games', genre: 'Precision Platformer', description: 'Help Madeline climb a mountain through tight platforming challenges and a personal story.', image: steamImage(504230), price: 'View on Steam', rating: '97% positive', review: 'Precise controls make every difficult room feel learnable, while optional strawberries and assist settings let players choose their own challenge. A focused platformer that pairs demanding play with an unusually thoughtful story.', steam: steamPage(504230) },
  { id: 9, title: 'Hades', studio: 'Supergiant Games', genre: 'Action Roguelike', description: 'Fight your way out of the Underworld, meeting a lively cast of gods and shades along each run.', image: steamImage(1145360), price: 'View on Steam', rating: '98% positive', review: 'Fast, expressive combat is matched by dialogue that keeps the story moving even after a failed escape. Weapon variety invites experimentation; its run-based structure is built for repeated attempts rather than one straight playthrough.', steam: steamPage(1145360) },
  { id: 10, title: 'Terraria', studio: 'Re-Logic', genre: 'Sandbox Adventure', description: 'Dig, craft, build, and explore a huge 2D world filled with strange biomes and tougher bosses.', image: steamImage(105600), price: 'View on Steam', rating: '97% positive', review: 'A dense sandbox that turns curiosity into a steady stream of discoveries, gear upgrades, and ambitious builds. Its freedom is the magic, though new players may want a guide when the crafting tree starts to sprawl.', steam: steamPage(105600) },
  { id: 11, title: 'UNDERTALE', studio: 'tobyfox', genre: 'Story-rich RPG', description: 'Explore a monster-filled underground and decide how you want to deal with the people you meet.', image: steamImage(391540), price: 'View on Steam', rating: '96% positive', review: 'A compact RPG with sharp writing and battles that constantly find new ways to surprise. Choices are treated as part of the game’s structure, so its strongest moments land best when you go in with as little story knowledge as possible.', steam: steamPage(391540) },
  { id: 12, title: 'Cuphead', studio: 'Studio MDHR', genre: 'Run-and-gun', description: 'Take on a series of demanding boss fights in a hand-drawn cartoon world inspired by 1930s animation.', image: steamImage(268910), price: 'View on Steam', rating: '96% positive', review: 'The hand-animated art and original jazz score make every encounter memorable. Boss patterns ask for patience and practice, and local co-op adds a second player to the challenge.', steam: steamPage(268910) },
  { id: 13, title: 'Dead Cells', studio: 'Motion Twin', genre: 'Roguelite Metroidvania', description: 'Fight through a changing island, discover new routes, and improve your kit one run at a time.', image: steamImage(588650), price: 'View on Steam', rating: '96% positive', review: 'Responsive movement and a huge range of weapons make each run feel brisk and distinct. Progress opens new paths over time, though the no-checkpoint combat asks you to learn from every defeat.', steam: steamPage(588650) },
  { id: 14, title: 'DAVE THE DIVER', studio: 'MINTROCKET', genre: 'Fishing Adventure', description: 'Dive for fish by day and help run a sushi restaurant by night in a pixel-art ocean adventure.', image: steamImage(1868140), price: 'View on Steam', rating: '96% positive', review: 'A playful loop that keeps adding new activities without losing its easygoing rhythm. Underwater exploration and restaurant management complement each other; the steady stream of side systems gives it a lot to juggle.', steam: steamPage(1868140) },
  { id: 15, title: 'Balatro', studio: 'LocalThunk', genre: 'Deckbuilding Roguelike', description: 'Build outrageous poker hands with game-changing Jokers in a wonderfully strange card roguelike.', image: steamImage(2379780), price: 'View on Steam', rating: '98% positive', review: 'A tiny rule set expands into a surprising puzzle of synergies, scoring multipliers, and risky choices. Runs are easy to start and hard to put down; its poker framing is only a starting point for the strategy.', steam: steamPage(2379780) },
  { id: 16, title: 'Slay the Spire', studio: 'Mega Crit', genre: 'Deckbuilding Roguelike', description: 'Climb a branching tower, build a deck, and adapt your strategy to the enemies ahead.', image: steamImage(646570), price: 'View on Steam', rating: '97% positive', review: 'An influential deckbuilder where each card and relic changes how you approach the next fight. Every ascent rewards adapting to what you find; the early learning curve is part of understanding its many interactions.', steam: steamPage(646570) },
  { id: 17, title: 'Monster Lake', studio: 'ghost-in-the-toast & Conduit', genre: 'Fishing Horror', description: 'Cast a line in an Alaskan lake, collect strange fish, and find out what stirs beneath the water.', image: 'https://ldj.am/58/monster-lake/og.png', price: 'Play in browser', rating: '4.08 / 5 jam score', scoreLabel: 'LUDUM DARE RATING', review: 'A tiny fishing game with a quietly odd sense of humor and a darker mystery waiting below the surface. Its short jam-game format makes it an easy, unusual detour.', steam: 'https://ldj.am/58/monster-lake', platform: 'LUDUM DARE', storeLabel: 'Play Monster Lake', underTheRadar: true },
  { id: 18, title: 'Ib', studio: 'kouri', genre: 'Horror Adventure', description: 'A young visitor gets separated from her parents in a pixel-art gallery where the paintings begin to change.', image: steamImage(1901370), price: 'View on Steam', rating: '98% positive', review: 'A compact, unsettling gallery adventure built around exploration, environmental puzzles, and multiple endings. Its simple controls keep the focus on the strange artworks and the feeling that something is off.', steam: steamPage(1901370), peakPlayers: 2745, steamDb: 'https://steamdb.info/app/1901370/charts/', underTheRadar: true },
  { id: 19, title: 'SANABI', studio: 'WONDER POTION', genre: 'Action Platformer', description: 'Swing a prosthetic arm through a dystopian city in search of the truth behind its abandoned streets.', image: steamImage(1562700), price: 'View on Steam', rating: '95% positive', review: 'A grappling hook gives this pixel-art action platformer a fast, satisfying movement system. Its cyberpunk setting and personal story provide a reason to keep pushing through its demanding stages.', steam: steamPage(1562700), peakPlayers: 7663, steamDb: 'https://steamdb.info/app/1562700/charts/', underTheRadar: true },
  { id: 20, title: 'Lil Gator Game', studio: 'MegaWobble', genre: 'Cozy Adventure', description: 'Explore a small island playground, meet new animal friends, and make your own fun.', image: steamImage(1586800), price: 'View on Steam', rating: '98% positive', review: 'A cheerful little open-world adventure that turns climbing, gliding, and meeting characters into a low-pressure playground. Its gentle scale is the point; there is no checklist demanding the island be cleared.', steam: steamPage(1586800), peakPlayers: 458, steamDb: 'https://steamdb.info/app/1586800/charts/', underTheRadar: true },
  { id: 21, title: 'Smushi Come Home', studio: 'SomeHumbleOnion', genre: 'Cozy Exploration', description: 'Guide a lost mushroom through a colorful forest using climbing, swimming, and gliding tools.', image: steamImage(1740300), price: 'View on Steam', rating: '98% positive', review: 'A warm, gentle exploration game with a tiny mushroom hero and a surprising amount of personality. Light puzzles and movement challenges keep the journey varied without breaking its relaxed pace.', steam: steamPage(1740300), peakPlayers: 189, steamDb: 'https://steamdb.info/app/1740300/charts/', underTheRadar: true },
  { id: 22, title: 'OneShot', studio: 'Future Cat LLC', genre: 'Puzzle Adventure', description: 'Help a child carry the last light through a quiet world that knows someone is guiding them.', image: steamImage(420530), price: 'View on Steam', rating: '98% positive', review: 'A thoughtful pixel-art adventure that plays with the boundary between the game and the person at the keyboard. Its puzzles and story are best experienced without spoilers.', steam: steamPage(420530), peakPlayers: 824, steamDb: 'https://steamdb.info/app/420530/charts/', underTheRadar: true },
  { id: 23, title: 'WORLD OF HORROR', studio: 'panstasz', genre: 'Cosmic Horror RPG', description: 'Investigate strange events in a 1-bit town caught between ancient horrors and everyday life.', image: steamImage(913740), price: 'View on Steam', rating: '91% positive', review: 'A stark monochrome horror anthology where investigations, choices, and turn-based encounters feed into a larger cosmic dread. Its deliberately rough presentation is part of the unsettling charm.', steam: steamPage(913740), peakPlayers: 2637, steamDb: 'https://steamdb.info/app/913740/charts/', underTheRadar: true },
  { id: 24, title: 'A Short Hike', studio: 'adamgryu', genre: 'Cozy Exploration', description: 'Hike, climb, and glide through a peaceful mountain park on your way to its summit.', image: steamImage(1055540), price: 'View on Steam', rating: '99% positive', review: 'A small, generous adventure that makes exploration feel rewarding at every turn. Friendly characters and optional discoveries give the mountain personality without turning the climb into a grind.', steam: steamPage(1055540), peakPlayers: 388, steamDb: 'https://steamdb.info/app/1055540/charts/', underTheRadar: true },
  { id: 25, title: 'TOEM: A Photo Adventure', studio: 'Something We Made', genre: 'Cozy Photo Adventure', description: 'Travel through hand-drawn landscapes, solve small problems, and document the world with a camera.', image: steamImage(1307580), price: 'View on Steam', rating: '99% positive', review: 'A black-and-white photography adventure that rewards noticing little details. Helping quirky locals gives each stop a purpose, while the camera turns exploration into a playful puzzle.', steam: steamPage(1307580), peakPlayers: 410, steamDb: 'https://steamdb.info/app/1307580/charts/', underTheRadar: true },
  { id: 26, title: 'Just Shapes & Beats', studio: 'Berzerk Studio', genre: 'Rhythm Bullet Hell', description: 'Dodge bright geometric hazards to a pulsing soundtrack in a chaotic rhythm-action game.', image: steamImage(531510), price: 'View on Steam', rating: '97% positive', review: 'A music-driven bullet hell where the level design moves with every beat. Its co-op mode turns the precise dodging into shared chaos, and the soundtrack carries the momentum.', steam: steamPage(531510), peakPlayers: 966, steamDb: 'https://steamdb.info/app/531510/charts/', underTheRadar: true },
]

export const useWorldStore = defineStore('world', () => {
  const saved = ref(JSON.parse(localStorage.getItem('indieworld-saved') || '[]'))
  const storedGames = JSON.parse(localStorage.getItem('indieworld-games') || 'null')
  const initialGameIds = new Set(initialGames.map(game => game.id))
  const storedGamesById = new Map((storedGames || []).map(game => [game.id, game]))
  const games = ref([
    ...initialGames.map(game => ({ ...storedGamesById.get(game.id), ...game })),
    ...(storedGames || [])
      .filter(game => !initialGameIds.has(game.id))
      .map(game => ({ ...game, rating: game.rating || 'NEW', review: game.review || 'Just added to the archive. Be the first to share your take.' })),
  ])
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
