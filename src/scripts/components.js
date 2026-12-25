// The empty-tortilla components of the site (https://empty-tortilla.com/).
// One import for each tag that src/components/ writes, and that ships
// nothing else of the library. The order matters: first the ones that go
// inside others, so that they are all drawn in the same frame.
import { restore } from "./before-components.js";
import { registerIcons } from "@empty-tortilla/core/icons";
import "@empty-tortilla/core/components/empty-tortilla-icon.js";
import "@empty-tortilla/core/components/empty-tortilla-link.js";
import "@empty-tortilla/core/components/empty-tortilla-toggle.js";
import "@empty-tortilla/core/components/empty-tortilla-text.js";
import "@empty-tortilla/core/components/empty-tortilla-image.js";
import "@empty-tortilla/core/components/empty-tortilla-separator.js";
import "@empty-tortilla/core/components/empty-tortilla-empty-state.js";
import "@empty-tortilla/core/components/empty-tortilla-skip-nav.js";
import "@empty-tortilla/core/components/empty-tortilla-card.js";
import "@empty-tortilla/core/components/empty-tortilla-navigation-menu-item.js";
import "@empty-tortilla/core/components/empty-tortilla-navigation-menu.js";
import { icons } from "../data/icons";

registerIcons({ prefix: "eiilo", icons });
restore();
