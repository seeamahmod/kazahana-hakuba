import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { legalPages } from "./data/legal";
import { ArticlePage } from "./pages/ArticlePage";
import { Book } from "./pages/Book";
import { Contact } from "./pages/Contact";
import { Dining } from "./pages/Dining";
import { FaqPage } from "./pages/FaqPage";
import { Getting } from "./pages/Getting";
import { Home } from "./pages/Home";
import { Japanese } from "./pages/Japanese";
import { Journal } from "./pages/Journal";
import { Legal } from "./pages/Legal";
import { LiftPasses } from "./pages/LiftPasses";
import { Mountain } from "./pages/Mountain";
import { NotFound } from "./pages/NotFound";
import { Onsen } from "./pages/Onsen";
import { OurStory } from "./pages/OurStory";
import { Packages } from "./pages/Packages";
import { RoomPage } from "./pages/RoomPage";
import { Ryokan } from "./pages/Ryokan";
import { SkiSchool } from "./pages/SkiSchool";
import { SnowReport } from "./pages/SnowReport";
import { Summer } from "./pages/Summer";
import { TrailMapPage } from "./pages/TrailMapPage";

export const App = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="mountain" element={<Mountain />} />
      <Route path="snow-report" element={<SnowReport />} />
      <Route path="trail-map" element={<TrailMapPage />} />
      <Route path="ski-school" element={<SkiSchool />} />
      <Route path="ryokan" element={<Ryokan />} />
      <Route path="ryokan/:slug" element={<RoomPage />} />
      <Route path="onsen" element={<Onsen />} />
      <Route path="dining" element={<Dining />} />
      <Route path="lift-passes" element={<LiftPasses />} />
      <Route path="packages" element={<Packages />} />
      <Route path="book" element={<Book />} />
      <Route path="our-story" element={<OurStory />} />
      <Route path="journal" element={<Journal />} />
      <Route path="journal/:slug" element={<ArticlePage />} />
      <Route path="getting-to-hakuba" element={<Getting />} />
      <Route path="summer" element={<Summer />} />
      <Route path="faq" element={<FaqPage />} />
      <Route path="contact" element={<Contact />} />
      <Route path="ja" element={<Japanese />} />
      {legalPages.map((p) => (
        <Route key={p.path} path={p.path} element={<Legal page={p} />} />
      ))}
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
);
