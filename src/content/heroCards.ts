import { site } from "./site";

/**
 * The hero deck. Each card carries its own headline and the line under it, so
 * shuffling the stack swaps both - the first is the day job, the rest are not.
 * Keep each `sub` to two lines at 440px: the hero reserves room for two.
 */
export const heroCards = [
  {
    id: "work",
    image: "/assets/hero/portrait-card.png",
    alt: site.name,
    title: site.role,
    sub: site.proof,
  },
  {
    id: "comics",
    image: "/assets/hero/card-comics.png",
    alt: "Thought Circuit, a graphic anthology I made, with its printed poster",
    title: "I make graphic narratives",
    sub: "Thought Circuit and Short Circuit, two anthologies with our collective, Brown Pencils.",
  },
  {
    id: "cat",
    image: "/assets/hero/card-cat.png",
    alt: "My cat sitting beside a laptop with a Figma file open",
    title: "I get judged daily by my cat",
    sub: "My little companion, by my side through thick and thin, and every Figma file in between.",
  },
] as const;

export type HeroCard = (typeof heroCards)[number];
