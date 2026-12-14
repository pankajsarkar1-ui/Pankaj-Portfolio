import { CaseBanner } from "@/components/case/CaseBanner";

/**
 * Under the Order Tracking hero: the project's banner, exported from Figma.
 * Picking up and a rain-delayed "on the way" screen on a pale sky, with the
 * delivery truck riding its route. Phones get the tall export: the two
 * screens on top, the truck under them.
 */
export function TrackingStates() {
  return (
    <CaseBanner
      desktop="/assets/work/tracking/banner-desktop.webp"
      mobile="/assets/work/tracking/banner-mobile-v2.webp"
      alt="Two tracking screens: picking up today, and on the way with a heavy-rain delay alert on the map, beside a delivery truck on its route"
    />
  );
}
