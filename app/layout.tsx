import type { Metadata, Viewport } from "next";
import "./globals.css";

const fonts = "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&display=swap";

export const metadata: Metadata = {
  title: { default: "Tracklyx", template: "%s · Tracklyx" },
  description: "Tracklyx is tracking infrastructure: every hop is recorded, and a rejected hop says why.",
};

export const viewport: Viewport = { themeColor: "#e7ece9" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href={fonts} rel="stylesheet" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
