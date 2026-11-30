import type { Metadata } from "next";
import { PublicPage } from "@/components/marketing";

export const metadata: Metadata = { title: "Records" };

export default function RecordsPage() {
  return (
    <PublicPage eyebrow="records" title="A click row is written before the visitor leaves." intro={<p>The redirect does not wait on a page of ours. The row is what later reports and postbacks join to.</p>}>
      <h2>Fields</h2>
      <p>Click id, time, IP, user agent, device, operating system, referrer, country, city and ISP when a lookup returns them, the offer, the affiliate, the landing URL, and the parameters on the link, including gclid, creative, device, and the Google campaign id when they are present.</p>
      <h2>What is counted</h2>
      <p>A flagged or blocked click stays in the log and stays out of report totals. Google’s own ad checkers are flagged, not rejected, so a review does not get a different destination from a visitor.</p>
    </PublicPage>
  );
}
