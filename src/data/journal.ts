import type { PhotoName } from "./photos";

export type Block = { h?: string; p?: string[]; list?: string[]; rows?: { head: string[]; body: string[][] } };
export type Article = {
  slug: string;
  no: string;
  kanji: string;
  topic: string;
  title: string;
  lead: string;
  seoTitle: string;
  seoDescription: string;
  date: string;
  minutes: number;
  photo: PhotoName;
  alt: string;
  blocks: Block[];
  sources?: { label: string; href: string }[];
  next: { label: string; to: string };
};

export const articles: Article[] = [
  {
    slug: "what-is-kazahana",
    no: "01",
    kanji: "風花",
    topic: "Words",
    title: "Snow from a blue sky",
    lead: "On some winter mornings it snows in Hakuba and there is not one cloud above you. Japanese has a word for it, and we took it as our name.",
    seoTitle: "What is kazahana? Snow from a blue sky",
    seoDescription: "Kazahana is the Japanese word for snowflakes that dance through a clear sky. Where they come from, when to look for them and why poets like them.",
    date: "2026-11-20",
    minutes: 4,
    photo: "crystal",
    alt: "Single snow crystal with six thin arms on a dark background",
    blocks: [
      { p: ["You are on the terrace with a coffee. The sky is a hard, polished blue. Then something small and bright crosses your view, sideways, and lands on your sleeve. Then another. You look up for the cloud and there is none.", "That is kazahana. The word is written with two characters: 風, wind, and 花, flower."] },
      { h: "Where the flakes come from", p: ["The snow is real, but it did not fall where you stand. It fell on the high ridges, or it is still falling on the far side of them. The wind lifts it, carries it over the crest and lets it go above the valley, where the sun is out.", "Japanese dictionaries describe exactly this: snow carried by the upper wind from the mountains to the side in the lee, scattered through a clear sky like petals. Some also use the word for the few flakes that arrive on the first gust of a cold front."] },
      { h: "A word for poets", p: ["Kazahana is a season word. In haiku it stands for winter, and lists of season words often place it in the last part of the season, around January. It has been in poems for a long time: one large dictionary quotes a collection of linked verse from 1633.", "It is a useful word because it holds two feelings at once. The day is beautiful, and the cold is not finished with you."] },
      { h: "How to see it here", list: ["Look on the morning after a storm, when the sky has just cleared.", "There has to be wind on the ridge. If the Kita face is on wind hold, chances are good.", "Stand with the sun in front of you. The flakes are few, and light from behind makes them visible.", "Be quick. It rarely lasts longer than a cup of coffee."] },
      { p: ["We have tried to photograph it for years. It never works. You get a blue sky with some dust on the lens. So the flakes on this website are drawn, and they behave as they do on our terrace: there are only a few of them, they never fall straight, and when they land they stay for a moment."] },
    ],
    sources: [{ label: "Kotobank dictionary entry for 風花 (in Japanese)", href: "https://kotobank.jp/word/風花-155549" }],
    next: { label: "Read how two families started Kazahana", to: "/our-story" },
  },
  {
    slug: "first-onsen",
    no: "02",
    kanji: "湯",
    topic: "Onsen",
    title: "Your first onsen, without the worry",
    lead: "Most first timers are nervous about one of three things: being naked, doing it wrong, or the heat. Here is what really happens, minute by minute.",
    seoTitle: "First time in an onsen: a calm guide",
    seoDescription: "Naked, hot and full of rules? A first onsen is easier than you think. What to bring, how to wash, where the small towel goes and how long to stay in.",
    date: "2026-12-02",
    minutes: 5,
    photo: "robe",
    alt: "Robe on a wall hook above a row of baskets with folded towels",
    blocks: [
      { h: "Minute 0: the curtain", p: ["Two short curtains hang side by side. 女 is women, 男 is men. In our house the two baths swap, so read the curtain and not your memory from yesterday.", "Slippers stop here. If the shelf is full of slippers, the bath is busy. Come back in twenty minutes and you may have it alone."] },
      { h: "Minute 2: the basket", p: ["Everything goes into the basket: clothes, watch, phone, swimwear. In most traditional baths in Japan swimwear is not worn; a few mixed ones ask for it. Nobody looks. People are thinking about their knees."] },
      { h: "Minute 4: the stool", p: ["Sit down on the low stool. Shower, soap, shampoo, then rinse longer than you think you need. The bath is for soaking and the water is shared, so you go in clean.", "Standing up to shower is the most common mistake. Your neighbour gets the spray."] },
      { h: "Minute 10: the water", p: ["Pour a few scoops over your feet and legs, then get in slowly. The first ten seconds are the worst. Breathe out. At around 42°C, your body does the rest.", "The small towel does not touch the water. Fold it on your head or leave it on the edge."] },
      { h: "Minute 17: out", p: ["Get out before you feel dizzy, not after. Five to ten minutes is a good first round. Sit on the cool stone, watch the steam, go back in if you like. Then dry yourself with the small towel, and only then step into the changing room.", "Drink water. Leave the beer for the hearth bar, an hour later."] },
      { h: "Tattoos", p: ["Many onsen in Japan still say no to tattoos, and some accept them if you cover them with a patch. Ask before you go. With us, small tattoos are fine in the shared baths, and for large ones there is the private bath, free for house guests."] },
    ],
    sources: [{ label: "Japan National Tourism Organization: how to enjoy an onsen", href: "https://www.japan.travel/en/guide/how-to-best-enjoy-onsen/" }],
    next: { label: "See our three baths and their hours", to: "/onsen" },
  },
  {
    slug: "before-you-leave-the-ropes",
    no: "03",
    kanji: "雪崩",
    topic: "Safety",
    title: "Before you leave the ropes",
    lead: "The best snow in the valley often lies one metre behind the boundary. So does everything that can go wrong. A short list to read at breakfast.",
    seoTitle: "Hakuba backcountry rules, before you go",
    seoDescription: "Gates, beacon, trip plan and avalanche bulletin: how backcountry access works in Hakuba Valley, and four good reasons to turn round at the rope.",
    date: "2026-12-10",
    minutes: 5,
    photo: "lone-ridge",
    alt: "One person standing on a snowy ridge above a sea of pale mountains",
    blocks: [
      { p: ["This page is a start, not a course. If you have never dug a snow pit or searched for a beacon, do not go without a guide. We mean it kindly."] },
      { h: "1. Leave only through a gate", p: ["In Hakuba Valley you may leave a ski area only at its official backcountry gates. Not every resort has one. At those that do not, leaving the area is prohibited, however good it looks. The gates can be closed, and closed means closed."] },
      { h: "2. Three things on your body", p: ["Beacon, shovel and probe, for every person, and each of you has practised with them this winter. The beacon goes under your jacket and is switched on before you leave the hotel. A phone is not a beacon."] },
      { h: "3. Tell someone", p: ["Nagano Prefecture asks you to hand in a trip plan, or to tell your hotel or a friend where you are going. Resorts have forms at the gate, and there is an online service called Compass. Write down when you will be back, and call when you are."] },
      { h: "4. Read the bulletin", p: ["The Japan Avalanche Network publishes avalanche information for the Hakuba area in winter, on a scale from 1 to 5. Read the text, not only the number: it tells you which slopes and what height to avoid."], rows: { head: ["Level", "What we do"], body: [["1 and 2", "Guided days run. We still choose each slope on the day."], ["3", "Hakuba Valley advises people without experience to stay inside the resorts. So do we."], ["4 and 5", "No guided days. We ski the birches inside the ropes."]] } },
      { h: "Good reasons to turn round", list: ["Somebody in the group is quiet. Ask why.", "The wind has moved snow since this morning.", "It is after lunch, and the way home is still an idea.", "You hear yourself say: it will be fine."] },
      { p: ["If something does go wrong, call 110 for the police or 119 for fire and ambulance. Rescue outside the ski area can be charged to you, so check that your travel insurance covers skiing off the marked runs before you fly."] },
    ],
    sources: [
      { label: "Hakuba Valley: safety tips and backcountry gates", href: "https://www.hakubavalley.com/en/safetytips_en" },
      { label: "Nagano Prefecture: staying safe in the backcountry", href: "https://db.go-nagano.net/en/staying-safe-in-the-backcountry/" },
      { label: "Japan Avalanche Network", href: "https://nadare.jp" },
    ],
    next: { label: "Book a day with a mountain guide", to: "/ski-school#lessons" },
  },
  {
    slug: "when-to-come",
    no: "04",
    kanji: "暦",
    topic: "Planning",
    title: "Which week is yours?",
    lead: "Everybody asks for the best week. There are at least five of them, and they suit very different people.",
    seoTitle: "Best time to ski in Hakuba, month by month",
    seoDescription: "December opening, January powder, February crowds, March sun: an honest month by month guide to choosing your ski week at Kazahana in Hakuba.",
    date: "2026-11-28",
    minutes: 4,
    photo: "forest-path",
    alt: "Sunlit path through a forest covered in fresh snow",
    blocks: [
      { rows: { head: ["When", "Snow", "People", "For whom"], body: [["12 to 25 December", "Building up", "Few", "Early birds, relaxed budgets"], ["26 December to 5 January", "Good", "Many", "Families, New Year in Japan"], ["6 to 31 January", "Deepest storms", "Some", "Powder first, sun later"], ["February", "Deep base", "Many", "Everything open"], ["March", "Settled, more sun", "Few", "Long lunches, quiet lifts"], ["1 to 6 April", "Spring snow", "Very few", "T shirts and cherry buds"]] } },
      { h: "January is for storms", p: ["The snow machine is simple. Cold wind from the continent picks up moisture over the Sea of Japan, meets the Northern Alps and drops it. In January it can do that for days. You ski in the birches, you see little, and you will talk about it for years.", "Bring good goggles for flat light, and do not plan anything else."] },
      { h: "February is the full house", p: ["The base is deep, all three faces are usually open, and the village is lively. It is also when many people in Asia have holidays around the Lunar New Year. In 2027 that falls on 6 February. Book dinner when you book your room."] },
      { h: "March is our secret", p: ["The sun is back, the terrace has a use again, and on weekdays you may share a chair with nobody. Mornings are firm, noon is soft, and there is still a storm or two in the post."] },
      { h: "And when it does not snow?", p: ["That happens in every month, in every resort in the world. Our groomed runs on the Sakka face are at their best then, and the onsen does not care either way."] },
    ],
    next: { label: "Check dates and rooms", to: "/book" },
  },
  {
    slug: "how-to-eat-soba",
    no: "05",
    kanji: "蕎麦",
    topic: "Food",
    title: "Ten minutes at the soba counter",
    lead: "Nagano is soba country: cool nights, clear water, thin soil. Our counter has ten stools. This is what to do once you have one.",
    seoTitle: "How to eat soba in Nagano, step by step",
    seoDescription: "Cold or hot, how to dip, whether to slurp and what to do with the pot of cloudy water at the end: a short guide to eating soba noodles in Nagano.",
    date: "2026-12-16",
    minutes: 3,
    photo: "soba-table",
    alt: "Dry buckwheat noodles, tofu, nori, ginger and dipping sauce laid out on stone",
    blocks: [
      { h: "Order the cold one", p: ["Zaru soba comes on a bamboo tray with a cup of dipping sauce. It sounds wrong after a morning in the snow. Try it anyway: cold water keeps the noodles firm, and you taste the buckwheat. If your hands are frozen, kake soba comes in hot broth."] },
      { h: "Taste one noodle plain", p: ["No sauce, no wasabi. It should taste a little of nuts and hay. That is what the miller got up for."] },
      { h: "Dip, do not drown", p: ["Lift a few noodles and dip the lower third. The sauce is strong on purpose. Put wasabi on the noodles rather than stirring it into the cup, and add the spring onion as you go."] },
      { h: "Yes, you may slurp", p: ["Drawing in air with the noodles brings out the smell, and at a soba counter it is normal. If you cannot, nobody minds."] },
      { h: "Wait for the pot", p: ["At the end we bring a small pot of cloudy hot water. It is sobayu, the water the noodles were cooked in. Pour it into what is left of your sauce and drink it like a soup. Then give your stool to the next pair of cold hands."] },
      { h: "Good to know", list: ["Buckwheat is a common allergen in Japan and can cause strong reactions. Tell us before you sit down.", "Most soba contains some wheat flour, ours included, so it is not free of gluten.", "We mill in the morning. When the dough is gone, the counter closes."] },
    ],
    next: { label: "See every table in the house", to: "/dining" },
  },
];

export const articleBySlug = (slug?: string) => articles.find((a) => a.slug === slug);
