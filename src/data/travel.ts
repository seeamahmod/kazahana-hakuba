export type Step = { mode: "train" | "bus" | "car" | "walk"; time: string; title: string; text: string };
export type Route = { id: string; from: string; kanji: string; total: string; summary: string; steps: Step[]; tip: string };

export const routes: Route[] = [
  {
    id: "tokyo",
    from: "Tokyo",
    kanji: "東京",
    total: "About 3 to 4 hours",
    summary: "Shinkansen to Nagano, then our shuttle over the hills.",
    steps: [
      { mode: "train", time: "80 to 120 min", title: "Tokyo Station to Nagano", text: "Hokuriku Shinkansen. Kagayaki trains are the fastest and have reserved seats only. Hakutaka and Asama stop more often." },
      { mode: "walk", time: "5 min", title: "East Exit, Nagano Station", text: "Our driver waits with a vermilion sign. Tell us your train, and the shuttle waits for it." },
      { mode: "bus", time: "60 min or more", title: "Nagano to Kazahana", text: "The free shuttle for house guests. On a clear road it can be quicker. In heavy snow it takes as long as it takes." },
    ],
    tip: "No seat on our shuttle? Public express buses run from the East Exit to Hakuba Happo Bus Terminal, in roughly 70 to 100 minutes depending on the stop and the snow.",
  },
  {
    id: "shinjuku",
    from: "Shinjuku, no change",
    kanji: "新宿",
    total: "About 4 hours",
    summary: "One train through the mountains, all the way to Hakuba Station.",
    steps: [
      { mode: "train", time: "About 4 h", title: "Shinjuku to Hakuba", text: "Limited express Azusa, but only the few that go beyond Matsumoto on the Oito Line. Check the day you travel. All seats are reserved." },
      { mode: "bus", time: "10 min", title: "Hakuba Station to Kazahana", text: "Free shuttle, on request. Without it, a taxi." },
    ],
    tip: "Sit on the left after Matsumoto. The Northern Alps are to the west.",
  },
  {
    id: "airport",
    from: "Haneda or Narita",
    kanji: "空港",
    total: "Most of a day",
    summary: "One seat to Hakuba by shared shuttle, or the train by way of Tokyo.",
    steps: [
      { mode: "bus", time: "5 to 7 h", title: "Shared airport shuttle", text: "In winter, companies run booked shuttles from both airports to Hakuba. Slower than the train, but your ski bag never changes hands." },
      { mode: "train", time: "4 to 6 h", title: "Or by train", text: "Airport line to Tokyo Station, Shinkansen to Nagano, our shuttle. Haneda is much closer to the city than Narita." },
    ],
    tip: "If you land after 16:00, sleep in Tokyo or Nagano and arrive rested. Look up the last bus from Nagano before you book your flight.",
  },
  {
    id: "car",
    from: "By car",
    kanji: "車",
    total: "From Tokyo, 4 hours or more",
    summary: "Possible, beautiful and only for people who know snow.",
    steps: [
      { mode: "car", time: "3 h or more", title: "Expressway to Nagano or Azumino", text: "Tolls apply. Fill up before you leave the expressway." },
      { mode: "car", time: "60 min or more", title: "The valley road to Hakuba", text: "Steep in places and often white. Parking at Kazahana is free, and we lend you a shovel." },
    ],
    tip: "Nagano's road rules ask for winter tyres or chains on snowy and icy roads. Confirm the tyres when you book the car. Rental firms can refuse a car without them.",
  },
];

export const drivingRules: [string, string][] = [
  ["Permit", "Japan accepts international driving permits issued under the 1949 Geneva Convention. Get yours at home, before you fly."],
  ["Translation", "Licences from Switzerland, Germany, France, Belgium, Monaco and Taiwan are used with an official Japanese translation instead."],
  ["Carry", "The permit or translation, your own licence and your passport."],
  ["Limit", "One year at most from the day you enter Japan."],
];

export const travelSources = [
  { label: "JR East timetables", href: "https://timetables.jreast.co.jp/en/" },
  { label: "Alpico bus", href: "https://visit-nagano.alpico.co.jp/" },
  { label: "Japan Automobile Federation: driving in Japan", href: "https://english.jaf.or.jp/driving-in-japan" },
  { label: "Nagano police: winter road rules", href: "https://www.pref.nagano.lg.jp/police/english/winter-road/act.html" },
];
