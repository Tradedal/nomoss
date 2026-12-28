import type { Html } from "effect/ui/html";
import { logo } from "../media.js";
import { routes } from "../routes.js";
import * as nav from "../styles/navigation.css";
import { icon } from "./icon.js";

/**
 * The header view gives every static page a link back to the directory.
 */
export const header = (h: Html.H<typeof routes.Type>) =>
  h.header.class(nav.header).children(
    h.nav.class(nav.navigation).children(
      h.a
        .class(nav.brand)
        .attr("href", routes.Home.href())
        .children(
          h.img.class(nav.logo).attrs({
            src: logo,
            width: "796",
            height: "216",
            alt: "Nomoss",
          }),
        ),
      h.a.attr("href", routes.Docs.href()).children("Docs"),
      h.a
        .class(nav.git)
        .attr("href", "https://github.com/Tradedal/nomoss")
        .children("GitHub", icon(h, "external")),
    ),
  );
