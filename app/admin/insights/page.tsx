import type { Metadata } from "next";
import { AdminAnalytics } from "../../../components/admin/admin-analytics";

export const metadata: Metadata = {
  title: "Insights",
};

export default function AdminInsightsPage() {
  return <AdminAnalytics />;
}

