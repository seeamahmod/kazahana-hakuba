export type Faq = { q: string; a: string };

/** Home page questions. The first answer is copy from the design. */
export const homeFaq: Faq[] = [
  { q: "When is the best time to ski in Hakuba?", a: "January and February bring the deepest powder, with snow most days. Late February to March has more sunshine and quieter slopes, and spring skiing runs until early April." },
  { q: "How do I get to Hakuba from Tokyo?", a: "Take the Hokuriku Shinkansen to Nagano, which is about 80 to 90 minutes on the faster trains. Our free shuttle meets you there. In winter, allow an hour or more for the road over to Hakuba." },
  { q: "Do you offer ski and snowboard lessons in English?", a: "Yes. Every teacher at our ski school works in English and Japanese. Children start at the age of 4, and there are group lessons, private lessons and guided days." },
  { q: "Can I rent skis, snowboards and clothing at the resort?", a: "Yes. The rental room is next to the ski door, with skis, boards, boots, helmets, jackets and gloves in adult and child sizes. Tell us your height and shoe size when you book and it will be ready." },
  { q: "Is the onsen included with my room?", a: "Yes. The indoor and outdoor baths are free for house guests from 06:00 to 23:00, and so is the private bath, which you book by the hour at the front desk." },
];

export const faqGroups: { id: string; title: string; kanji: string; items: Faq[] }[] = [
  {
    id: "mountain",
    title: "On the mountain",
    kanji: "山",
    items: [
      homeFaq[0],
      homeFaq[2],
      homeFaq[3],
      { q: "Which runs are open at night?", a: "Sakka Main, Akari, Tsubaki and Yunohana are lit until 21:00. All four are blue runs on the Sakka face, and night skiing is part of every pass." },
      { q: "Can I ski off the marked runs?", a: "Inside the marked birch glades, yes. Outside the boundary, only through an official gate, with avalanche gear, a trip plan and people who know what they are doing. Our guides can take you." },
      { q: "What happens on a day with too much wind?", a: "The Kita face closes first, and the birches on the Kokusai side stay open longest. If fewer than half of our lifts run, the day does not count on your pass." },
    ],
  },
  {
    id: "stay",
    title: "In the ryokan",
    kanji: "宿",
    items: [
      homeFaq[4],
      { q: "Is breakfast included?", a: "Yes, in every room. You choose between grilled fish, rice and miso, or eggs and sourdough. Kaiseki dinner is extra, at ¥14,000 a person." },
      { q: "Do I have to sleep on the floor?", a: "Nearly. Our futons lie on low cedar bases, about as high as a step. If you want a normal mattress, choose a fir tree double. In the other rooms we can raise the bed, if you tell us before you come." },
      { q: "When can I check in and out?", a: "Rooms are ready from 15:00 and yours until 11:00. On both days you can use the lockers, the onsen and the drying room for as long as you like." },
      { q: "I have a tattoo. Can I use the onsen?", a: "Yes. Small tattoos are fine in our shared baths. For large ones we ask you to use the private bath, which is free for house guests. Other places have other rules, so always ask." },
      { q: "Is there a tax on top of the price?", a: "Consumption tax is included in our prices. Since 1 June 2026 Nagano has an accommodation tax, and Hakuba village sets its own rates, which depend on the price of the room. It is charged per person and night, and paid at the hotel." },
    ],
  },
  {
    id: "travel",
    title: "Getting here",
    kanji: "道",
    items: [
      homeFaq[1],
      { q: "Is there a direct train?", a: "A few limited express Azusa services run from Shinjuku to Hakuba Station without a change. They take roughly four hours. Which days they run changes with the timetable, so look it up on the JR East website first." },
      { q: "Can I send my luggage ahead?", a: "Yes. Luggage delivery is common in Japan, and airports, hotels and many convenience stores accept suitcases and ski bags. Send them at least two days before you need them, more in heavy snow." },
      { q: "Should I drive?", a: "Only if you are used to snow. In Nagano you need winter tyres or chains on snowy and icy roads. You also need the right licence: an international permit under the 1949 Geneva Convention, or for some countries an official Japanese translation." },
    ],
  },
  {
    id: "booking",
    title: "Booking",
    kanji: "約",
    items: [
      { q: "Can I change or cancel?", a: "Free until 21 days before you arrive. After that we keep one night, and from 7 days before, half of the stay. If all trains to Nagano are cancelled, you pay nothing." },
      { q: "What do children pay?", a: "Children under 6 sleep and ski free. From 6 to 12 they pay a child price for passes and lessons. The room price is for the whole room, not per person." },
      { q: "Do you store skis over the summer?", a: "Yes, for guests who come back. We wax them in October, and they wait for you by the ski door." },
      { q: "Which languages do you speak?", a: "English and Japanese, all day. In the winter months there is usually somebody who speaks French, Mandarin or Thai as well. Just ask." },
    ],
  },
];
