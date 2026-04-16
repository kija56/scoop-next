import type { Metadata } from "next";
import LegacyRoutePage from "@/components/legacy-route-page";

export const metadata: Metadata = {
  title: "ScoopWorks | Sign Up",
};

export default function SignUpPage() {
  return <LegacyRoutePage fileName="signup.html" />;
}
