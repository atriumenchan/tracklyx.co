import type { Metadata } from "next";
import Link from "next/link";
import { PublicPage } from "@/components/marketing";

export const metadata: Metadata = { title: "Paths" };

export default function PathsPage() {
  return (
    <PublicPage eyebrow="paths" title="/t, /s, and /pb are the only hops that matter." intro={<p>Click domain: tracklyx.co. Anything else is not a click URL.</p>}>
      <h2>/t/CODE</h2>
      <p>One offer. With no Google parameters the 302 Location is the landing page saved on that offer. Caps, country, device, and schedule are decided before the hop. The link may carry sub1 to sub10, source, and p1. Those values are stored.</p>
      <h2>/s/CODE</h2>
      <p>A smart link can rotate more than one offer by weight. With redirection_url present, it does not pick an offer. It redirects to the address Google sent, the same way /t/ does.</p>
      <h2>/pb/TOKEN</h2>
      <p>Not a click. The advertiser’s private postback. GET or POST. Details are on <Link href="/matches">matches</Link>. The parameter contract for clicks is the <Link href="/click-tracker">redirect spec</Link>.</p>
    </PublicPage>
  );
}
