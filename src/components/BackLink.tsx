"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ComponentProps } from "react";

const CUR = "folio:path";
const PREV = "folio:prev";

/**
 * Mounted once in the root layout: remembers the page before this one in
 * this tab, so Back knows whether there is a page of ours behind it. (The
 * browser's referrer can't tell: it doesn't change on in-app navigation.)
 * Keyed on the path, so React running the effect twice changes nothing.
 */
export function NavMemory() {
  const path = usePathname();
  useEffect(() => {
    try {
      const cur = sessionStorage.getItem(CUR);
      if (cur !== path) {
        if (cur) sessionStorage.setItem(PREV, cur);
        sessionStorage.setItem(CUR, path);
      }
    } catch {}
  }, [path]);
  return null;
}

/**
 * "Back": returns to the page the visitor came from on this site (the
 * homepage, /work, another case study), the way the browser's back button
 * would, scroll position included. Arriving from elsewhere (a shared link, a
 * search result) there is no page of ours to return to, so it falls back to
 * `href`, the work index.
 */
export function BackLink({ href = "/work", onClick, ...rest }: Omit<ComponentProps<typeof Link>, "href"> & { href?: string }) {
  const router = useRouter();
  return (
    <Link
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        let fromHere = false;
        try {
          fromHere =
            !!sessionStorage.getItem(PREV) ||
            (!!document.referrer && new URL(document.referrer).origin === location.origin);
        } catch {}
        if (fromHere && window.history.length > 1) {
          e.preventDefault();
          router.back();
        }
      }}
      {...rest}
    />
  );
}
