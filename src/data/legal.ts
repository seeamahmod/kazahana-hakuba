export type LegalPage = { path: string; title: string; kanji: string; intro: string; sections: { h: string; p: string[] }[] };

export const legalPages: LegalPage[] = [
  {
    path: "/privacy",
    title: "Privacy",
    kanji: "私",
    intro: "The short version: this website does not know who you are, and it does not try to find out.",
    sections: [
      { h: "What we collect", p: ["Nothing. This is a concept website for a resort that does not exist. There are no accounts, no analytics, no advertising and no cookies."] },
      { h: "Forms", p: ["The booking page, the lesson request, the concierge form and the snow alert field check what you type inside your own browser. The answers appear on the page and are gone when you leave it. Nothing is sent and nothing is stored."] },
      { h: "Fonts, pictures and scripts", p: ["Everything is served from this website. Your browser does not contact any other company while you read."] },
      { h: "The server", p: ["The site is hosted by Vercel. Like every web host, it handles technical data such as your IP address to deliver the pages and protect the service. We do not use it to identify you."] },
      { h: "Links to other sites", p: ["A few pages link to official sources, for example the avalanche service or the railway. Their own privacy rules apply there."] },
    ],
  },
  {
    path: "/terms",
    title: "Terms",
    kanji: "約",
    intro: "Kazahana is an idea. You can walk through it, but you cannot check in.",
    sections: [
      { h: "A concept", p: ["Kazahana Hakuba, its rooms, lifts, prices, reviews, people and history are invented. It is not connected with any real resort, lift company or ryokan in Hakuba, and place names are used only to set the scene."] },
      { h: "No bookings", p: ["You cannot buy or reserve anything here. Every form ends with a demo result, and every price is a sample."] },
      { h: "Not for decisions on the mountain", p: ["The snow report, the lift status and the trail map are sample data. Never use them to plan a real day in the mountains. Use the reports of the real resorts and the avalanche service."] },
      { h: "Travel facts", p: ["Notes on trains, roads, licences and taxes were checked against public sources in December 2026. Rules and timetables change, so check them again before you travel."] },
      { h: "Rights", p: ["Design and code belong to their author. Photographs come from the design file and from Lummi. Icons are from Nucleo, and the typefaces are open source."] },
    ],
  },
];
