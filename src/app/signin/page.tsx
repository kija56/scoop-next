import type { Metadata } from "next";
import LegacyRoutePage from "@/components/legacy-route-page";

export const metadata: Metadata = {
  title: "ScoopWorks | Sign In",
};

export default function SignInPage() {
  return <LegacyRoutePage fileName="signin.html" />;
}
