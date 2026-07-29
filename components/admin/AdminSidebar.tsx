"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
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
  LogOut,
  Milk,
} from "lucide-react";
import { setAdminAuthed } from "@/lib/admin-auth";
import { ADMIN_USERNAME } from "@/lib/admin-auth";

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

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    setAdminAuthed(false);
    router.push("/admin/login");
  };

  return (
    <aside className="sticky top-0 h-screen hidden w-64 shrink-0 flex-col border-r border-border-theme bg-bg-card md:flex overflow-hidden">
      <div className="flex items-center gap-2.5 px-6 py-5 shrink-0">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-primary shadow-md shadow-accent-primary/30">
          <Milk className="h-4 w-4 text-text-on-accent" strokeWidth={2} />
        </span>
        <span className="font-heading text-lg font-semibold text-text-primary">Admin</span>
      </div>

      <nav className="flex flex-1 flex-col gap-4 overflow-y-scroll px-3 pb-4 custom-admin-scroll pr-1">
        {NAV_GROUPS.map((group, i) => (
          <div key={group.label ?? `top-${i}`} className="flex flex-col gap-1">
            {group.label && (
              <p className="px-3 pb-1 pt-1 text-[10px] font-semibold uppercase tracking-widest text-text-secondary/60">
                {group.label}
              </p>
            )}
            {group.items.map(({ href, label, icon: Icon }) => {
              const active = href === "/admin" ? pathname === href : pathname?.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${active
                      ? "bg-accent-primary text-text-on-accent font-semibold shadow-sm"
                      : "text-text-secondary hover:bg-bg-secondary hover:text-text-primary"
                    }`}
                >
                  <Icon className="h-5 w-5" strokeWidth={2} />
                  {label}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="border-t border-border-theme px-3 py-4">
        <p className="truncate px-3 pb-2 text-xs text-text-secondary">
          Signed in: <span className="font-medium text-text-primary">{ADMIN_USERNAME}</span>
        </p>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-text-secondary transition-colors hover:bg-accent-secondary/10 hover:text-accent-secondary"
        >
          <LogOut className="h-5 w-5" strokeWidth={2} />
          Sign out
        </button>
      </div>
    </aside>
  );
}
