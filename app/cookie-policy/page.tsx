import { UnifiedPoliciesView } from "@/components/colostrum/UnifiedPoliciesView";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy & Settings | Jay Bhavani Dairy",
  description: "Manage your cookie preferences and learn about session cookies used on Jay Bhavani Dairy.",
};

export default function CookiePolicyPage() {
  return <UnifiedPoliciesView initialTab="cookie" />;
}
