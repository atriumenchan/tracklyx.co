import { requireAdmin } from "@/lib/auth";
import { Shell, type NavGroup } from "@/components/shell";

const groups: NavGroup[] = [
  { label: "live", items: [{ href: "/dashboard", label: "status", icon: "dashboard" }] },
  {
    label: "hops",
    items: [
      { href: "/clicks", label: "clicks", icon: "click" },
      { href: "/smart-links", label: "smart links", icon: "shuffle" },
      { href: "/link-tester", label: "link tester", icon: "flask" },
    ],
  },
  {
    label: "events",
    items: [
      { href: "/conversions", label: "conversions", icon: "target" },
      { href: "/postbacks", label: "postbacks", icon: "postback" },
    ],
  },
  {
    label: "objects",
    items: [
      { href: "/offers", label: "offers", icon: "offer" },
      { href: "/advertisers", label: "advertisers", icon: "building" },
      { href: "/affiliates", label: "affiliates", icon: "users" },
      { href: "/sync", label: "offer sync", icon: "sync" },
    ],
  },
  {
    label: "output",
    items: [
      { href: "/reports", label: "reports", icon: "chart" },
      { href: "/payouts", label: "payouts", icon: "wallet" },
    ],
  },
  {
    label: "guards",
    items: [
      { href: "/fraud", label: "quality", icon: "shield" },
      { href: "/google", label: "google ads", icon: "badge" },
      { href: "/settings", label: "Settings", icon: "settings" },
      { href: "/help", label: "Help", icon: "help" },
    ],
  },
];

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireAdmin();
  return (
    <Shell user={{ name: user.name, email: user.email }} groups={groups} role="Admin" action={{ href: "/offers/new", label: "New offer" }}>
      {children}
    </Shell>
  );
}
