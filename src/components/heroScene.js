// What floats in the opening fly-through, and how far away it is.
import { LOGIN_URL } from "../constants";

export const PHONE_DEPTH = 6000; // distance to the phone at the end of the flight

// Big lines we fly through after the headline
export const LINES = [
  { text: "Follow people you love.", depth: 2000 },
  { text: "Discover shops you trust.", depth: 3900 },
];

const cut = (file, name, ratio, more) => ({ image: `/img/cut/${file}.webp`, name, ratio, ...more });
const person = (file, name, more) => ({ image: `/img/people/${file}.webp`, name, ratio: "4/5", ...more });
const cat = (id, name) => ({ image: `/img/platform/cat-${id}.webp`, name, ratio: "1", action: "Browse" });
const follow = { action: "Join to follow", link: LOGIN_URL };
const orange = cut("man-orange", "Follow creators you like", "4/5", follow);
const yellow = cut("woman-yellow", "Moments from your people", "3/4", follow);
const denim = person("denim", "Short videos on bSparks", follow);
const graffiti = person("graffiti", "Share your day", follow);
const hat = person("hat-lady", "Travel stories in your feed", follow);
const stripes = person("stripes", "Creators worth following", follow);
const saree = person("saree", "Style from your community", follow);
const traveller = cut("traveller", "Adventures from your feed", "3/4", follow);
const handbag = cut("handbag", "Leather Handbag", "4/5", { price: "₹2,699" });
const heels = cut("heels", "High Heels", "1", { price: "₹1,799" });
const perfume = cut("perfume", "Eau de Parfum", "3/4", { price: "₹1,299" });
const redHeels = cut("red-heels", "Fashion", "1", { action: "Browse" });
const photographer = cut("photographer", "Book a photographer", "4/5", { action: "See services" });
const rail = cut("rail", "Independent fashion shops", "4/5", { action: "Browse" });

// at / phone: position from the middle, as a share of the screen width and height.
// opening: visible on the first screen, so "at" is where it appears there.
export const TILES = [
  { ...yellow, at: [0.395, -0.17], phone: [0.35, -0.335], depth: 60, width: 0.15, tilt: 5, opening: true },
  { ...orange, at: [-0.405, 0.22], phone: [-0.33, 0.37], depth: 0, width: 0.17, tilt: -6, opening: true },
  { ...heels, at: [-0.375, -0.25], phone: [-0.31, -0.345], depth: 260, width: 0.15, tilt: 7, opening: true },
  { ...handbag, at: [0.375, 0.29], phone: [0.33, 0.37], depth: 320, width: 0.14, tilt: -5, opening: true },
  { ...perfume, at: [-0.272, -0.33], phone: [0.02, -0.36], depth: 900, width: 0.07, tilt: -8, opening: true },
  { ...denim, at: [0.262, -0.33], phone: [0.02, 0.41], depth: 1000, width: 0.075, tilt: 9, opening: true },
  { ...photographer, at: [0.22, 0.38], phone: [0.14, 0.34], depth: 1000, width: 0.075, tilt: 8, opening: true },
  { ...traveller, at: [-0.23, 0.38], phone: [-0.12, 0.35], depth: 1200, width: 0.075, tilt: -10, opening: true },

  { ...hat, at: [-0.44, -0.1], depth: 1650, width: 0.2, tilt: 4 },
  { ...rail, at: [0.46, 0.18], depth: 1900, width: 0.22, tilt: -5 },
  { ...cat("home-essentials", "Home Essentials"), at: [0.3, -0.52], depth: 2200, width: 0.2, tilt: 10 },
  { ...redHeels, at: [-0.36, 0.48], depth: 2500, width: 0.2, tilt: -8 },
  { ...graffiti, at: [-0.48, -0.04], depth: 2850, width: 0.2, tilt: -4 },
  { ...handbag, at: [0.48, -0.1], depth: 3050, width: 0.2, tilt: 6 },
  { ...cat("health", "Health & Wellness"), at: [-0.24, -0.54], depth: 3300, width: 0.2, tilt: 7 },
  { ...cat("home-services", "Home Services"), at: [0.3, 0.54], depth: 3500, width: 0.2, tilt: -7 },
  { ...stripes, at: [-0.48, 0.18], depth: 3800, width: 0.2, tilt: 5 },
  { ...perfume, at: [0.48, 0.14], depth: 4050, width: 0.18, tilt: -6 },
  { ...cat("delivery", "Delivery"), at: [0.26, -0.55], depth: 4350, width: 0.2, tilt: 8 },
  { ...saree, at: [-0.46, -0.2], depth: 4600, width: 0.19, tilt: -5 },
  { ...heels, at: [0.46, 0.2], depth: 4950, width: 0.2, tilt: -8 },
];
