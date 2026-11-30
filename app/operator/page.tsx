import type { Metadata } from "next";
import { PublicPage } from "@/components/marketing";

export const metadata: Metadata = { title: "Operator" };

export default function OperatorPage() {
  return (
    <PublicPage eyebrow="operator" title="Three roles. The same records. Different visibility." intro={<p>There is no public registration.</p>}>
      <h2>Operator</h2>
      <p>The status board, hops, events, objects, output, and guards. Offers, rules, and payouts are created here.</p>
      <h2>Publisher</h2>
      <p>Offers opened to them, their conversions, flagged traffic, balance, statements, and their own postback URL.</p>
      <h2>Advertiser</h2>
      <p>Their offers, pending conversions, flagged traffic, and the private postback URL.</p>
      <h2>Contact</h2>
      <p><a href="mailto:marketing@tracklyx.co">marketing@tracklyx.co</a>. The legal entity name is not confirmed yet. Rotate the development password before any public launch.</p>
    </PublicPage>
  );
}
