import { UnifiedPoliciesView } from "@/components/colostrum/UnifiedPoliciesView";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sitemap Directory | Jay Bhavani Dairy",
  description: "Complete site navigation directory for Jay Bhavani Dairy products, account, and support pages.",
};

export default function SitemapPage() {
  return <UnifiedPoliciesView initialTab="sitemap" />;
}
