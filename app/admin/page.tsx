"use client";

import Link from "next/link";
import { ShoppingBag, IndianRupee, Users, Clock, LayoutDashboard } from "lucide-react";
import { useAdmin } from "@/contexts/AdminContext";
import { StatCard } from "@/components/admin/StatCard";

const STATUS_STYLES: Record<string, string> = {
  pending: "bg-bg-secondary text-text-primary border border-border-theme",
  processing: "bg-accent-primary/20 text-text-primary border border-accent-primary/40",
  delivered: "bg-accent-primary text-text-on-accent",
  cancelled: "bg-bg-secondary text-text-secondary border border-dashed border-border-theme italic",
};

export default function AdminDashboardPage() {
  const { orders, users } = useAdmin();

  const revenue = orders.reduce((sum, o) => sum + o.total, 0);
  const pendingOrders = orders.filter((o) => o.status === "pending").length;
  const recentOrders = [...orders].slice(-5).reverse();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-xl sm:text-2xl font-bold text-text-primary flex items-center gap-2">
          <LayoutDashboard className="h-5 w-5 sm:h-6 sm:w-6 text-accent-primary" /> Admin Dashboard
        </h1>
        <p className="text-xs text-text-secondary mt-0.5">Overview of store sales, orders, and customer activity</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Orders" value={orders.length} icon={ShoppingBag} />
        <StatCard label="Revenue" value={`₹${revenue.toLocaleString("en-IN")}`} icon={IndianRupee} />
        <StatCard label="Customers" value={users.length} icon={Users} />
        <StatCard label="Pending Orders" value={pendingOrders} icon={Clock} />
      </div>

      <div className="rounded-2xl bg-bg-card p-5 shadow-[0_10px_30px_-15px_rgba(134,92,0,0.25)]">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-heading text-lg font-semibold text-text-primary">Recent Orders</h2>
          <Link href="/admin/orders" className="text-sm font-medium text-accent-secondary hover:text-text-primary">
            View all
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-border-theme text-xs uppercase tracking-wider text-text-secondary">
                <th className="pb-2 font-semibold">Order</th>
                <th className="pb-2 font-semibold">Phone</th>
                <th className="pb-2 font-semibold">Items</th>
                <th className="pb-2 font-semibold">Total</th>
                <th className="pb-2 font-semibold">Status</th>
                <th className="pb-2 font-semibold">Date</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-b border-border-theme/60 last:border-0">
                  <td className="py-3 font-medium text-text-primary">{order.id}</td>
                  <td className="py-3 text-text-secondary">{order.phone}</td>
                  <td className="py-3 text-text-secondary">{order.items.reduce((n, it) => n + it.qty, 0)}</td>
                  <td className="py-3 text-text-secondary">₹{order.total.toLocaleString("en-IN")}</td>
                  <td className="py-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${STATUS_STYLES[order.status]}`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="py-3 text-text-secondary">{order.date}</td>
                </tr>
              ))}
              {recentOrders.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-text-secondary">
                    No orders yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
