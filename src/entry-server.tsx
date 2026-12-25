import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { App } from "./App";
import { SmoothScroll } from "./lib/motion";

export { notFound, pages, site } from "./data/seo";

export const render = (url: string) =>
  renderToString(
    <StrictMode>
      <SmoothScroll>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </SmoothScroll>
    </StrictMode>,
  );
