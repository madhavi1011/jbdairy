import { UnifiedPoliciesView } from "@/components/colostrum/UnifiedPoliciesView";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Return & Replacement Policy | Jay Bhavani Dairy",
  description: "7-Day Hassle-Free Doorstep Replacement & Return Policy for Jay Bhavani Cow Colostrum products.",
};

export default function ReturnPolicyPage() {
  return <UnifiedPoliciesView initialTab="return" />;
}
