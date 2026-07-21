"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Package, ShoppingBag, Receipt, Users, Tag, Star, Settings, LogOut } from "lucide-react";
import { setAdminAuthed } from "@/lib/admin-auth";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { href: "/admin/transactions", label: "Transactions", icon: Receipt },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/promo-codes", label: "Promo Codes", icon: Tag },
  { href: "/admin/reviews", label: "Reviews", icon: Star },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

const TITLES: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/products": "Products",
  "/admin/orders": "Orders",
  "/admin/transactions": "Transactions",
  "/admin/users": "Users",
  "/admin/promo-codes": "Promo Codes",
  "/admin/reviews": "Reviews",
  "/admin/settings": "Settings",
};

export function AdminTopbar() {
  const pathname = usePathname();
  const router = useRouter();

  const title = pathname === "/admin/transactions" ? "" : (pathname && TITLES[pathname]) || "Admin";

  const handleLogout = () => {
    setAdminAuthed(false);
    router.push("/admin/login");
  };

  return (
    <>
    <header className="sticky top-0 z-10 border-b border-border-theme bg-bg-primary/80 backdrop-blur">
      {title && (
        <div className="flex items-center px-4 py-4 md:px-8">
          <h1 className="font-heading text-xl font-semibold text-text-primary">{title}</h1>
        </div>
      )}

      <nav className="flex items-center gap-1 overflow-x-auto px-4 pb-3 md:hidden">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = href === "/admin" ? pathname === href : pathname?.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                active ? "bg-accent-primary text-text-on-accent" : "bg-bg-secondary text-text-secondary"
              }`}
            >
              <Icon className="h-3.5 w-3.5" strokeWidth={2} />
              {label}
            </Link>
          );
        })}
      </nav>
    </header>

    <button
      type="button"
      onClick={handleLogout}
      aria-label="Sign out"
      className="fixed inset-x-0 bottom-0 z-10 flex items-center justify-center gap-2 border-t border-border-theme bg-bg-card py-3.5 text-sm font-semibold text-accent-secondary md:hidden"
    >
      <LogOut className="h-4 w-4" strokeWidth={2} />
      Sign out
    </button>
    </>
  );
}
