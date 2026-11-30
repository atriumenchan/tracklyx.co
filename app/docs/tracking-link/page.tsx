import type { Metadata } from "next";
import { CodeBlock, DocsFrame } from "@/components/docs";

export const metadata: Metadata = { title: "Tracking link" };

const LINK = "https://tracklyx.co/t/CODE?sub1=campaign&source=newsletter";

export default function Page() {
  return (
    <DocsFrame title="The tracking link is the offer’s address for one publisher.">
      <p>In the desk, open the offer and create a tracking link for an affiliate who is allowed to run it. The code in that link is theirs. A smart link uses /s/CODE and chooses among offers by weight.</p>
      <CodeBlock code={LINK} />
      <h2>What the visitor receives</h2>
      <p>HTTPS and HTTP 302. No Tracklyx page in between, no redirect cookie, Cache-Control: no-store, and HSTS. With no Google parameters, the Location is the landing URL saved on the offer. The tracker appends the click id and the values the offer URL asked for, such as {"{click_id}"}, {"{affiliate_id}"}, and {"{source}"}.</p>
      <h2>What is stored</h2>
      <p>Click id, time, IP, user agent, device, operating system, referrer, offer, affiliate, sub1 to sub10, and source. Country, city, and ISP are filled when the lookup returns them. If source, src, and sub1 are all empty, the stored source is tracklyx.</p>
      <h2>When it does not redirect</h2>
      <ul>
        <li>Unknown code: the visitor is sent to the unavailable page.</li>
        <li>Offer paused, over its daily cap, outside its countries, devices, or hours: the visitor is not sent to the advertiser.</li>
        <li>A private landing address, a bad URL, or an uncertified nested tracker: HTTP 400, and the reason is logged.</li>
      </ul>
    </DocsFrame>
  );
}
