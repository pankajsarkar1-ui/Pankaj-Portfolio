import Image from "next/image";

/**
 * The banner under a case hero, exported from Figma: a wide image for
 * desktop and a tall one for phones, swapped at the sm breakpoint, inside
 * the tile radius with no ring. Without a tall export the wide one shows at
 * every width.
 */
export function CaseBanner({
  desktop,
  mobile,
  alt,
}: {
  desktop: string;
  mobile?: string;
  alt: string;
}) {
  return (
    <div className="px-[16px] pt-[40px] pb-[24px] sm:px-[48px] sm:pt-[72px] sm:pb-[48px]">
      <div className="overflow-hidden rounded-[var(--radius-tile)]">
        <Image
          src={desktop}
          alt={alt}
          width={2000}
          height={990}
          priority
          sizes="(min-width: 1190px) 1094px, 100vw"
          className={`block h-auto w-full ${mobile ? "max-sm:hidden" : ""}`}
        />
        {mobile && (
          <Image
            src={mobile}
            alt={alt}
            width={1218}
            height={2000}
            sizes="100vw"
            className="block h-auto w-full sm:hidden"
          />
        )}
      </div>
    </div>
  );
}
