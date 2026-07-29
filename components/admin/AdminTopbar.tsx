"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  LogOut,
  Milk,
  ExternalLink,
  LayoutDashboard,
  ShoppingBag,
  Package,
  FolderTree,
  Boxes,
  Users,
  Tag,
  Star,
  FileText,
  Truck,
  Receipt,
  CreditCard,
  BarChart3,
  FileSpreadsheet,
  Bell,
  Mail,
  Settings,
  ShieldCheck,
  Globe,
  FolderKanban,
} from "lucide-react";
import { setAdminAuthed } from "@/lib/admin-auth";

const NAV_GROUPS = [
  {
    label: "Main",
    items: [
      { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
      { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
      { href: "/admin/products", label: "Products", icon: Package },
      { href: "/admin/categories", label: "Categories", icon: FolderTree },
      { href: "/admin/inventory", label: "Inventory", icon: Boxes },
    ],
  },
  {
    label: "Customers & Marketing",
    items: [
      { href: "/admin/users", label: "Customers", icon: Users },
      { href: "/admin/promo-codes", label: "Coupons", icon: Tag },
      { href: "/admin/reviews", label: "Reviews", icon: Star },
      { href: "/admin/blog", label: "Blog", icon: FileText },
    ],
  },
  {
    label: "Operations & Finance",
    items: [
      { href: "/admin/shipping", label: "Shipping", icon: Truck },
      { href: "/admin/taxes", label: "Taxes", icon: Receipt },
      { href: "/admin/payment-gateways", label: "Payment Gateways", icon: CreditCard },
      { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
      { href: "/admin/reports", label: "Reports", icon: FileSpreadsheet },
    ],
  },
  {
    label: "Communication & Tools",
    items: [
      { href: "/admin/notifications", label: "Notifications", icon: Bell },
      { href: "/admin/email-templates", label: "Email Templates", icon: Mail },
      { href: "/admin/media-manager", label: "Media Manager", icon: FolderKanban },
    ],
  },
  {
    label: "System & Management",
    items: [
      { href: "/admin/settings", label: "Settings", icon: Settings },
      { href: "/admin/staff-roles", label: "Staff Roles", icon: ShieldCheck },
      { href: "/admin/seo", label: "SEO", icon: Globe },
    ],
  },
];

const TITLES: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/orders": "Orders Management",
  "/admin/products": "Products Catalog",
  "/admin/categories": "Categories Management",
  "/admin/inventory": "Inventory & Stock Control",
  "/admin/users": "Customers Directory",
  "/admin/promo-codes": "Coupons & Discounts",
  "/admin/reviews": "Product Reviews",
  "/admin/blog": "Blog & Articles CMS",
  "/admin/shipping": "Shipping Methods & Rates",
  "/admin/taxes": "Taxes & Tax Rates",
  "/admin/payment-gateways": "Payment Gateways Config",
  "/admin/analytics": "Analytics & Traffic Insights",
  "/admin/reports": "Sales & Revenue Reports",
  "/admin/notifications": "System Notifications & Push Alerts",
  "/admin/email-templates": "Email Templates Manager",
  "/admin/settings": "System Settings",
  "/admin/staff-roles": "Staff Roles & Permissions",
  "/admin/seo": "SEO & Meta Manager",
  "/admin/media-manager": "Media Library Manager",
};

export function AdminTopbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const title = (pathname && TITLES[pathname]) || "Admin";

  const handleLogout = () => {
    setAdminAuthed(false);
    router.push("/admin/login");
  };

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-border-theme bg-bg-card/95 backdrop-blur shadow-sm">
        {/* Mobile Header Bar */}
        <div className="flex items-center justify-between px-4 py-3 md:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-border-theme bg-bg-secondary text-text-primary md:hidden active:scale-95 transition-transform"
              aria-label="Open Admin Menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-primary text-text-on-accent">
                <Milk className="h-3.5 w-3.5" />
              </span>
              <h1 className="font-heading text-base sm:text-lg font-bold text-text-primary">
                Jay Bhavani Admin
              </h1>
            </div>
          </div>
        </div>

      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-[100] md:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Slide-over Menu Panel */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="relative flex h-full w-[85%] max-w-xs flex-col bg-bg-card shadow-2xl overflow-y-auto"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-border-theme px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-primary text-text-on-accent shadow-md">
                    <Milk className="h-4 w-4" />
                  </span>
                  <div>
                    <h2 className="font-heading text-base font-bold text-text-primary">Jay Bhavani</h2>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-accent-primary">Admin Control Center</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-bg-secondary text-text-secondary hover:text-text-primary"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Navigation Items */}
              <div className="flex-1 space-y-6 px-4 py-5">
                {NAV_GROUPS.map((group) => (
                  <div key={group.label}>
                    <p className="px-2 text-[10px] font-bold uppercase tracking-wider text-text-secondary/70 mb-2">
                      {group.label}
                    </p>
                    <div className="space-y-1">
                      {group.items.map(({ href, label, icon: Icon }) => {
                        const active = href === "/admin" ? pathname === href : pathname?.startsWith(href);
                        return (
                          <Link
                            key={href}
                            href={href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold transition-all ${
                              active
                                ? "bg-accent-primary text-text-on-accent shadow-md"
                                : "text-text-secondary hover:bg-bg-secondary hover:text-text-primary"
                            }`}
                          >
                            <Icon className="h-4 w-4 shrink-0" />
                            <span>{label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Drawer Footer Logout */}
              <div className="border-t border-border-theme p-4 bg-bg-primary/50">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent-secondary/15 py-3 text-xs font-bold uppercase tracking-wider text-accent-secondary transition-colors hover:bg-accent-secondary hover:text-white"
                >
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
