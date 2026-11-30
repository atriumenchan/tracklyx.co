import Link from "next/link";
import type { ReactNode } from "react";
import { CopyButton } from "@/components/copy-button";
import { MarketingFooter, MarketingNav } from "@/components/marketing";

const LINKS: [string, string][] = [
  ["/docs", "Start"],
  ["/docs/tracking-link", "Tracking link"],
  ["/docs/redirect", "Redirect"],
  ["/docs/postback", "Postback"],
  ["/docs/api", "API"],
];

export function DocsFrame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <MarketingNav />
      <div className="mx-auto grid max-w-[1180px] gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[12rem_1fr]">
        <nav aria-label="Documentation" className="flex gap-4 overflow-x-auto border-b border-border pb-3 lg:flex-col lg:gap-2 lg:border-b-0 lg:pb-0">
          {LINKS.map(([href, label]) => (
            <Link key={href} href={href} className="whitespace-nowrap text-[14px] text-muted hover:text-ink">{label}</Link>
          ))}
        </nav>
        <article className="max-w-2xl text-[16px] leading-relaxed [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-[1.45rem] [&_h2]:font-medium [&_li]:mt-1 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
          <h1 className="font-display text-[2.5rem] font-medium leading-tight">{title}</h1>
          {children}
        </article>
      </div>
      <MarketingFooter />
    </div>
  );
}

export function CodeBlock({ code }: { code: string }) {
  return (
    <div className="mt-3">
      <CopyButton value={code} label="Copy" />
      <pre className="mt-2 overflow-x-auto border border-border bg-night p-4 font-mono text-[12.5px] leading-relaxed text-night-text">{code}</pre>
    </div>
  );
}
