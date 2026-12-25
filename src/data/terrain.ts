import type { PhotoName } from "./photos";

export type Terrain = { no: string; title: string; text: string; meta: string; photo: PhotoName; alt: string; to: string };

/** Card 04 is the ski school, so the list has a gap there. Run counts match the filters of the trail map. */
export const terrain: Terrain[] = [
  { no: "01", title: "Groomed cruisers", text: "Wide corduroy pistes on the Sakka face, groomed every night. Best for first days back on skis.", meta: "Green and blue · 14 runs", photo: "groomed-piste", alt: "Freshly groomed slope under a chairlift with mountains behind", to: "/trail-map?face=sakka" },
  { no: "02", title: "Birch tree runs", text: "Gladed lines through white birch on the Kokusai side. Deep, quiet and sheltered on stormy days.", meta: "Red and black · 9 runs", photo: "birch-trees", alt: "Snowboarder riding between white birch trees in falling snow", to: "/trail-map?face=kokusai" },
  { no: "03", title: "Night skiing", text: "Four floodlit runs stay open until 21:00, with hot amazake at the base station.", meta: "Blue · 4 runs · until 21:00", photo: "night-skiing", alt: "Floodlit slope at night with one skier and the valley lights below", to: "/trail-map?night=1" },
  { no: "05", title: "Summit ridge", text: "Every run on the Kita face, from the 1,840 m station down. Go early, before the wind wakes up.", meta: "Blue to black · 13 runs", photo: "summit-skier", alt: "Skier with a backpack standing on a snowy summit in pale mist", to: "/trail-map?face=kita" },
  { no: "06", title: "First turns", text: "Gentle slopes near the ryokan. Hina is only 300 m long and starts beside the free carpet.", meta: "Green · 6 runs", photo: "first-turns", alt: "Adult in a green jacket helping a small child on skis", to: "/trail-map?level=green" },
  { no: "07", title: "Natural powder", text: "Runs the groomer never touches, on the Kokusai side and the Kita face. Snow stays as it fell.", meta: "Red and black · 13 runs", photo: "powder-line", alt: "Snowboarder leaving one curved line in untouched snow, seen from above", to: "/trail-map?snow=natural" },
  { no: "08", title: "Long descents", text: "Two kilometres or more without a stop. Raicho is the longest, 2,600 m from the ridge.", meta: "Green to red · 5 runs", photo: "long-run", alt: "Two skiers side by side on a sunny slope below pine trees", to: "/trail-map?long=1" },
];
