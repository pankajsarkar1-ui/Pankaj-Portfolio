import Image from "next/image";

/**
 * Under the Order Tracking hero: the project's banner, exported from Figma.
 * Picking up and a rain-delayed "on the way" screen on a pale sky, with the
 * delivery truck riding its route on the right. Phones get the user's own
 * tall export: the two screens on top, the truck under them.
 */

const SRC = "/assets/work/tracking/banner-desktop.webp";
const SRC_MOBILE = "/assets/work/tracking/banner-mobile.webp";
const ALT =
  "Two tracking screens: picking up today, and on the way with a heavy-rain delay alert on the map, beside a delivery truck on its route";

export function TrackingStates() {
  return (
    <div className="px-[16px] pt-[40px] pb-[24px] sm:px-[48px] sm:pt-[72px] sm:pb-[48px]">
      <div className="overflow-hidden rounded-[var(--radius-tile)]">
        <Image
          src={SRC}
          alt={ALT}
          width={2000}
          height={990}
          priority
          sizes="(min-width: 1190px) 1094px, 100vw"
          className="block h-auto w-full max-sm:hidden"
        />
        <Image
          src={SRC_MOBILE}
          alt={ALT}
          width={1218}
          height={2000}
          sizes="100vw"
          className="block h-auto w-full sm:hidden"
        />
      </div>
    </div>
  );
}
