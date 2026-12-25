export type Course = { kanji: string; reading: string; course: string; winter: string; summer: string };

export const kaiseki: Course[] = [
  { kanji: "先付", reading: "sakizuke", course: "A first bite", winter: "Walnut tofu, wasabi from the valley", summer: "Chilled corn tofu, wasabi flower" },
  { kanji: "八寸", reading: "hassun", course: "The season on one tray", winter: "Smoked trout, pickled nozawana, black beans", summer: "Sweetfish, green plum, young ginger" },
  { kanji: "向付", reading: "mukozuke", course: "Sashimi", winter: "Shinshu salmon, winter radish", summer: "Shinshu salmon, cucumber, myoga" },
  { kanji: "炊合", reading: "takiawase", course: "Simmered", winter: "Daikon, mountain yam and duck", summer: "Aubergine, okra and river shrimp" },
  { kanji: "焼物", reading: "yakimono", course: "Grilled", winter: "Shinshu beef over apple wood", summer: "Shinshu beef, sansho pepper" },
  { kanji: "御飯", reading: "gohan", course: "Rice, miso soup, pickles", winter: "Rice cooked with mushrooms", summer: "Rice cooked with edamame" },
  { kanji: "水物", reading: "mizumono", course: "Something sweet", winter: "Baked Nagano apple, sake lees ice cream", summer: "Peach, shiso jelly" },
];

export const tables = [
  { name: "Breakfast room", kanji: "朝", hours: "07:00 to 10:00", price: "Included with your room", text: "Grilled fish, rice, miso soup and pickles, or eggs and sourdough from our own oven. Coffee is on from 06:30 for the first chair." },
  { name: "Soba counter", kanji: "昼", hours: "11:00 to 14:30", price: "From ¥1,400", text: "Ten stools and a stone mill. You can ski to it from the Tsubaki run. When the day's dough is gone, we close." },
  { name: "Kaiseki dinner", kanji: "夜", hours: "From 18:30, last table 20:00", price: "¥14,000 a person", text: "Seven courses, about two hours. Book by noon, so the kitchen knows how many apples to put in the oven." },
  { name: "The hearth bar", kanji: "酒", hours: "15:00 to 23:00", price: "Sake from ¥900", text: "Twelve sakes from Nagano breweries, a fire, and hot amazake without alcohol for everyone else." },
];

export const diets: [string, string][] = [
  ["Vegetarian", "Yes, with a day's notice. We make the stock from kombu and dried mushrooms."],
  ["Vegan", "Yes, with two days' notice. Dinner is then six courses."],
  ["Halal", "We can leave out pork and alcohol, but our kitchen is not certified."],
  ["No gluten", "Tell us early. Soy sauce contains wheat, and our soba is cut on the same board as wheat noodles."],
  ["Allergies", "Write to us before you book. If we cannot cook for you safely, we will say so."],
];
