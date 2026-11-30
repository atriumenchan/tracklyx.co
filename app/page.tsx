import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser, homeFor } from "@/lib/auth";
import { MarketingFooter, MarketingNav } from "@/components/marketing";

export const metadata: Metadata = {
  title: "Tracklyx · Tracking infrastructure",
  description: "Tracklyx records each hop on /t/, /s/, and /pb/. A rejected hop returns HTTP 400 and a reason.",
};
export const dynamic = "force-dynamic";

const HOPS = [
  ["IN", "/t/CODE", "one offer", "302 to the saved landing URL, unless Google sent redirection_url"],
  ["IN", "/s/CODE", "weighted offers", "302 to the chosen offer, unless Google sent redirection_url"],
  ["IN", "/pb/TOKEN", "advertiser wire", "match click_id, store txid once, or log and drop the duplicate"],
  ["OUT", "affiliate postback", "after a counted conversion", "fires only when the conversion is stored"],
];

export default async function Home() {
  const user = await currentUser();
  if (user) redirect(homeFor(user.role));
  return (
    <div className="bg-canvas text-ink">
      <MarketingNav />
      <main>
        <section className="border-b border-border">
          <div className="mx-auto grid max-w-[1180px] items-end gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
            <p className="font-mono text-[12px] text-brand">system · tracklyx.co</p>
            <h1 className="mt-3 max-w-3xl font-mono text-[2rem] leading-tight sm:text-[2.7rem]">Every hop is a record. A bad hop says why.</h1>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-muted">Tracklyx is the path a click takes: accepted, stored, redirected, or refused. Conversions are a second hop, matched back to that record. Nothing on this page is a count of live traffic.</p>
            <div className="mt-6 flex flex-wrap gap-4 font-mono text-[13px]">
              <Link href="/login" className="bg-brand px-3 py-2 text-white">open status</Link>
              <a href="#paths" className="border border-ink px-3 py-2">read the paths</a>
            </div>
            </div>
            <figure>
              <img src="/photos/racks.jpg" alt="Server cabinets seen through mesh doors, with cable looms and status lights." className="aspect-[4/3] w-full object-cover" />
              <figcaption className="mt-2 font-mono text-[11px] text-faint">Photograph, Unsplash License. A hop is only a record if you can name the port it landed on.</figcaption>
            </figure>
          </div>
        </section>

        <section id="paths" className="mx-auto max-w-[1180px] px-5 py-10 sm:px-8">
          <h2 className="font-mono text-[13px] text-brand">paths</h2>
          <div className="mt-3 overflow-x-auto border border-ink">
            <table className="w-full min-w-[720px] font-mono text-[12.5px]">
              <thead className="bg-night text-left text-night-muted">
                <tr>{["dir", "path", "object", "result"].map((h) => <th key={h} className="px-3 py-2 font-medium">{h}</th>)}</tr>
              </thead>
              <tbody>
                {HOPS.map((row) => (
                  <tr key={row[1]} className="border-t border-border">
                    {row.map((cell) => <td key={cell} className="px-3 py-3 align-top">{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 font-mono text-[11px] text-faint">Schematic of the live routes. Not a log.</p>
          <div className="mt-8 border border-ink" aria-label="Illustrative status">
            <p className="border-b border-ink px-3 py-2 font-mono text-[11px] text-brand">status · illustrative · not live</p>
            <dl className="grid font-mono text-[13px] sm:grid-cols-3">
              {[
                ["clicks", "1"],
                ["approved", "1"],
                ["profit", "revenue - payout"],
              ].map(([k, v]) => (
                <div key={k} className="border-b border-border px-3 py-3 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0">
                  <dt className="text-faint">{k}</dt>
                  <dd className="mt-1 text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="mt-2 font-mono text-[11px] text-faint">The signed-in status board uses these three fields from the database.</p>
        </section>

        <section className="border-y border-border bg-surface">
          <div className="mx-auto grid max-w-[1180px] gap-10 px-5 py-14 sm:px-8 lg:grid-cols-2">
            <div>
              <h2 className="font-mono text-[1.35rem]">what a click stores</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">Before the 302, Tracklyx checks offer status, daily cap, country, device, and schedule. Then it writes the hop. sub1 to sub10, source, and whatever the ad network appended stay on the row. City and ISP are filled when the lookup returns them.</p>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 font-mono text-[12.5px]">
                {["click id", "time", "ip", "user agent", "device", "os", "country", "referrer", "offer", "affiliate"].map((item) => (
                  <li key={item} className="border-t border-border py-2">{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-mono text-[1.35rem]">what the response is</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">HTTPS. HTTP 302. No HTML page. No script redirect. No redirect cookie. Cache-Control: no-store. HSTS on the response. A link that does not carry Google’s parameters still goes to the landing URL saved on the offer.</p>
              <pre className="mt-4 overflow-x-auto bg-night p-4 font-mono text-[12px] leading-relaxed text-night-text">{`HTTP/1.1 302 Found
cache-control: no-store
strict-transport-security: max-age=63072000
location: https://advertiser.example/lp?click_id=…`}</pre>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1180px] px-5 py-14 sm:px-8">
          <h2 className="font-mono text-[1.35rem]">postback hop</h2>
          <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted">The advertiser calls /pb/TOKEN by GET or POST. Required to count: a click_id Tracklyx already stored. Optional: txid, goal, payout, revenue, status. The hop joins the conversion to that click’s offer and affiliate and applies the goal amounts when a goal is named. The call is logged with its result. An unknown click id does not pay. A postback outside the attribution window does not match.</p>
          <div className="mt-6 overflow-x-auto border border-ink">
            <table className="w-full min-w-[640px] font-mono text-[12.5px]">
              <thead className="bg-night text-left text-night-muted">
                <tr>{["input", "result"].map((h) => <th key={h} className="px-3 py-2 font-medium">{h}</th>)}</tr>
              </thead>
              <tbody>
                {[
                  ["click_id known, txid new", "conversion stored, affiliate postback may fire"],
                  ["same txid, same offer, again", "logged, no second conversion, no second payout"],
                  ["click_id unknown", "logged, not paid"],
                  ["status rejected", "row kept, revenue and payout stay at zero"],
                ].map((row) => (
                  <tr key={row[0]} className="border-t border-border">
                    {row.map((cell) => <td key={cell} className="px-3 py-3 align-top">{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <figure className="mx-auto grid max-w-[1180px] items-center gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
          <img src="/photos/cables.jpg" alt="Numbered ethernet ports on a patch panel, some connected and some empty." className="aspect-[16/10] w-full object-cover" />
          <figcaption className="font-mono text-[13px] leading-relaxed text-muted">
            <span className="block text-[11px] text-faint">Photograph, Unsplash License</span>
            <span className="mt-2 block text-ink">/t/ is one port. /s/ is a weighted choice of ports. /pb/ is the return path. An empty port is not a click.</span>
          </figcaption>
          <svg viewBox="0 0 360 80" className="col-span-full h-16 w-full" role="img" aria-label="Four nodes. A click enters, a redirect leaves, a postback returns, a duplicate stops.">
            <line x1="30" y1="40" x2="330" y2="40" stroke="#0e7c66" strokeWidth="2" />
            {["in", "302", "pb", "once"].map((label, index) => (
              <g key={label}>
                <circle cx={30 + index * 100} cy="40" r="8" fill={index === 3 ? "#101412" : "#0e7c66"} stroke="#0e7c66" strokeWidth="2" />
                <text x={30 + index * 100} y="68" textAnchor="middle" fill="#3e4c45" fontFamily="IBM Plex Mono, ui-monospace, monospace" fontSize="11">{label}</text>
              </g>
            ))}
          </svg>
        </figure>
        <section className="border-y border-border bg-night text-night-text">
          <div className="mx-auto max-w-[1180px] px-5 py-14 sm:px-8">
            <h2 className="font-mono text-[1.35rem] text-brand-soft">refused hops</h2>
            <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-night-muted">HTTP 400 means the visitor was not sent on. The reason is logged. Flagged hops are different: they still redirect, they stay visible, and they are left out of report totals.</p>
            <div className="mt-6 grid gap-px bg-night-border sm:grid-cols-2">
              {[
                ["400 private target", "A redirection_url that points at a private or local address is refused."],
                ["400 nested tracker", "An uncertified nested tracker past the allowed depth is refused."],
                ["400 bad target", "A landing address that is not a usable URL is refused."],
                ["flag bot agent", "Known bot, spider, crawler, and headless agents are marked on the click."],
                ["flag burst", "Too many clicks from one IP on one offer inside the window."],
                ["block list", "An IP on the block list does not reach the advertiser."],
                ["datacenter", "Addresses in the datacenter list can be flagged and kept out of totals."],
                ["google review", "Google’s own ad checkers are flagged, not rejected, so the review takes the same hop."],
              ].map(([title, body]) => (
                <div key={title} className="bg-night p-4">
                  <p className="font-mono text-[13px] text-white">{title}</p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-night-muted">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1180px] gap-10 px-5 py-14 sm:px-8 lg:grid-cols-2">
          <div>
            <h2 className="font-mono text-[1.35rem]">output</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">Reports are in IST. Group by hour, day, month, offer, affiliate, advertiser, goal, country, device, operating system, or source. A row opens to the clicks and conversions under it. CSV follows the filters. Totals use clicks that were not flagged or blocked, and conversions that were approved. Profit is revenue minus payout. A payout batch takes approved conversions that are not already on a paid statement. A reversal is refused once that statement is paid.</p>
          </div>
          <div>
            <h2 className="font-mono text-[1.35rem]">google ads</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">force_transparent=true before redirection_url means the 302 Location is that landing address plus only click_id and campaign_id. /t/ and /s/ follow the same rule. Reviewers and visitors take the same hop. Tracklyx is not certified until Google says so.</p>
            <pre className="mt-4 overflow-x-auto bg-night p-4 font-mono text-[12px] leading-relaxed text-night-text">{`GET /t/CODE?force_transparent=true&redirection_url={lpurl}
HTTP/1.1 302
Cache-Control: no-store
Location: {lpurl}&click_id=…&campaign_id=…`}</pre>
            <p className="mt-3 font-mono text-[13px]"><Link href="/click-tracker" className="text-brand">redirect spec</Link></p>
          </div>
        </section>

        <section className="border-y border-border">
          <div className="mx-auto max-w-[1180px] px-5 py-14 sm:px-8">
            <h2 className="font-mono text-[1.35rem]">who can read which object</h2>
            <div className="mt-4 overflow-x-auto border border-ink">
              <table className="w-full min-w-[680px] text-left text-[14px]">
                <thead className="bg-surface-2 font-mono text-[12px]">
                  <tr>{["object", "operator", "affiliate", "advertiser"].map((h) => <th key={h} className="px-3 py-2 text-left font-medium">{h}</th>)}</tr>
                </thead>
                <tbody className="font-mono text-[12.5px]">
                  {[
                    ["offers, links", "write", "approved only", "own offers"],
                    ["clicks", "all", "own", "own offers"],
                    ["conversions", "all", "own", "own offers"],
                    ["postbacks", "both logs", "own url", "private url"],
                    ["reports, csv", "all groups", "own", "own"],
                    ["rules, statements", "write", "see flags", "see flags"],
                  ].map((row) => (
                    <tr key={row[0]} className="border-t border-border">
                      {row.map((cell) => <td key={cell} className="px-3 py-2.5">{cell}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1180px] px-5 py-14 sm:px-8">
          <h2 className="font-mono text-[1.35rem]">notes</h2>
          <dl className="mt-4 divide-y divide-border border-y border-border">
            {[
              ["access", "There is no public registration. Write to marketing@tracklyx.co. The legal entity name for tracklyx.co is not confirmed yet."],
              ["storage", "Rows live in this product’s database. They are not stored in another tracker’s database. The privacy page lists the fields."],
              ["duplicate txid", "Once per offer. The repeat is logged and does not create a second conversion."],
              ["certified", "No. Google issues that. This page only describes the hop."],
            ].map(([k, v]) => (
              <div key={k} className="grid gap-2 py-4 sm:grid-cols-[10rem_1fr]">
                <dt className="font-mono text-[12px] text-brand">{k}</dt>
                <dd className="text-[15px] leading-relaxed text-muted">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="border-t border-border">
          <div className="mx-auto flex max-w-[1180px] flex-wrap items-end justify-between gap-4 px-5 py-14 sm:px-8">
            <div>
              <h2 className="font-mono text-[1.45rem]">Operator access is issued, not opened.</h2>
              <p className="mt-2 max-w-xl text-[14px] text-muted">marketing@tracklyx.co. The signed-in view is a status board: hops, matches, and the rows the rules kept out.</p>
            </div>
            <Link href="/login" className="bg-brand px-3 py-2 font-mono text-[13px] text-white">sign in</Link>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </div>
  );
}
