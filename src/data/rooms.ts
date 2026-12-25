import type { PhotoName } from "./photos";

/** One tatami mat is drawn as 2 by 1 units. */
export type PlanItem = { kind: "mat" | "bed" | "bath" | "table" | "wood" | "stone" | "stair"; x: number; y: number; w: number; h: number; label?: string };

export type Room = {
  slug: string;
  name: string;
  kanji: string;
  reading: string;
  guests: number;
  size: number;
  extra?: string;
  /** Lowest nightly rate for the whole room, in yen */
  rate: number;
  peak: number;
  summer: number;
  count: number;
  photo: PhotoName;
  photoAlt: string;
  gallery: { name: PhotoName; alt: string; caption: string }[];
  short: string;
  intro: string;
  text: string[];
  facts: [string, string][];
  inside: string[];
  goodFor: string;
  think: string;
  plan: { w: number; h: number; items: PlanItem[]; windows: [number, number, number, number][] };
};

export const rooms: Room[] = [
  {
    slug: "mountain-view-twin",
    name: "Mountain view twin",
    kanji: "山",
    reading: "yama",
    guests: 2,
    size: 28,
    rate: 48000,
    peak: 58000,
    summer: 32000,
    count: 6,
    photo: "futon",
    photoAlt: "A made-up futon on tatami with a low wooden table in morning light",
    gallery: [
      { name: "shoji", alt: "Paper screen window with a low bench and a clay jar on tatami", caption: "Paper screens soften the first light off the snow." },
      { name: "matcha", alt: "A bowl of green matcha on a woven mat", caption: "Matcha and a small sweet are waiting when you arrive." },
    ],
    short: "Eight tatami mats, two futons and one window on the ridge.",
    intro: "Our simplest room, and the one most guests come back to. Eight mats, two linen futons and a window seat wide enough to put your boots on in.",
    text: [
      "In the day the room is empty on purpose. The futons sleep in the cupboard, and the low table takes the middle of the floor. While you are at dinner we lay the beds, close the screens and fill the kettle.",
      "Every twin looks at the ridge. Rooms on the second floor see the Sakka chair, so you can watch it start turning at 08:00 and leave the house ten minutes later.",
    ],
    facts: [["Beds", "Two single futons on cedar bases"], ["Bath", "Shower room, shared onsen downstairs"], ["Floor", "First and second"], ["Mats", "Eight"]],
    inside: ["Yukata, warm jacket and tabi socks", "Kettle, sencha and roasted hojicha", "Boot locker with a dryer by the ski door", "Wifi, two sockets by each pillow", "Heated floor along the window"],
    goodFor: "Couples and friends who ski all day",
    think: "Futons are close to the floor. If that is hard on your knees, ask us for a higher base.",
    plan: {
      w: 8,
      h: 6,
      items: [
        { kind: "wood", x: 0, y: 0, w: 6, h: 1, label: "Window seat" },
        { kind: "mat", x: 0, y: 1, w: 2, h: 1 }, { kind: "mat", x: 2, y: 1, w: 2, h: 1 }, { kind: "mat", x: 4, y: 1, w: 2, h: 1 },
        { kind: "mat", x: 0, y: 2, w: 1, h: 2 }, { kind: "mat", x: 1, y: 2, w: 2, h: 1 }, { kind: "mat", x: 3, y: 2, w: 2, h: 1 }, { kind: "mat", x: 5, y: 2, w: 1, h: 2 },
        { kind: "mat", x: 1, y: 3, w: 2, h: 1 }, { kind: "mat", x: 3, y: 3, w: 2, h: 1 },
        { kind: "bed", x: 1.1, y: 1.3, w: 1.5, h: 2.4 }, { kind: "bed", x: 3.2, y: 1.3, w: 1.5, h: 2.4 },
        { kind: "stone", x: 6, y: 0, w: 2, h: 3, label: "Shower" }, { kind: "wood", x: 6, y: 3, w: 2, h: 3, label: "Entrance" }, { kind: "wood", x: 0, y: 4, w: 6, h: 2, label: "Cupboard and table" },
      ],
      windows: [[0, 0, 6, 0]],
    },
  },
  {
    slug: "tatami-suite",
    name: "Tatami suite with private onsen",
    kanji: "湯",
    reading: "yu",
    guests: 4,
    size: 54,
    rate: 86000,
    peak: 104000,
    summer: 58000,
    count: 6,
    photo: "tatami-suite",
    photoAlt: "Tatami suite with a low bed and a wide window on snowy mountains",
    gallery: [
      { name: "indoor-bath", alt: "Steaming stone bath beside tall windows with snowy trees outside", caption: "The bath fills from the same spring as the big one downstairs." },
      { name: "tatami-table", alt: "Long low wooden table with bowls and floor cushions on tatami", caption: "Dinner can be served at your own table." },
    ],
    short: "Two rooms and a cedar bath that is only yours.",
    intro: "A sleeping room, a sitting room and, behind a sliding door, a cedar bath fed by our spring. You can soak at midnight in complete silence.",
    text: [
      "The suite is made of two tatami rooms that open into one. Two people have all the space in the world. A family of four closes the screens at nine and has two bedrooms.",
      "The bath is filled fresh for each stay and kept warm day and night. Because it is private you can bathe together, with children, or with tattoos, exactly as you like.",
    ],
    facts: [["Beds", "One low double, two futons"], ["Bath", "Private cedar onsen and shower"], ["Floor", "Third, corner"], ["Mats", "Sixteen"]],
    inside: ["Everything in the mountain view twin", "Private cedar bath with spring water", "Dinner in your room on request", "Tea chest with sencha from Shizuoka", "Down jackets to borrow for the balcony"],
    goodFor: "Families, honeymoons, first timers in an onsen",
    think: "There are only six. Weekends in January and February go first.",
    plan: {
      w: 12,
      h: 7,
      items: [
        { kind: "mat", x: 0, y: 0, w: 2, h: 1 }, { kind: "mat", x: 2, y: 0, w: 2, h: 1 }, { kind: "mat", x: 0, y: 1, w: 1, h: 2 }, { kind: "mat", x: 1, y: 1, w: 2, h: 1 }, { kind: "mat", x: 3, y: 1, w: 1, h: 2 }, { kind: "mat", x: 1, y: 2, w: 2, h: 1 }, { kind: "mat", x: 0, y: 3, w: 2, h: 1 }, { kind: "mat", x: 2, y: 3, w: 2, h: 1 },
        { kind: "mat", x: 4, y: 0, w: 2, h: 1 }, { kind: "mat", x: 6, y: 0, w: 2, h: 1 }, { kind: "mat", x: 4, y: 1, w: 1, h: 2 }, { kind: "mat", x: 5, y: 1, w: 2, h: 1 }, { kind: "mat", x: 7, y: 1, w: 1, h: 2 }, { kind: "mat", x: 5, y: 2, w: 2, h: 1 }, { kind: "mat", x: 4, y: 3, w: 2, h: 1 }, { kind: "mat", x: 6, y: 3, w: 2, h: 1 },
        { kind: "bed", x: 0.8, y: 0.7, w: 2.4, h: 2.6 }, { kind: "table", x: 5, y: 1.3, w: 2, h: 1.3, label: "Table" },
        { kind: "bath", x: 8.4, y: 0.4, w: 3.2, h: 2.4, label: "Cedar bath" }, { kind: "stone", x: 8, y: 0, w: 4, h: 4 },
        { kind: "wood", x: 0, y: 4, w: 8, h: 1.4, label: "Gallery" }, { kind: "wood", x: 0, y: 5.4, w: 5, h: 1.6, label: "Futon room" }, { kind: "wood", x: 5, y: 5.4, w: 3, h: 1.6, label: "Entrance" }, { kind: "stone", x: 8, y: 4, w: 4, h: 3, label: "Washroom" },
      ],
      windows: [[0, 0, 8, 0], [12, 0, 12, 3.4]],
    },
  },
  {
    slug: "chalet-loft",
    name: "Chalet loft",
    kanji: "梁",
    reading: "hari",
    guests: 6,
    size: 92,
    extra: "kitchen",
    rate: 132000,
    peak: 158000,
    summer: 88000,
    count: 4,
    photo: "loft-glass",
    photoAlt: "Tall timber living room with floor to ceiling glass at dusk",
    gallery: [
      { name: "loft-kitchen", alt: "Long timber kitchen and dining room with a wall of windows", caption: "A real kitchen, with a rice cooker that sings when it is done." },
      { name: "loft-window", alt: "White sofa under a small window with a snowy barn outside", caption: "The reading corner under the stairs." },
    ],
    short: "A timber house for six, with a kitchen and a drying room.",
    intro: "Four lofts stand thirty steps from the ryokan, under the same roof line. Inside: old beams, a long table, a kitchen and space for six pairs of wet gloves.",
    text: [
      "Downstairs is one tall room with glass on two sides. Upstairs, under the beams that gave the loft its name, there are two sleeping rooms and a tatami corner for the children.",
      "You can cook, or not. Breakfast in the ryokan is included, the soba counter is open at lunch, and dinner is a two minute walk through the snow.",
    ],
    facts: [["Beds", "Two doubles, two futons"], ["Bath", "Two shower rooms, shared onsen next door"], ["Floor", "Two storeys"], ["Mats", "Four and a half, upstairs"]],
    inside: ["Kitchen with hob, oven and rice cooker", "Drying room for six", "Washing machine", "Sledge and snow shovels at the door", "Breakfast basket if you prefer to stay in"],
    goodFor: "Two families, or six friends",
    think: "The stairs are steep, in the way of old farmhouses. We can fit a gate for small children.",
    plan: {
      w: 13,
      h: 7,
      items: [
        { kind: "wood", x: 0, y: 0, w: 8, h: 5, label: "Living room" }, { kind: "table", x: 4.4, y: 3.3, w: 3, h: 1.1, label: "Table for 8" }, { kind: "bed", x: 0.6, y: 0.6, w: 2.6, h: 1 },
        { kind: "stone", x: 8, y: 0, w: 5, h: 2.6, label: "Kitchen" }, { kind: "stair", x: 8, y: 2.6, w: 3, h: 1.4, label: "Up to the beams" }, { kind: "stone", x: 11, y: 2.6, w: 2, h: 2.4, label: "Shower" },
        { kind: "wood", x: 0, y: 5, w: 4, h: 2, label: "Drying room" }, { kind: "wood", x: 4, y: 5, w: 4, h: 2, label: "Entrance" }, { kind: "mat", x: 8, y: 5, w: 2, h: 1 }, { kind: "mat", x: 10, y: 5, w: 2, h: 1 }, { kind: "mat", x: 8, y: 6, w: 2, h: 1 }, { kind: "mat", x: 10, y: 6, w: 2, h: 1 }, { kind: "mat", x: 12, y: 5, w: 1, h: 2 }, { kind: "wood", x: 8, y: 4, w: 3, h: 1 },
      ],
      windows: [[0, 0, 8, 0], [0, 0, 0, 4.6]],
    },
  },
  {
    slug: "fir-tree-double",
    name: "Fir tree double",
    kanji: "樅",
    reading: "momi",
    guests: 2,
    size: 32,
    rate: 52000,
    peak: 63000,
    summer: 35000,
    count: 2,
    photo: "fir-room",
    photoAlt: "White bedroom with a wide bed and a window on a snow covered fir tree",
    gallery: [
      { name: "bedside-lamp", alt: "Bed with linen covers and a wool cushion beside a small lit lamp", caption: "A real mattress, linen covers and a lamp you can reach without sitting up." },
      { name: "linen-corner", alt: "White cushions in a corner below a tall window with thin curtains", caption: "The corner where the afternoon light ends up." },
    ],
    short: "White walls, an oak floor and a real bed below a big window.",
    intro: "For everyone who loves the idea of a ryokan and the comfort of a mattress. The bed is wide and knee high, and the fir outside carries more snow each morning.",
    text: [
      "There is no tatami here. The floor is oiled oak, warm from below, and you can keep your slippers on. Everything else belongs to the house: yukata in the basket, tea on the tray, breakfast by the window downstairs.",
      "Both rooms are on the quiet side, away from the lifts and the ski door. You will not hear the groomers at four in the morning. You will only see what they did.",
    ],
    facts: [["Beds", "One wide double, knee high"], ["Bath", "Shower room, shared onsen downstairs"], ["Floor", "Second, quiet side"], ["Mats", "None, oiled oak"]],
    inside: ["Mattress with a wool topper", "Reading lamp on each side", "Kettle, sencha and roasted hojicha", "Yukata, warm jacket and slippers", "Blackout blind for late mornings"],
    goodFor: "Tired knees, light sleepers, long mornings",
    think: "These windows look at the fir and the village roofs. For the ridge, choose a mountain view twin.",
    plan: {
      w: 9,
      h: 6,
      items: [
        { kind: "wood", x: 0, y: 0, w: 7, h: 1, label: "Window bench" }, { kind: "wood", x: 0, y: 1, w: 7, h: 5, label: "Oak floor" },
        { kind: "bed", x: 0.4, y: 1.8, w: 2.3, h: 2.7 }, { kind: "table", x: 5.2, y: 1.6, w: 1.4, h: 1.2, label: "Table" },
        { kind: "stone", x: 7, y: 0, w: 2, h: 3, label: "Shower" }, { kind: "wood", x: 7, y: 3, w: 2, h: 3, label: "Entrance" },
      ],
      windows: [[0, 0, 6, 0]],
    },
  },
  {
    slug: "tea-room-for-one",
    name: "Tea room for one",
    kanji: "茶",
    reading: "cha",
    guests: 1,
    size: 16,
    rate: 29000,
    peak: 35000,
    summer: 20000,
    count: 2,
    photo: "tea-room",
    photoAlt: "Low table with a teapot and two cups on tatami, bamboo blind glowing in the sun",
    gallery: [
      { name: "tea-cushions", alt: "Floor cushions and a tray of tea in a tatami room with a bamboo blind", caption: "Sit on the side of the sun. It moves across the mats all morning." },
      { name: "teapot", alt: "Small green teapot on a linen cloth beside dried flowers", caption: "Your pot, for the whole stay. We only change the tea." },
    ],
    short: "Four and a half mats, one futon and a good pot of tea.",
    intro: "Four and a half mats is the classic size of a Japanese tea room. It turns out to be exactly right for one person, one futon and one book.",
    text: [
      "People who travel alone often pay for a second bed they do not need. This room has one futon and one price. By day the futon is in the cupboard and the low table is yours.",
      "If you want company, it is close by. The long table at breakfast is for everybody, and group lessons usually end with somebody asking who is hungry.",
    ],
    facts: [["Beds", "One futon on a cedar base"], ["Bath", "Shower room, shared onsen next door"], ["Floor", "First, garden side"], ["Mats", "Four and a half"]],
    inside: ["Teapot, two cups and three kinds of tea", "Bamboo blind and paper screen", "Low table that works as a desk", "Yukata, warm jacket and tabi socks", "Boot locker with a dryer by the ski door"],
    goodFor: "Travelling alone, reading, writing",
    think: "It is small on purpose. Large suitcases sleep in the luggage room, two doors away.",
    plan: {
      w: 7,
      h: 4,
      items: [
        { kind: "mat", x: 0, y: 0, w: 2, h: 1 }, { kind: "mat", x: 2, y: 0, w: 1, h: 2 }, { kind: "mat", x: 1, y: 2, w: 2, h: 1 }, { kind: "mat", x: 0, y: 1, w: 1, h: 2 }, { kind: "mat", x: 1, y: 1, w: 1, h: 1 },
        { kind: "bed", x: 0.15, y: 0.35, w: 1.2, h: 2.3 }, { kind: "table", x: 1.7, y: 1, w: 1.1, h: 0.9, label: "Tea" },
        { kind: "wood", x: 0, y: 3, w: 3, h: 1, label: "Cupboard" }, { kind: "wood", x: 3, y: 0, w: 2, h: 4, label: "Entrance" },
        { kind: "stone", x: 5, y: 0, w: 2, h: 2.4, label: "Shower" }, { kind: "wood", x: 5, y: 2.4, w: 2, h: 1.6, label: "Clothes" },
      ],
      windows: [[0, 0, 3, 0]],
    },
  },
  {
    slug: "storehouse-room",
    name: "Old storehouse room",
    kanji: "蔵",
    reading: "kura",
    guests: 3,
    size: 40,
    rate: 64000,
    peak: 77000,
    summer: 43000,
    count: 1,
    photo: "storehouse-room",
    photoAlt: "Low wooden bed against a clay wall under old beams, with a small lamp",
    gallery: [
      { name: "snowed-in", alt: "Timber building deep in snow at night with one warm window", caption: "The storehouse in January. One window, and one light on." },
      { name: "clay-wall", alt: "Clay wall and a wooden stool beside a low bed with a wool blanket", caption: "The clay keeps the room still, and warm until morning." },
    ],
    short: "Thick clay walls, one small window and total quiet.",
    intro: "A kura is a storehouse with walls of clay, built to keep rice and buckwheat safe from fire. This one kept ours. Now it keeps you warm.",
    text: [
      "The walls are as thick as a forearm is long, so there is no sound and hardly any change in temperature. We left the clay and the beams as they were and put in a low bed, heating under the floor and a shower.",
      "There is only one storehouse, so there is only one of these rooms. A covered walk leads to the ryokan and the onsen. You need slippers for it, not boots.",
    ],
    facts: [["Beds", "One low double, one futon"], ["Bath", "Shower room, onsen by a covered walk"], ["Floor", "Ground, own building"], ["Mats", "Two, under the futon"]],
    inside: ["Heated oak floor", "Thick wool blankets", "Record player and nine records", "Kettle, sencha and buckwheat tea", "Lantern for the covered walk"],
    goodFor: "Couples, deep sleepers, bad weather",
    think: "One small window means little daylight. If you like to wake with the sun, take a twin.",
    plan: {
      w: 10,
      h: 7,
      items: [
        { kind: "wood", x: 0, y: 0, w: 7, h: 5 }, { kind: "mat", x: 4, y: 0.4, w: 1, h: 2 }, { kind: "mat", x: 5, y: 0.4, w: 1, h: 2 },
        { kind: "bed", x: 0.5, y: 0.5, w: 2.4, h: 2.7 }, { kind: "bed", x: 4.4, y: 0.5, w: 1.2, h: 1.8 }, { kind: "table", x: 4, y: 3.2, w: 1.8, h: 1.1, label: "Table" },
        { kind: "stone", x: 7, y: 0, w: 3, h: 3, label: "Shower" }, { kind: "wood", x: 7, y: 3, w: 3, h: 4, label: "Entrance" }, { kind: "wood", x: 0, y: 5, w: 7, h: 2, label: "Covered walk to the ryokan" },
      ],
      windows: [[0, 1.2, 0, 2.8]],
    },
  },
  {
    slug: "family-tatami-room",
    name: "Family tatami room",
    kanji: "川",
    reading: "kawa",
    guests: 5,
    size: 46,
    rate: 78000,
    peak: 94000,
    summer: 52000,
    count: 2,
    photo: "family-room",
    photoAlt: "Bright room with a low wooden bed, a tatami corner and a long low table",
    gallery: [
      { name: "low-table", alt: "Long wooden table with three stools beside a bamboo blind", caption: "A table for drawing, card games and the second dinner." },
      { name: "low-bed", alt: "Low wide wooden bed with linen covers in warm light", caption: "The low bed, for whoever is woken first." },
    ],
    short: "Ten mats for the futons, a low double bed and a long table.",
    intro: "Japanese families say they sleep like the character for river, 川: a parent on each side and the child in the middle. This room has space for the whole river.",
    text: [
      "In the evening we lay three futons side by side on ten mats. The double bed stands next to them, one step away. Everyone sleeps in one room, and nobody can fall out of anything.",
      "In the morning the futons go back into the cupboard and the floor is free. There is a bath with a low edge, a step for the washbasin and a line for eleven wet gloves. We counted.",
    ],
    facts: [["Beds", "One low double, three futons"], ["Bath", "Family bathroom with tub"], ["Floor", "First, garden side"], ["Mats", "Ten"]],
    inside: ["Children's yukata in three sizes", "Box of wooden toys and card games", "Bathtub with a low edge and a step", "Drying line and boot rack", "Night light in the corridor"],
    goodFor: "Parents with up to three children",
    think: "It is one open room. If you need a door between you and the children, look at the chalet loft.",
    plan: {
      w: 11,
      h: 7,
      items: [
        { kind: "mat", x: 0, y: 0, w: 2, h: 1 }, { kind: "mat", x: 2, y: 0, w: 2, h: 1 }, { kind: "mat", x: 4, y: 0, w: 1, h: 2 }, { kind: "mat", x: 0, y: 1, w: 1, h: 2 }, { kind: "mat", x: 1, y: 1, w: 2, h: 1 },
        { kind: "mat", x: 3, y: 1, w: 1, h: 2 }, { kind: "mat", x: 1, y: 2, w: 2, h: 1 }, { kind: "mat", x: 4, y: 2, w: 1, h: 2 }, { kind: "mat", x: 0, y: 3, w: 2, h: 1 }, { kind: "mat", x: 2, y: 3, w: 2, h: 1 },
        { kind: "bed", x: 0.3, y: 0.6, w: 1.2, h: 2.4 }, { kind: "bed", x: 1.8, y: 0.6, w: 1.2, h: 2.4 }, { kind: "bed", x: 3.3, y: 0.6, w: 1.2, h: 2.4 },
        { kind: "wood", x: 5, y: 0, w: 3, h: 4 }, { kind: "bed", x: 5.4, y: 0.6, w: 2.2, h: 2.6 },
        { kind: "stone", x: 8, y: 0, w: 3, h: 4 }, { kind: "bath", x: 8.4, y: 0.4, w: 2.2, h: 1.3, label: "Bath" },
        { kind: "wood", x: 0, y: 4, w: 7, h: 1.6 }, { kind: "table", x: 1.6, y: 4.3, w: 3.4, h: 1, label: "Long table" }, { kind: "stone", x: 7, y: 4, w: 4, h: 1.6, label: "Washbasins" },
        { kind: "wood", x: 0, y: 5.6, w: 5, h: 1.4, label: "Futons and toys" }, { kind: "wood", x: 5, y: 5.6, w: 6, h: 1.4, label: "Entrance" },
      ],
      windows: [[0, 0, 5, 0]],
    },
  },
  {
    slug: "corner-room",
    name: "Corner room with window bath",
    kanji: "霧",
    reading: "kiri",
    guests: 2,
    size: 62,
    rate: 98000,
    peak: 118000,
    summer: 66000,
    count: 1,
    photo: "corner-room",
    photoAlt: "Wide room with a bed and a white bathtub in front of tall windows above misty snowy hills",
    gallery: [
      { name: "washroom", alt: "Stone washbasin with folded towels and a white orchid in a basket", caption: "A long stone basin, and towels that are never thin." },
      { name: "ridge-window", alt: "Person standing at a tall window above layers of misty hills", caption: "Before sunrise the valley is full of fog. Then it drains." },
    ],
    short: "The west end of the house, with a bathtub at the glass.",
    intro: "The largest room under the ryokan roof has glass on two sides and a bathtub where others would put a sofa. On cold mornings you lie above a sea of fog.",
    text: [
      "Kiri means mist. The valley fills with it on clear winter nights, and this is the room to watch it from. The bed faces the window, so you do not even have to get up.",
      "The tub holds ordinary hot water, as deep and as hot as you like, with cedar oil if you ask. For the real spring, the shared onsen is two floors below, and the tatami suites have their own.",
    ],
    facts: [["Beds", "One wide low double"], ["Bath", "Tub at the window, washroom with shower"], ["Floor", "Third, west end"], ["Mats", "Three, in the sitting corner"]],
    inside: ["Bathtub with a view and cedar oil", "Binoculars on the window sill", "Sitting corner with floor cushions", "Breakfast in your room on request", "Underfloor heating in every corner"],
    goodFor: "Anniversaries, fog, sunrise",
    think: "The bath stands in the room, not behind a door. Travel with somebody you like.",
    plan: {
      w: 12,
      h: 7,
      items: [
        { kind: "wood", x: 0, y: 0, w: 9, h: 5 }, { kind: "bed", x: 1, y: 1.7, w: 2.8, h: 2.8 }, { kind: "bath", x: 6.2, y: 0.4, w: 2.4, h: 1.3, label: "Bath" }, { kind: "table", x: 6.4, y: 3, w: 1.6, h: 1.2, label: "Table" },
        { kind: "stone", x: 9, y: 0, w: 3, h: 3, label: "Washroom" }, { kind: "wood", x: 9, y: 3, w: 3, h: 2, label: "Wardrobe" },
        { kind: "mat", x: 0, y: 5, w: 2, h: 1 }, { kind: "mat", x: 0, y: 6, w: 2, h: 1 }, { kind: "mat", x: 2, y: 5, w: 1, h: 2 },
        { kind: "wood", x: 3, y: 5, w: 4, h: 2, label: "Sitting corner" }, { kind: "wood", x: 7, y: 5, w: 5, h: 2, label: "Entrance" },
      ],
      windows: [[0, 0, 9, 0], [0, 0, 0, 5]],
    },
  },
];

export const roomBySlug = (slug?: string) => rooms.find((r) => r.slug === slug);
export const roomMeta = (r: Room) => `${r.guests} ${r.guests === 1 ? "guest" : "guests"} · ${r.size} m²${r.extra ? ` · ${r.extra}` : ""}`;
