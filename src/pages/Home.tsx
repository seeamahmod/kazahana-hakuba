import { About } from "../sections/About";
import { FaqBand } from "../sections/FaqBand";
import { GuestStory } from "../sections/GuestStory";
import { Hero } from "../sections/Hero";
import { Marquee } from "../sections/Marquee";
import { OnsenBand } from "../sections/OnsenBand";
import { Passes } from "../sections/Passes";
import { Stay } from "../sections/Stay";
import { Terrain } from "../sections/Terrain";

export const Home = () => (
  <>
    <Hero />
    <Marquee />
    <About />
    <Terrain />
    <Stay />
    <OnsenBand />
    <Passes />
    <GuestStory />
    <FaqBand />
  </>
);
