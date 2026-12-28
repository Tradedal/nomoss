// Only Vite's client build writes assets to the static site. Importing
// the same media here lets the server render their final URLs.
// See node_modules/effect/src/ui/html/HtmlServerVite.ts (client build)
// and node_modules/vite/client.d.ts (?no-inline).
import "./media.js";
import "./styles/docs.css";
import "./styles/navigation.css";
