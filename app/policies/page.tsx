import { UnifiedPoliciesView } from "@/components/colostrum/UnifiedPoliciesView";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Policies & Legal Hub | Jay Bhavani Dairy",
  description: "Explore Jay Bhavani Dairy Return Policy, Shipping Policy, Privacy Policy, Terms & Conditions, Cookie Policy, and Sitemap.",
};

export default function PoliciesPage() {
  return <UnifiedPoliciesView initialTab="return" />;
}
