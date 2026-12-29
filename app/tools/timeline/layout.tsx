import type { Metadata } from "next";
import "leaflet/dist/leaflet.css";
import "./timeline.css";

export const metadata: Metadata = {
  title: "Google Timeline Explorer — Location History & Day Tracker",
  description:
    "Interactive dark-mode Google Maps Timeline.json viewer with day-wise exact time tracking, route playback, transport stats, frequent places, and 100% private client-side parsing.",
  alternates: {
    canonical: "/tools/timeline",
  },
  openGraph: {
    title: "Google Timeline Explorer — Satyam Prajapati Tools",
    description:
      "Inspect your exported Google Maps Timeline.json routes, exact time snapshots, transport modes, and multi-day trips directly inside your browser.",
    url: "/tools/timeline",
    type: "website",
  },
};

export default function TimelineToolLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

