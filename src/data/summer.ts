export const summerMonths = ["Jun", "Jul", "Aug", "Sep", "Oct"];

/** 2 = at its best, 1 = possible, 0 = not now */
export const almanac: { name: string; kanji: string; score: number[]; note: string }[] = [
  { name: "Alpine flowers", kanji: "花", score: [1, 2, 2, 1, 0], note: "They follow the melting snow uphill." },
  { name: "Ridge walks", kanji: "歩", score: [1, 2, 2, 2, 2], note: "Old snow can lie on the path until July." },
  { name: "Mountain bikes", kanji: "輪", score: [1, 2, 2, 2, 1], note: "Two trails on the Sakka face." },
  { name: "Fireflies and stars", kanji: "星", score: [2, 1, 2, 2, 1], note: "Fireflies in early summer, stars after the rains." },
  { name: "River and lakes", kanji: "川", score: [0, 2, 2, 1, 0], note: "The water is melted snow. It feels like it." },
  { name: "Autumn colour", kanji: "紅", score: [0, 0, 0, 1, 2], note: "It starts at the top and walks down to the door." },
];

export const walks = [
  { name: "The stone markers", time: "1 h 30", climb: 120, length: "3.2 km", level: "Easy", text: "From the mid station along the shoulder of the ridge. Stone cairns every few hundred metres, benches at two of them." },
  { name: "Pond and back", time: "3 h", climb: 340, length: "6.4 km", level: "Moderate", text: "Up to a small pond that holds the whole mountain wall upside down when the wind is still. Go early." },
  { name: "The salt road", time: "4 h", climb: 210, length: "11 km", level: "Moderate", text: "A piece of the old path that carried salt from the Sea of Japan to Matsumoto. Moss, stone Buddhas and a tea house." },
];
