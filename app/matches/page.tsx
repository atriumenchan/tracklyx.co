import type { Metadata } from "next";
import { PublicPage } from "@/components/marketing";

export const metadata: Metadata = { title: "Matches" };

export default function MatchesPage() {
  return (
    <PublicPage eyebrow="matches" title="A postback counts only if the click id is already a record." intro={<p>click_id, txid, goal, payout, revenue, status. Aliases clickid, cid, transaction_id, and trans_id are accepted.</p>}>
      <h2>Join</h2>
      <p>Tracklyx finds the click, attaches the conversion to that offer and affiliate, and applies the goal payout. The call is logged. A publisher postback, if one is set, fires after a counted conversion.</p>
      <h2>Once</h2>
      <p>A transaction id is stored once per offer. The same txid again is logged and is not a second conversion. An unknown click id is not paid. Profit on a report is revenue minus payout for approved rows only.</p>
    </PublicPage>
  );
}
