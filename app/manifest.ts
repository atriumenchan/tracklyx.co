import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tracklyx",
    short_name: "Tracklyx",
    description: "Tracklyx is tracking infrastructure: every hop is recorded, and a rejected hop says why.",
    start_url: "/",
    display: "standalone",
    background_color: "#e7ece9",
    theme_color: "#e7ece9",
    icons: [{ src: "/favicon.ico", sizes: "32x32", type: "image/x-icon" }],
  };
}
