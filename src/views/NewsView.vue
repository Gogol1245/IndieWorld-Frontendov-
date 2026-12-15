<script setup>
import NewsCard from '../components/NewsCard.vue'
import PageHeading from '../components/PageHeading.vue'
const stories = [
 { category: 'DEV LOG', date: 'DEC 12, 2026', title: 'Moonstone Island: building a life across 100 floating islands', image: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1658150/36266fbf5c1a8e6a3f0071c10252dcc76ddd7276/header.jpg?t=1793351031', color: 'purple' },
 { category: 'PIXEL ART', date: 'DEC 10, 2026', title: 'Why Fields of Mistria makes every season feel alive', image: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2142790/f65314989c7779a45a674bcc950092eed32c0b0f/header.jpg?t=1785944891', color: 'green' },
 { category: 'WEEKLY PICKS', date: 'DEC 08, 2026', title: 'Six indie worlds worth getting lost in this week', image: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1562430/header.jpg?t=1793158823', color: 'orange' },
 { category: 'COMMUNITY', date: 'DEC 04, 2026', title: 'The developers who brought pixel art back into the spotlight', image: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1030300/825cc71ed73a41c2c172be2ed8c4d970838a4720/header.jpg?t=1797001238', color: 'purple' },
 { category: 'NEW RELEASE', date: 'NOV 28, 2026', title: 'Set sail: strange stories hiding beneath the waves', image: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1562430/header.jpg?t=1793158823', color: 'green' },
 { category: 'DEV LOG', date: 'NOV 20, 2026', title: 'How to make a whole world from one strange little idea', image: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1244090/2e96ccd2714fafb5a8df7ddd97ff01fef2096b29/header.jpg?t=1796951944', color: 'orange' },
]
</script>
<template><main class="page wrap"><PageHeading eyebrow="TRANSMISSIONS FROM THE PIXEL FRONTIER" title="Dispatches from" accent="indie worlds." description="Studio notes, fresh releases, and stories from the people building these strange little universes."/><div class="news-grid page-news"><NewsCard v-for="story in stories" :key="story.title" :story="story" /></div></main></template>


