"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Phone, MapPin, Package, ShoppingBag } from "lucide-react";
import { useAdmin } from "@/contexts/AdminContext";
import { useStore } from "@/contexts/StoreContext";
import { ORDER_STATUSES, type OrderStatus } from "@/lib/admin-data";

const STATUS_STYLES: Record<OrderStatus, string> = {
  pending: "bg-bg-secondary text-text-primary border border-border-theme",
  processing: "bg-accent-primary/20 text-text-primary border border-accent-primary/40",
  delivered: "bg-accent-primary text-text-on-accent",
  cancelled: "bg-bg-secondary text-text-secondary border border-dashed border-border-theme italic",
};

export default function AdminOrdersPage() {
  const { orders, updateOrderStatus } = useAdmin();
  const { products } = useStore();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (orderId: string) => {
    setExpandedId((prev) => (prev === orderId ? null : orderId));
  };

  const expandedOrder = orders.find((o) => o.id === expandedId) ?? null;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-xl sm:text-2xl font-bold text-text-primary flex items-center gap-2">
          <ShoppingBag className="h-5 w-5 sm:h-6 sm:w-6 text-accent-primary" /> Orders Management
        </h1>
        <p className="text-xs text-text-secondary mt-0.5">Manage customer orders, track fulfillment, and update statuses ({orders.length} total orders)</p>
      </div>

      <div className="overflow-x-auto rounded-2xl bg-bg-card shadow-[0_10px_30px_-15px_rgba(134,92,0,0.25)]">
        <table className="w-full min-w-[750px] text-left text-sm">
          <thead>
            <tr className="border-b border-border-theme text-xs uppercase tracking-wider text-text-secondary">
              <th className="px-5 py-4 font-semibold">Order</th>
              <th className="px-5 py-4 font-semibold">Phone</th>
              <th className="px-5 py-4 font-semibold">Items</th>
              <th className="px-5 py-4 font-semibold">Total</th>
              <th className="px-5 py-4 font-semibold">Status</th>
              <th className="px-5 py-4 font-semibold">Date</th>
              <th className="px-5 py-4 font-semibold text-right">Details</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => {
              const isExpanded = expandedId === order.id;
              return (
                <tr key={order.id} className="border-b border-border-theme/60 last:border-0">
                  <td className="px-5 py-3 font-medium text-text-primary">{order.id}</td>
                  <td className="px-5 py-3 text-text-secondary">+91 {order.phone}</td>
                  <td className="max-w-[220px] px-5 py-3 text-text-secondary">
                    <span className="line-clamp-2">
                      {order.items.map((item) => `${item.name} x${item.qty}`).join(", ")}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-text-secondary">₹{order.total.toLocaleString("en-IN")}</td>
                  <td className="px-5 py-3">
                    <select
                      value={order.status}
                      onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                      className={`rounded-full border-0 px-3 py-1.5 text-xs font-semibold capitalize outline-none ${STATUS_STYLES[order.status]}`}
                    >
                      {ORDER_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-5 py-3 text-text-secondary">{order.date}</td>
                  <td className="px-5 py-3">
                    <div className="flex justify-end">
                      <button
                        onClick={() => toggleExpand(order.id)}
                        className="flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-accent-secondary transition-colors hover:bg-bg-secondary"
                      >
                        {isExpanded ? "Hide" : "View more"}
                        {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {orders.length === 0 && (
              <tr>
                <td colSpan={7} className="py-6 text-center text-text-secondary">
                  No orders yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Rendered outside the table's horizontally-scrollable min-w wrapper so the detail
          panel reflows to full width on mobile instead of being locked to a 750px table. */}
      {expandedOrder && (
        <div className="rounded-2xl bg-bg-secondary/40 p-5 shadow-[0_10px_30px_-15px_rgba(134,92,0,0.25)]">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="flex flex-col gap-4">
              <div>
                <p className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-text-secondary">
                  <Phone className="h-3.5 w-3.5" />
                  Contact
                </p>
                <p className="text-sm text-text-primary">+91 {expandedOrder.phone}</p>
                <a
                  href={`https://wa.me/91${expandedOrder.phone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-accent-secondary hover:underline"
                >
                  WhatsApp
                </a>
              </div>

              <div>
                <p className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-text-secondary">
                  <MapPin className="h-3.5 w-3.5" />
                  Delivery Address
                </p>
                <p className="text-sm text-text-primary">{expandedOrder.customerName}</p>
                <p className="text-sm text-text-secondary">{expandedOrder.address}</p>
              </div>
            </div>

            <div>
              <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-text-secondary">
                <Package className="h-3.5 w-3.5" />
                Items
              </p>
              <div className="flex flex-col gap-2">
                {expandedOrder.items.map((item, i) => {
                  const product = products.find((p) => p.id === item.productId);
                  return (
                    <div key={i} className="flex items-center gap-3 rounded-xl bg-bg-card p-2.5 shadow-sm">
                      {product?.image ? (
                        <img src={product.image} alt={item.name} className="h-11 w-11 shrink-0 rounded-lg object-cover" />
                      ) : (
                        <div className={`h-11 w-11 shrink-0 rounded-lg bg-gradient-to-br ${product?.imageColor ?? "from-[#F2EBDD] to-[#CC7722]/20"}`} />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-text-primary">{item.name}</p>
                        <p className="text-xs text-text-secondary">
                          x{item.qty} · ₹{item.price.toLocaleString("en-IN")}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
