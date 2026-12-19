import type { ImageMetadata } from "astro";
import yabber from "../assets/products/yabber.png";
import mvpplease from "../assets/products/mvpplease.png";
import moodDude from "../assets/products/mood-dude.png";
import emptyTortilla from "../assets/products/empty-tortilla.png";
import tinyLandlord from "../assets/products/tiny-landlord.png";
import tinyLandlordTycoon from "../assets/products/tiny-landlord-tycoon.png";
import bounceCourt from "../assets/products/bounce-court.png";
import cuteShooter from "../assets/products/cute-shooter.png";
import dancyFingers from "../assets/products/dancy-fingers.png";
import trappyFlump from "../assets/products/trappy-flump.png";

type Product = {
  name: string;
  icon: ImageMetadata;
  /**
   * A main project: large and sharp, in one of the places around the logo.
   * Every other product is small and blurred, further back.
   * Up to five can be main; they take the places in the order listed here:
   * top left, top right, bottom left, right, bottom.
   */
  main?: boolean;
  /**
   * Its own website. With one, the product is a link to it, and its name
   * appears under it when the pointer is over it. Leave it out for a
   * product that is not out yet.
   */
  url?: string;
  /**
   * The icon already shows the product's name (a logo with the name written
   * in it). Under the pointer it then says "Visit website" instead of
   * repeating the name.
   */
  iconHasName?: boolean;
  /** The shape it drifts as; see src/components/Cubes.astro. A cube if left out. */
  kind?: "cube" | "slab" | "logo" | "chat" | "devices" | "dude";
  /** The colour behind an icon that has transparent parts (cubes only). */
  bg?: string;
};

// What drifts behind the logo. To make a project main, add `main: true`;
// to stop, remove it. To make it a link, add `url`. Nothing else needs to
// change.
export const products: Product[] = [
  { name: "Yabber", icon: yabber, main: true, kind: "chat" },
  { name: "mvpplease", icon: mvpplease, main: true, kind: "devices" },
  { name: "Mood Dude", icon: moodDude, main: true, kind: "dude", url: "https://mooddude.app/" },
  // Its icon is the square logo for a dark page from the empty-tortilla
  // repository (logos/png/logo-square-on-dark-1024.png), margins trimmed.
  {
    name: "empty-tortilla",
    icon: emptyTortilla,
    main: true,
    kind: "logo",
    url: "https://empty-tortilla.com/",
    iconHasName: true,
  },
  {
    name: "Tiny Landlord: Tycoon",
    icon: tinyLandlordTycoon,
    main: true,
    url: "https://tiny-landlord.com/tycoon/",
  },
  { name: "Tiny Landlord", icon: tinyLandlord },
  { name: "Bounce Court", icon: bounceCourt },
  { name: "Cute Shooter", icon: cuteShooter, bg: "#74b9f5" },
  { name: "Dancy Fingers", icon: dancyFingers },
  { name: "Trappy Flump", icon: trappyFlump, bg: "#4aa3f0" },
];
