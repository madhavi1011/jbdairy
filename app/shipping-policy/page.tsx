import { UnifiedPoliciesView } from "@/components/colostrum/UnifiedPoliciesView";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shipping & Express Delivery Policy | Jay Bhavani Dairy",
  description: "Learn about Same-Day Dispatch, Free Express Shipping, and 19,000+ covered pincodes across India.",
};

export default function ShippingPolicyPage() {
  return <UnifiedPoliciesView initialTab="shipping" />;
}
