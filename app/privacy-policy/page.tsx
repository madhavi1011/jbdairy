import { UnifiedPoliciesView } from "@/components/colostrum/UnifiedPoliciesView";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Jay Bhavani Dairy",
  description: "Learn how Jay Bhavani Dairy protects your data with 256-bit SSL encryption and zero third-party data sales.",
};

export default function PrivacyPolicyPage() {
  return <UnifiedPoliciesView initialTab="privacy" />;
}
