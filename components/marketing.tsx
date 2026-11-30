import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/logo";
import { Icon } from "@/components/icons";

const NAV = [
  { href: "/paths", label: "paths" },
  { href: "/records", label: "records" },
  { href: "/matches", label: "matches" },
  { href: "/rejections", label: "rejections" },
  { href: "/operator", label: "operator" },
];

export function MarketingNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-canvas/95 font-mono text-ink">
      <div className="mx-auto flex h-14 max-w-[1180px] items-center gap-5 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2" aria-label="Tracklyx home">
          <Logo size={18} />
          <span className="text-[14px]">tracklyx</span>
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-4 lg:flex">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="text-[12.5px] text-muted hover:text-ink">{item.label}</Link>
          ))}
        </nav>
        <Link href="/login" className="ml-auto hidden border border-ink px-2.5 py-1 text-[12.5px] lg:inline">open status</Link>
        <details className="relative ml-auto lg:hidden">
          <summary className="grid size-8 list-none place-items-center border border-border [&::-webkit-details-marker]:hidden" aria-label="Menu">
            <Icon name="menu" size={16} />
          </summary>
          <div className="absolute right-0 top-full mt-2 w-48 border border-border bg-surface p-2">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} className="block px-2 py-1.5 text-[13px] hover:bg-surface-2">{item.label}</Link>
            ))}
            <Link href="/login" className="mt-1 block bg-brand px-2 py-1.5 text-center text-[13px] text-white">open status</Link>
          </div>
        </details>
      </div>
    </header>
  );
}

export function MarketingFooter() {
  return (
    <footer className="border-t border-border bg-canvas font-mono text-[12.5px] text-muted">
      <div className="mx-auto grid max-w-[1180px] gap-8 px-5 py-10 sm:px-8 md:grid-cols-3">
        <div>
          <p className="text-ink">tracklyx</p>
          <p className="mt-2 max-w-xs font-sans text-[14px] leading-relaxed">Tracking infrastructure. Every hop is a record.</p>
        </div>
        <FooterColumn title="map" links={NAV.map((item) => [item.label, item.href])} />
        <FooterColumn title="operator" links={[["sign in", "/login"], ["docs", "/docs"], ["redirect spec", "/click-tracker"], ["terms", "/terms"], ["privacy", "/privacy"], ["marketing@tracklyx.co", "mailto:marketing@tracklyx.co"]]} />
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1180px] flex-wrap justify-between gap-2 px-5 py-4 sm:px-8">
          <span>© {new Date().getFullYear()} Tracklyx. tracklyx.co</span>
          <span>302 · no-store · no redirect cookie</span>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.14em] text-ink">{title}</p>
      <ul className="mt-2 space-y-1.5">
        {links.map(([label, href]) => (
          <li key={href}><Link href={href} className="hover:text-ink">{label}</Link></li>
        ))}
      </ul>
    </div>
  );
}

export function PublicPage({ title, eyebrow, intro, children }: { title: string; eyebrow?: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-surface">
      <MarketingNav />
      <div className="border-b border-border bg-canvas">
        <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
          {eyebrow ? <p className="font-mono text-[12px] text-brand">{eyebrow}</p> : null}
          <h1 className="mt-2 font-mono text-[1.8rem] leading-tight text-ink sm:text-[2.2rem]">{title}</h1>
          {intro ? <div className="mt-3 text-[15px] leading-relaxed text-muted">{intro}</div> : null}
        </div>
      </div>
      <main className="mx-auto max-w-3xl px-5 py-10 text-[15px] leading-relaxed text-ink sm:px-8 [&_a]:text-brand [&_code]:bg-surface-2 [&_code]:px-1 [&_code]:font-mono [&_code]:text-[13px] [&_h2]:mt-8 [&_h2]:font-mono [&_h2]:text-[1.15rem] [&_li]:mt-1.5 [&_p]:mt-3 [&_pre]:mt-3 [&_pre]:overflow-x-auto [&_pre]:bg-night [&_pre]:p-4 [&_pre]:font-mono [&_pre]:text-[12.5px] [&_pre]:text-night-text [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </main>
      <MarketingFooter />
    </div>
  );
}
