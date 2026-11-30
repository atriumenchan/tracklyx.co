import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock, DocsFrame } from "@/components/docs";

export const metadata: Metadata = { title: "Transparent redirect" };

const TEMPLATE = "https://tracklyx.co/t/CODE?force_transparent=true&campaign_id=OFFER&gclid={gclid}&creative={creative}&device={device}&redirection_url={lpurl}";

export default function Page() {
  return (
    <DocsFrame title="When Google sends the landing address, that address is the redirect.">
      <p>force_transparent=true must appear before redirection_url. The value of redirection_url is {"{lpurl}"}. /t/ and /s/ follow the same rule. Tracklyx is not a certified tracker until Google says so.</p>
      <CodeBlock code={TEMPLATE} />
      <h2>The response</h2>
      <CodeBlock code={"HTTP/1.1 302\nCache-Control: no-store\nLocation: {lpurl}&click_id=…&campaign_id=…"} />
      <p>Only click_id and campaign_id are added. campaign_id here is the offer id, not Google’s campaignid. There is no HTML page, no script redirect, and no cookie. Reviewers and visitors take the same hop.</p>
      <h2>What is refused</h2>
      <p>A landing address that is not a usable URL, a private or local address, or an uncertified nested tracker past the allowed depth returns HTTP 400. The visitor is not sent on. The full parameter list is on the <Link href="/click-tracker">redirect specification</Link>.</p>
    </DocsFrame>
  );
}
