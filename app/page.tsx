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
];

export default async function Home() {
  const user = await currentUser();
  if (user) redirect(homeFor(user.role));
  return (
    <div className="bg-canvas text-ink">
      <MarketingNav />
      <main>
        <section className="border-b border-border">
          <div className="mx-auto max-w-[1180px] px-5 py-12 sm:px-8">
            <p className="font-mono text-[12px] text-brand">system · tracklyx.co</p>
            <h1 className="mt-3 max-w-3xl font-mono text-[2rem] leading-tight sm:text-[2.7rem]">Every hop is a record. A bad hop says why.</h1>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-muted">Tracklyx is the path a click takes: accepted, stored, redirected, or refused. Conversions are a second hop, matched back to that record.</p>
            <div className="mt-6 flex flex-wrap gap-4 font-mono text-[13px]">
              <Link href="/login" className="bg-brand px-3 py-2 text-white">open status</Link>
              <Link href="/paths" className="border border-ink px-3 py-2">read the paths</Link>
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-[1180px] px-5 py-8 sm:px-8">
          <div className="overflow-x-auto border border-ink">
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
          <p className="mt-2 font-mono text-[11px] text-faint">Schematic of the live routes. Not a log of real traffic.</p>
        </section>
        <section className="border-y border-border bg-surface">
          <div className="mx-auto grid max-w-[1180px] gap-8 px-5 py-12 sm:px-8 lg:grid-cols-3">
            {[
              ["stored", "Click id, time, IP, user agent, device, referrer, geo when the lookup returns it, and the parameters on the link."],
              ["sent", "HTTP 302. No page in between. Cache-Control: no-store. No redirect cookie. HSTS on the response."],
              ["refused", "HTTP 400 for a bad target, a private address, or an uncertified nested tracker. The reason is logged."],
            ].map(([title, body]) => (
              <div key={title}>
                <h2 className="font-mono text-[14px] text-brand">{title}</h2>
                <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{body}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="mx-auto grid max-w-[1180px] gap-8 px-5 py-12 sm:px-8 lg:grid-cols-2">
          <div>
            <h2 className="font-mono text-[1.3rem]">Google Ads</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">force_transparent=true before redirection_url means the 302 Location is that landing address plus only click_id and campaign_id. /t/ and /s/ follow the same rule. Reviewers and visitors take the same hop. Tracklyx is not certified until Google says so.</p>
            <p className="mt-3 font-mono text-[13px]"><Link href="/click-tracker" className="text-brand">redirect spec</Link></p>
          </div>
          <pre className="overflow-x-auto bg-night p-4 font-mono text-[12px] leading-relaxed text-night-text">{`GET /t/CODE?force_transparent=true&redirection_url={lpurl}
HTTP/1.1 302
Cache-Control: no-store
Location: {lpurl}&click_id=…&campaign_id=…`}</pre>
        </section>
        <section className="border-t border-border">
          <div className="mx-auto flex max-w-[1180px] flex-wrap items-end justify-between gap-4 px-5 py-12 sm:px-8">
            <div>
              <h2 className="font-mono text-[1.4rem]">Operator access is issued, not opened.</h2>
              <p className="mt-2 text-[14px] text-muted">marketing@tracklyx.co. The legal entity name for tracklyx.co is not confirmed yet.</p>
            </div>
            <Link href="/operator" className="font-mono text-[13px] underline">who signs in</Link>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </div>
  );
}
