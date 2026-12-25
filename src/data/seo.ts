import { faqGroups } from "./faq";
import { articles } from "./journal";

export const site = {
  name: "Kazahana Hakuba",
  lang: "en",
  dir: "ltr" as "ltr" | "rtl",
  locale: "en_US",
  /** 1200x630 share image in /public */
  image: "/og.jpg",
};

export type PageMeta = {
  path: string;
  /** Unique, 30 to 60 characters, main keyword first */
  title: string;
  /** Unique, 110 to 160 characters */
  description: string;
  noindex?: boolean;
  /** Page language when it is not the site language */
  lang?: string;
  locale?: string;
  /** Extra JSON-LD objects. Breadcrumbs are added automatically. */
  jsonLd?: object[];
};

const context = "https://schema.org";
const org = { "@type": "Organization", name: site.name };

const faqLd = {
  "@context": context,
  "@type": "FAQPage",
  mainEntity: faqGroups.flatMap((g) => g.items).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

/** One entry per real URL, detail pages included. The build pre-renders each one and lists it in the sitemap. */
const topics: PageMeta[] = [
  { path: "/", title: "Ski resort and ryokan in Japan", description: "A 24-room ski ryokan in Hakuba, Nagano: 36 runs on three faces, 11 metres of snow a season and a cedar onsen. A concept website with sample prices." },
  { path: "/mountain", title: "Hakuba ski terrain: 3 faces, 16 lifts", description: "Groomed cruisers on the Sakka face, birch glades on the Kokusai side and the 1,840 m top station: compare our three faces and all sixteen lifts." },
  { path: "/snow-report", title: "Snow report with season chart", description: "New snow, base depth at three heights, lift status and a season chart you can read week by week. Sample data for a concept ski resort in Hakuba." },
  { path: "/trail-map", title: "Trail map with 36 ski runs", description: "An interactive trail map of 36 runs on three faces. Filter by green, blue, red and black, find the night runs, or use the list on your phone." },
  { path: "/ski-school", title: "Ski lessons in Hakuba in English", description: "Group, private and children's ski lessons in English and Japanese, birch tree guiding and backcountry days. Find the lesson that fits in three clicks." },
  { path: "/ryokan", title: "Ski-in ryokan in Hakuba: rooms, rates", description: "Tatami rooms, suites with a private onsen and timber lofts, forty steps from the first lift. Compare our eight room types, rates and house customs." },
  { path: "/ryokan/mountain-view-twin", title: "Mountain view twin tatami room", description: "Eight tatami mats, two linen futons and a window seat on the ridge: 28 m² for two guests, breakfast and onsen included, with a floor plan and rates." },
  { path: "/ryokan/tatami-suite", title: "Tatami suite with private onsen", description: "A 54 m² tatami suite for up to four guests with its own cedar bath, fed by the house spring. See the floor plan, what is inside and the rates." },
  { path: "/ryokan/chalet-loft", title: "Chalet loft for six in Hakuba", description: "A 92 m² timber loft for two families or six friends, with kitchen, drying room and old farmhouse beams, thirty steps from the ryokan and the onsen." },
  { path: "/ryokan/fir-tree-double", title: "Fir tree double with a real bed", description: "A quiet 32 m² double with a real mattress, an oak floor and a window on a snowy fir: breakfast and onsen included, with a floor plan and rates." },
  { path: "/ryokan/tea-room-for-one", title: "Tea room, a single for one guest", description: "Four and a half tatami mats, one futon and a pot of tea: a 16 m² room at a single price for people who travel to Hakuba alone. Floor plan and rates." },
  { path: "/ryokan/storehouse-room", title: "Old storehouse room with clay walls", description: "Sleep behind thick clay walls in our old buckwheat storehouse: 40 m² for up to three guests, joined to the ryokan and the onsen by a covered walk." },
  { path: "/ryokan/family-tatami-room", title: "Family tatami room for five", description: "Ten tatami mats, three futons, a low double bed and a family bath: 46 m² for parents with up to three children, with a floor plan and nightly rates." },
  { path: "/ryokan/corner-room", title: "Corner room with a window bath", description: "The largest room in the ryokan: 62 m² for two with glass on two sides and a bathtub at the window, high above the morning fog. Plan and rates inside." },
  { path: "/onsen", title: "Onsen in Hakuba: baths and etiquette", description: "Outdoor, indoor and private cedar baths at 42°C, opening hours, our tattoo policy and onsen etiquette in eight simple steps for first time visitors." },
  { path: "/dining", title: "Kaiseki dinner and soba in Hakuba", description: "Seven course kaiseki with valley wasabi and Shinshu beef, soba milled in the morning and two kinds of breakfast. Menus by season, hours and diets." },
  { path: "/lift-passes", title: "Hakuba lift passes 2026/27, calculator", description: "Work out lift passes for adults and children from one to seven days, compare the resort pass with the valley pass and see which one is cheaper." },
  { path: "/packages", title: "Hakuba ski packages for 2026/27", description: "Four stays with a plan for every day: the stay and ski week in March, midweek powder, a family loft with ski school, and two green days in summer." },
  { path: "/book", title: "Plan your ski stay in Hakuba", description: "Choose dates, a room and extras, and see the price of your stay night by night. A demo booking for a concept ryokan: nothing is sent or charged." },
  { path: "/our-story", title: "Our story: wind, flower and snow", description: "How two families turned a soba kitchen with one bath into a small ski resort, what kazahana means, and why Hakuba is called the white horse." },
  { path: "/journal", title: "Hakuba journal: snow, onsen, soba", description: "Short, useful notes from a Hakuba ryokan: snow from a blue sky, a first onsen, backcountry rules, the best week to ski and how to eat soba." },
  ...articles.map((a) => ({
    path: `/journal/${a.slug}`,
    title: a.seoTitle,
    description: a.seoDescription,
    jsonLd: [{ "@context": context, "@type": "Article", headline: a.title, description: a.seoDescription, inLanguage: "en", articleSection: a.topic, datePublished: a.date, author: org, publisher: org }],
  })),
  { path: "/getting-to-hakuba", title: "Tokyo to Hakuba by train, bus or car", description: "Four ways to Hakuba with honest times: Shinkansen to Nagano, the direct Azusa from Shinjuku, airport shuttles, and what to know before you drive." },
  { path: "/summer", title: "Hakuba in summer: walks and flowers", description: "Ridge walks, alpine flowers, stars and autumn colour: an almanac for Hakuba from June to October, with three walks that start at our door." },
  { path: "/faq", title: "Hakuba ski trip questions answered", description: "Clear answers about snow, night skiing, onsen and tattoos, accommodation tax, trains from Tokyo, driving licences, children and cancelling a stay.", jsonLd: [faqLd] },
  { path: "/contact", title: "Contact the concierge", description: "Ask our concierge about rooms, trains, dinner or lessons, in English or Japanese. A demo form for a concept website: no message is really sent." },
  { path: "/ja", title: "風花 白馬の温泉スキー旅館", description: "長野県白馬村、全24室のスキー旅館「風花」の日本語ページです。三つの斜面に36コース、42度の杉の温泉、七品の会席料理、お部屋の料金、リフト券、東京からのアクセスをまとめてご案内します。架空の宿を題材にしたコンセプトサイトで、実際のご予約はできません。", lang: "ja", locale: "ja_JP" },
  { path: "/privacy", title: "Privacy notice for this website", description: "This concept website sets no cookies, loads no trackers and sends none of the details you type into its forms. Read what that means in plain words." },
  { path: "/terms", title: "Terms of use of this website", description: "Kazahana is an invented resort. Rooms, prices, reviews and snow figures are samples, no booking is possible, and nothing here is mountain advice." },
];

/** The browser tab always starts with the site name. */
const named = (page: PageMeta): PageMeta => ({ ...page, title: `${site.name} | ${page.title}` });

export const pages = topics.map(named);

export const notFound = named({
  path: "/404",
  title: "Page not found",
  description: "This page does not exist or has moved.",
  noindex: true,
});

export const metaFor = (pathname: string) => pages.find((p) => p.path === (pathname.replace(/\/+$/, "") || "/")) ?? notFound;
