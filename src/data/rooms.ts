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
    count: 14,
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
];

export const roomBySlug = (slug?: string) => rooms.find((r) => r.slug === slug);
export const roomMeta = (r: Room) => `${r.guests} guests · ${r.size} m²${r.extra ? ` · ${r.extra}` : ""}`;
