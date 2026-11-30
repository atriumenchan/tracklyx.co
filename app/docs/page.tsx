import type { Metadata } from "next";
import Link from "next/link";
import { DocsFrame } from "@/components/docs";

export const metadata: Metadata = { title: "Documentation" };

export default function DocsHome() {
  return (
    <DocsFrame title="How a hop is stored, sent, or refused.">
      <p>Tracklyx stores a click, answers with HTTP 302, and counts a conversion only when a postback names that click. These pages describe the routes that exist. They do not describe a certification, and they do not invent endpoints.</p>
      <ul>
        <li><Link href="/docs/tracking-link">Create and call a tracking link</Link></li>
        <li><Link href="/docs/redirect">Google Ads transparent redirect</Link></li>
        <li><Link href="/docs/postback">Advertiser postback and duplicate orders</Link></li>
        <li><Link href="/docs/api">Bearer API: offers, clicks, postbacks</Link></li>
        <li><Link href="/click-tracker">Parameter table for the click URL</Link></li>
      </ul>
      <h2>What you need first</h2>
      <p>An offer with a landing URL, an affiliate who is allowed to run it, and the tracking code the desk prints for that pair. There is no public sign-up. Write to marketing@tracklyx.co. The legal entity name for tracklyx.co is not confirmed yet.</p>
    </DocsFrame>
  );
}
