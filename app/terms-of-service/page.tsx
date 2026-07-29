import { UnifiedPoliciesView } from "@/components/colostrum/UnifiedPoliciesView";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | Jay Bhavani Dairy",
  description: "E-Commerce Terms of Service, order policies, and quality standards for Jay Bhavani Dairy.",
};

export default function TermsOfServicePage() {
  return <UnifiedPoliciesView initialTab="terms" />;
}
