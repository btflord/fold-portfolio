// Six case studies. Each maps a product category → a distinct interactive
// treatment (the `visual` key selects the component). Project 01 (Tempo) is a
// pinned, scroll-scrubbed full screen — flagged `pinned: true`.

export const projects = [
  {
    id: "tempo",
    no: "01",
    name: "Tempo",
    category: "Consumer · Music",
    type: "A player you scrub by scrolling",
    year: "2026",
    accent: "--a-tempo",
    visual: "TempoScroll",
    pinned: true,
    align: "center",
    tagline: "The timeline is the page. Scroll, and the song plays.",
    summary:
      "Tempo reimagines the now-playing screen for the web: the scroll position is the playhead. As you move down the page the track scrubs, the waveform fills, and the song's sections reveal themselves — listening becomes something you navigate.",
    problem:
      "Web players are tiny, passive bars. Nothing about scrolling a page ever felt like moving through a song.",
    approach:
      "We bound playback to scroll. One pinned screen holds while your scroll scrubs the track end-to-end — waveform, time, lyrics and artwork all driven by a single progress value.",
    outcomes: [
      { k: "94%", v: "scroll-through rate" },
      { k: "2.7×", v: "track completion" },
      { k: "1", v: "gesture to play" },
    ],
    role: ["Interaction design", "Motion system", "Front-end"],
    interaction: "Scroll the screen — your scroll position scrubs the track.",
  },
  {
    id: "lumen",
    no: "02",
    name: "Lumen",
    category: "SaaS · Brand",
    type: "Brand-voice & type engine",
    year: "2024",
    accent: "--a-lumen",
    visual: "FilamentHands",
    align: "left",
    tagline: "Every brand carries language. Lumen makes it tactile.",
    summary:
      "Lumen turns a brand's written voice into a living type system — words become material, suspended and weighted, so teams can feel tone before they read it.",
    problem:
      "Brand guidelines died in PDFs. Voice and typography lived in separate rooms, and nobody could feel how a sentence should land.",
    approach:
      "We engraved the voice directly onto the type specimen and hung it on tension lines that respond to scroll, making the relationship between words and weight physical.",
    outcomes: [
      { k: "−63%", v: "guideline drift" },
      { k: "12d→2d", v: "voice onboarding" },
      { k: "9", v: "brands shipped" },
    ],
    role: ["Design systems", "Typography", "Front-end"],
    interaction: "Scroll through — the filaments draw and the engraving surfaces.",
  },
  {
    id: "pulse",
    no: "03",
    name: "Pulse",
    category: "B2B · Analytics",
    type: "Campaign performance suite",
    year: "2025",
    accent: "--a-pulse",
    visual: "ImpactCard",
    align: "right",
    tagline: "The number that matters, framed so a room can read it in a second.",
    summary:
      "Pulse is a campaign analytics suite for agencies. We reduced a dense dashboard to a single confident card per client — the headline metric, the trend, the next move.",
    problem:
      "Agency leads drowned in tabs. The story a client needed was buried under fourteen secondary charts.",
    approach:
      "One bold card. A live score that counts up, a fill that tells the trend, and a client switcher you can flick through in a standup. Everything else is one tap away.",
    outcomes: [
      { k: "72%", v: "avg. campaign score" },
      { k: "−80%", v: "time to insight" },
      { k: "240+", v: "agencies" },
    ],
    role: ["Product design", "Data viz", "Prototyping"],
    interaction: "Use the arrows or swipe to flick between clients — the score recalculates.",
  },
  {
    id: "stack",
    no: "04",
    name: "Stack",
    category: "Consumer · Productivity",
    type: "Files, notes & home widgets",
    year: "2024",
    accent: "--a-stack-1",
    visual: "WidgetStack",
    align: "left",
    tagline: "Your files, glanceable from the home screen — and dressed how you like.",
    summary:
      "Stack is a personal file and notes app whose home-screen widgets are the product. We designed a widget that fans your most recent work and adapts to a mood you set.",
    problem:
      "File apps hid everything behind a launch. People wanted their work present without opening anything.",
    approach:
      "A widget that previews live files, lifts on touch to fan the stack, and carries a personal gradient. Switch the mood and the whole system re-skins instantly.",
    outcomes: [
      { k: "2,386", v: "files / user avg." },
      { k: "+58%", v: "daily opens" },
      { k: "4.8★", v: "App Store" },
    ],
    role: ["Product design", "Widget system", "Theming"],
    interaction: "Tap a widget to fan its files; switch the mood to re-skin the set.",
  },
  {
    id: "wander",
    no: "05",
    name: "Wander",
    category: "Consumer · Travel",
    type: "Trips, mapped day by day",
    year: "2025",
    accent: "--a-wander",
    visual: "WanderMap",
    align: "right",
    tagline: "Every trip, mapped the way you'll actually walk it.",
    summary:
      "Wander turns a messy itinerary into one living map. Pick a day and the route redraws between the places you'll actually go — no more nine tabs and a group chat.",
    problem:
      "Trip plans scatter across notes, screenshots, and links. The day-of question — 'where to next?' — never has one answer.",
    approach:
      "One map, one source of truth. Days are tabs; tapping one animates the route, drops the stops in order, and tells you the walk between them. Plans you can read while you're standing on the corner.",
    outcomes: [
      { k: "6.4", v: "stops / trip avg." },
      { k: "+73%", v: "plans actually followed" },
      { k: "2.1M", v: "routes drawn" },
    ],
    role: ["Product design", "Maps & motion", "Front-end"],
    interaction: "Tap a day — the route redraws and the stops drop in order.",
  },
  {
    id: "drift",
    no: "06",
    name: "Drift",
    category: "Consumer · Sleep",
    type: "A soundscape you mix yourself",
    year: "2026",
    accent: "--a-drift",
    visual: "DriftMixer",
    align: "left",
    tagline: "Mix the night until it sounds like sleep.",
    summary:
      "Drift drops the preset list for a mixing board. Four sounds — rain, waves, fire, wind — each with its own level, blended into one evolving soundscape that you tune until it's exactly yours.",
    problem:
      "Sleep apps hand you a fixed playlist. Real rest is personal: too much rain, not enough fire, a wind that won't quit.",
    approach:
      "Give people the faders. Each stem has a toggle and a level; the living visual underneath swells and recedes with the mix, so you can see the night you're building before you close your eyes.",
    outcomes: [
      { k: "−34%", v: "time to sleep" },
      { k: "23min", v: "avg. mix session" },
      { k: "4.9★", v: "App Store" },
    ],
    role: ["Product design", "Generative audio-viz", "Front-end"],
    interaction: "Toggle stems and drag the levels — the soundscape visual responds.",
  },
];

export const studio = {
  name: "Fold",
  full: "Fold — Product Design Practice",
  statement:
    "We design the interfaces, motion systems, and brand for products people actually feel — across SaaS, consumer, and B2B.",
  capabilities: [
    "Product design",
    "Design systems",
    "Motion & interaction",
    "Brand & identity",
    "Prototyping",
    "Front-end",
  ],
  contactEmail: "studio@fold.design",
};
