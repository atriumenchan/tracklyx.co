import type { Metadata } from "next";
import { PublicPage } from "@/components/marketing";

export const metadata: Metadata = { title: "Rejections" };

export default function RejectionsPage() {
  return (
    <PublicPage eyebrow="rejections" title="HTTP 400 is a decision, not a broken link." intro={<p>The visitor is not sent on. The attempt can be inspected.</p>}>
      <h2>Redirect refusals</h2>
      <p>An invalid target, a private network address, or a nested tracker that is not on the certification list returns HTTP 400. If strict matching is on, the Google landing host must match the offer’s final URL.</p>
      <h2>Click rules</h2>
      <p>Bot and crawler user agents, a burst from one IP, a blocked IP, and a datacenter address from the network lookup can be flagged or rejected. A rejected click does not reach the advertiser. The row remains visible to the operator, the publisher, and the advertiser who may see it.</p>
      <h2>Conversion rules</h2>
      <p>A repeated transaction id is not paid twice. An optional rule can flag or reject when a publisher’s conversion rate on an offer runs past a threshold. A postback outside the click’s attribution window does not match.</p>
    </PublicPage>
  );
}
