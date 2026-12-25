export type Lesson = { id: string; name: string; kanji: string; price: number; unit: string; time: string; group: string; ages: string; text: string };

export const lessons: Lesson[] = [
  { id: "group", name: "Group lesson", kanji: "組", price: 9500, unit: "per person, half day", time: "10:00 to 12:30", group: "Up to 6", ages: "From 13", text: "Same level, same slope, one teacher. The easiest way to learn and to find people to ski with." },
  { id: "private", name: "Private lesson", kanji: "個", price: 48000, unit: "per lesson, 3 hours", time: "08:30 or 13:00", group: "1 to 4", ages: "From 4", text: "Your own teacher, your own pace. Bring a partner, a child or a bad habit you want to lose." },
  { id: "kids", name: "Snow kids", kanji: "子", price: 16500, unit: "per child, full day", time: "10:00 to 15:00", group: "Up to 5", ages: "4 to 12", text: "Two hours, noodles, two hours. Meeting point at the Kodomo Carpet, collection at the hot chocolate." },
  { id: "trees", name: "Birch tree guide", kanji: "樺", price: 52000, unit: "per group, half day", time: "08:30 to 12:30", group: "1 to 4", ages: "From 14", text: "For good skiers who are new to trees. How to look at the gaps and not the trunks, inside our own marked glades." },
  { id: "guided", name: "Guided backcountry", kanji: "山", price: 96000, unit: "per group, full day", time: "07:30 to 15:00", group: "1 to 5", ages: "From 18", text: "A day beyond the boundary with a mountain guide. Beacon, shovel and probe are included, and so is an hour of practice before we leave." },
];

export const levelsAsked = [
  { value: "never", label: "I have never skied" },
  { value: "green", label: "I can stop and turn" },
  { value: "red", label: "I ski blue and red runs" },
  { value: "black", label: "I ski anything" },
];

export const wishes = [
  { value: "learn", label: "Learn or improve" },
  { value: "company", label: "Meet other people" },
  { value: "trees", label: "Ski the trees" },
  { value: "beyond", label: "Go beyond the ropes" },
];

/** The one lesson we would book, and why. */
export function advise(age: number, level: string, wish: string): { id: string; why: string } {
  if (age < 4) return { id: "private", why: "We teach from the age of 4. Until then, the carpet and a sledge are free, and we are happy to show you both." };
  if (age <= 12) return { id: "kids", why: "Children learn fastest from each other. For a shy child, choose a private lesson for the first morning." };
  if (wish === "beyond") {
    if (age < 18) return { id: "trees", why: "Our backcountry days start at 18. The marked glades are the best training for them." };
    return level === "black" ? { id: "guided", why: "You need to be at ease on any snow, and fit enough to walk uphill for two hours." } : { id: "trees", why: "The backcountry asks for calm turns in deep snow. A morning in the birches is the right step before it." };
  }
  if (wish === "trees") {
    if (age < 14) return { id: "private", why: "Tree guiding starts at 14. A private teacher can still show you the widest glade." };
    return level === "never" || level === "green" ? { id: "group", why: "Trees come later. Get your turns sure on the Sakka face first; it takes most people a few days." } : { id: "trees", why: "Your guide picks glades with the right space for your turns." };
  }
  if (wish === "company") return { id: "group", why: "Groups are small and sorted by level, and they usually end up at the same lunch table." };
  return level === "never" ? { id: "group", why: "Everyone in the group starts from zero, on the free carpet, so you do not need a lift pass on day one." } : { id: "private", why: "Three hours with one teacher change more than a week on your own." };
}
