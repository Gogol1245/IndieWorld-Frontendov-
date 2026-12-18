const steamImage = appId => `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${appId}/header.jpg`

export const dispatches = [
  {
    category: 'FIELD GUIDE',
    date: 'DEC 15, 2026',
    title: 'How do you make a game as successful as Stardew Valley?',
    image: steamImage(413150),
    color: 'green',
    summary: 'There is no secret recipe. Stardew Valley’s long development points to a more useful lesson: make a clear promise, keep improving the details, and give players room to make the world their own.',
  },
  {
    category: 'DESIGN NOTES',
    date: 'DEC 14, 2026',
    title: 'The tiny routines that make a cozy game feel like home',
    image: steamImage(2142790),
    color: 'purple',
    summary: 'A morning walk, a familiar shop, a crop ready to harvest: small repeated actions can make a fictional place feel lived in.',
  },
  {
    category: 'DEV LOG',
    date: 'DEC 12, 2026',
    title: 'Moonstone Island: building a life across 100 floating islands',
    image: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1658150/36266fbf5c1a8e6a3f0071c10252dcc76ddd7276/header.jpg?t=1793351031',
    color: 'purple',
    summary: 'A closer look at how island-hopping, alchemy, and creature collecting fit around the familiar comforts of a life sim.',
  },
  {
    category: 'PIXEL ART',
    date: 'DEC 10, 2026',
    title: 'Why Fields of Mistria makes every season feel alive',
    image: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2142790/f65314989c7779a45a674bcc950092eed32c0b0f/header.jpg?t=1785944891',
    color: 'green',
    summary: 'Expressive portraits, seasonal details, and a busy village help familiar farm routines feel specific to this world.',
  },
  {
    category: 'WEEKLY PICKS',
    date: 'DEC 08, 2026',
    title: 'Six indie worlds worth getting lost in this week',
    image: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1562430/header.jpg?t=1793158823',
    color: 'orange',
    summary: 'From fogbound seas to floating islands, here are six compact worlds with a strong sense of place.',
  },
  {
    category: 'COMMUNITY',
    date: 'DEC 04, 2026',
    title: 'The developers who brought pixel art back into the spotlight',
    image: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1030300/825cc71ed73a41c2c172be2ed8c4d970838a4720/header.jpg?t=1797001238',
    color: 'purple',
    summary: 'Pixel art keeps evolving: its limits invite deliberate choices, while animation and color can make every frame count.',
  },
  {
    category: 'NEW RELEASE',
    date: 'NOV 28, 2026',
    title: 'Set sail: strange stories hiding beneath the waves',
    image: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1562430/header.jpg?t=1793158823',
    color: 'green',
    summary: 'Fishing becomes a source of suspense when each trip out to sea asks how far you are willing to push your luck.',
  },
  {
    category: 'DEV LOG',
    date: 'NOV 20, 2026',
    title: 'How to make a whole world from one strange little idea',
    image: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1244090/2e96ccd2714fafb5a8df7ddd97ff01fef2096b29/header.jpg?t=1796951944',
    color: 'orange',
    summary: 'A memorable setting can begin with one strong image, then grow through characters, mechanics, and details that all support it.',
  },
  {
    category: 'DESIGN NOTES',
    date: 'NOV 16, 2026',
    title: 'What a good first hour teaches players without a lecture',
    image: steamImage(413150),
    color: 'green',
    summary: 'A useful opening gives players a safe place to experiment, a clear short-term goal, and a reason to care about what happens next.',
  },
]

export const stardewGuide = {
  title: dispatches[0].title,
  introduction: 'No checklist can guarantee another Stardew Valley. Its scale of success is rare, and copying its surface features will not recreate the connection players formed with it. But its development offers practical lessons for small teams and solo creators.',
  sections: [
    {
      heading: 'Start with a clear, personal promise',
      body: 'Stardew Valley is easy to explain: inherit a neglected farm, settle into a small town, and decide what kind of life to build. A new game needs its own recognizable promise. Choose a point of view, mood, or mechanic that makes someone curious, then make sure the first minutes deliver on it.',
    },
    {
      heading: 'Make the small loop satisfying',
      body: 'Players repeat the ordinary actions more often than they see the biggest set pieces. Give those actions clear feedback and a sense of progress. In a farm sim that might be planting, tending, harvesting, and deciding what to do with the result. For another genre, find the equivalent loop and make it feel good before piling on extra systems.',
    },
    {
      heading: 'Build depth around a manageable core',
      body: 'A larger world is not automatically a richer one. Add features when they deepen the central experience or create useful choices. Keep a list of ideas that do not fit yet; a smaller finished game gives players a chance to discover what makes it special.',
    },
    {
      heading: 'Finish, test, and revise the details',
      body: 'ConcernedApe spent years making and revising the game, and described building it himself across roughly four years before launch. The useful takeaway is not that every creator should work alone or for years. It is to leave room for iteration: watch real players, fix confusion, tune pacing, and cut ideas that weaken the experience.',
    },
    {
      heading: 'Give players reasons to return',
      body: 'Meaningful choices, relationships, discovery, and a steady sense of progress can turn a short session into a personal routine. Updates can help a game stay relevant, but they work best when they grow from a solid release and a genuine understanding of what its community values.',
    },
  ],
  conclusion: 'A more useful goal than “make another Stardew Valley” is to make a small, complete game with a point of view players can recognize and care about. The audience may be smaller, but that is where every lasting indie community begins.',
  sources: [
    { label: 'Stardew Valley on Steam', href: 'https://store.steampowered.com/app/413150/Stardew_Valley/' },
    { label: 'Steam News interview with ConcernedApe', href: 'https://store.steampowered.com/news/posts/?appids=413150&enddate=1459833371' },
    { label: 'PC Gamer: ConcernedApe on Stardew Valley’s early development', href: 'https://www.pcgamer.com/games/rpg/im-in-this-whole-new-world-heres-what-eric-barone-had-to-say-about-the-life-changing-stardew-valley-10-years-ago-this-month/' },
  ],
}
