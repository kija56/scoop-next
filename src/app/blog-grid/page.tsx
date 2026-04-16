import type { Metadata } from "next";
import LegacyRoutePage from "@/components/legacy-route-page";

export const metadata: Metadata = {
  title: "ScoopWorks | Blog",
};

export default function BlogGridPage() {
  return <LegacyRoutePage fileName="blog-grid.html" />;
}
