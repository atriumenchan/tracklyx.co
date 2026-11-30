import type { Metadata } from "next";
import { CodeBlock, DocsFrame } from "@/components/docs";

export const metadata: Metadata = { title: "API" };

const POST = `curl -X POST https://tracklyx.co/api/v1/postbacks \\
  -H "Authorization: Bearer ADVERTISER_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{"click_id":"CLICK","txid":"ORD-104","status":"approved","payout":12,"revenue":20}'`;

export default function Page() {
  return (
    <DocsFrame title="Three routes. A bearer token from Settings.">
      <p>The token is created in the signed-in desk under Settings. Send it as Authorization: Bearer. The machine-readable description is <a href="/api/openapi">/api/openapi</a>. There are no other public write routes.</p>
      <h2>GET /api/v1/offers</h2>
      <p>Returns the offers this token can see. An admin token sees the desk’s offers. An affiliate token sees offers opened to that affiliate. An advertiser token sees that advertiser’s offers. Missing or unknown token: 401.</p>
      <h2>GET /api/v1/clicks?page=1</h2>
      <p>Fifty clicks per page. An affiliate token is limited to that affiliate. An advertiser token is limited to that advertiser’s offers. Page numbers start at 1.</p>
      <h2>POST /api/v1/postbacks</h2>
      <p>Only an advertiser token can record a conversion, and only for that advertiser. click_id is required. txid, goal, status, payout, revenue, and amount are optional. status defaults to approved. A missing click_id is 400 with {`{"error":"click_id is required."}`}. A token that is not an advertiser is 401.</p>
      <CodeBlock code={POST} />
      <p>The JSON body is {`{"ok":true,"message":"…"}`} or {`{"ok":false,"message":"…"}`}. The HTTP status is the one the matcher returns. Sending the same txid again does not create a second conversion.</p>
    </DocsFrame>
  );
}
