import type { Metadata } from "next";
import LegacyRoutePage from "@/components/legacy-route-page";

export const metadata: Metadata = {
  title: "ScoopWorks | Blog Details",
};

export default function BlogSinglePage() {
  return <LegacyRoutePage fileName="blog-single.html" />;
}
