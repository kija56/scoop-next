import type { Metadata } from "next";
import LegacyRoutePage from "@/components/legacy-route-page";

export const metadata: Metadata = {
  title: "ScoopWorks Enterprise Systems That Scale With Your Business",
};

export default function Home() {
  return <LegacyRoutePage fileName="index.html" />;
}
