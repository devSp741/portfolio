import type { Metadata } from "next";
import { AdminDatabase } from "../../../components/admin/admin-database";

export const metadata: Metadata = {
  title: "Database",
};

export default function AdminDatabasePage() {
  return <AdminDatabase />;
}

