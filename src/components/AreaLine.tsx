import { AD_AREAS } from "@/data/ad-areas";

/**
 * Runs while the page is being read, before the heading is painted, so nobody sees the text
 * change. It only ever writes one of the fixed names in AD_AREAS.
 */
const SWAP = `(function(){try{var m=${JSON.stringify(AD_AREAS)},k=new URLSearchParams(location.search).get("area"),e=document.querySelector("[data-area-line]");if(k&&e&&Object.prototype.hasOwnProperty.call(m,k))e.textContent=m[k]}catch(_){}})();`;

/** The place part of a page heading. Put <AreaLineScript /> right after the heading. */
export default function AreaLine({ children, className }: { children: string; className?: string }) {
  return (
    <span data-area-line className={className} suppressHydrationWarning>
      {children}
    </span>
  );
}

export function AreaLineScript() {
  return <script dangerouslySetInnerHTML={{ __html: SWAP }} />;
}
