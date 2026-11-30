import type { Metadata } from "next";
import { CodeBlock, DocsFrame } from "@/components/docs";

export const metadata: Metadata = { title: "Postback" };

const URL = "https://tracklyx.co/pb/TOKEN?click_id={click_id}&txid={txid}&goal={goal}&payout={payout}&revenue={revenue}&status={status}";

export default function Page() {
  return (
    <DocsFrame title="A conversion exists only if the postback names a click Tracklyx already stored.">
      <p>Each advertiser has a private token. GET or POST. JSON and form posts accept the same names. Aliases for the click are clickid and cid. Aliases for the order are transaction_id and trans_id.</p>
      <CodeBlock code={URL} />
      <h2>What happens</h2>
      <ul>
        <li>A known click id and a new transaction id become a conversion on that offer and affiliate. A named goal uses that goal’s payout and revenue.</li>
        <li>The same transaction id on the same offer is logged and does not pay a second time.</li>
        <li>An unknown click id is logged and is not paid.</li>
        <li>A postback outside the click’s attribution window does not match.</li>
        <li>A rejected status stays on the record at zero. It does not enter revenue or a statement.</li>
        <li>If the affiliate set a postback, it fires after a counted conversion.</li>
      </ul>
      <p>Approved conversions that are not already on a paid statement can be batched into a payout. A reversal is refused once that statement is paid. Profit is revenue minus payout.</p>
    </DocsFrame>
  );
}
