// The icons of this site. <Icon name="..." /> draws one, and
// src/scripts/components.js registers them all with empty-tortilla.
import logo from "../assets/logo.svg?raw";
import { iconFrom, type Icon } from "./svg";

export const icons: Record<string, Icon> = {
  logo: iconFrom(logo),
  // The way down from the hero.
  down: {
    width: 24,
    height: 24,
    body: '<path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  // Pause and play, on the hero's button.
  pause: { width: 24, height: 24, body: '<path fill="currentColor" d="M6 4.5h4v15H6zM14 4.5h4v15h-4z"/>' },
  play: { width: 24, height: 24, body: '<path fill="currentColor" d="M7 4l13 8-13 8z"/>' },
  // Next to the name of a product that has a website.
  visit: { width: 24, height: 24, body: '<path d="M7.5 16.5l9-9M9 7.5h7.5V15"/>' },
};
