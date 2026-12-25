import type { PhotoName } from "./photos";

export type Guest = { name: string; from: string; photo: PhotoName; alt: string; quote: string };

/** Invented guests. The first story comes from the design and is the longest, so it sets the height of the slider. */
export const guests: Guest[] = [
  { name: "Elena Marsh", from: "Melbourne, Australia · third winter at Kazahana", photo: "elena", alt: "Elena Marsh smiling in a cream hat and jacket in front of snowy peaks", quote: "We came for one week of powder and stayed for three. Fresh snow every morning, the guides knew every birch line, and my kids still talk about the outdoor onsen in the snow." },
  { name: "Kenta Morioka", from: "Tokyo, Japan · comes in October", photo: "guest-kenta", alt: "Kenta Morioka in a black hat and jacket below a snowy peak in autumn", quote: "I do not ski. I come in October, when the valley is orange and the peaks are already white. I walk all day, and by six I am in the bath." },
  { name: "Daniel Okafor-Reid", from: "Vancouver, Canada · second winter at Kazahana", photo: "guest-daniel", alt: "Daniel laughing on a chairlift in blue goggles and a white knitted hat", quote: "The Kita face was on wind hold for two days, and I did not mind. We rode the trees on the Kokusai side and were home for soba by one." },
  { name: "The Bennett family", from: "Atlanta, USA · first time on snow", photo: "guest-family", alt: "Two fathers and two small daughters in winter clothes, sitting in the snow", quote: "Nobody in our family had ever seen a ski. On day three the girls went down Hina by themselves, and we stood at the bottom and cried a little." },
  { name: "Camila Duarte", from: "Porto, Portugal · stayed in a fir tree double", photo: "guest-camila", alt: "Camila Duarte laughing in round sunglasses and a grey hat below snowy peaks", quote: "One morning it snowed out of a completely blue sky. The lady at the front desk came outside with us, just to look at it." },
  { name: "Lukas Brandt", from: "Innsbruck, Austria · works as a ski teacher", photo: "guest-lukas", alt: "Lukas Brandt smiling in an orange hat with goggles, skis on his back", quote: "I grew up with big mountains, and I thought I knew powder. Then I skied Fukuro at half past eight, after a night of snow. I have booked again." },
  { name: "Maya Lindqvist", from: "Gothenburg, Sweden · travelled alone", photo: "guest-maya", alt: "Maya Lindqvist smiling in an orange jacket, holding a snowboard", quote: "I booked the tea room for one and was never lonely. My group lesson turned into dinner for five, and we still write to each other." },
  { name: "Etienne Moreau", from: "Lyon, France · four nights in the storehouse", photo: "guest-etienne", alt: "Etienne Moreau in a fur lined hat and green jacket in a snowy forest", quote: "Seven courses, and I remember every one of them. The apple at the end was the best thing I ate in Japan. I asked twice what they had done to it. Nothing, they said." },
];
