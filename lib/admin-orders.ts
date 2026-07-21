import { Prisma } from "@/lib/generated/prisma/client";
import type { Order, OrderStatus } from "@/lib/admin-data";

export type DbOrderRow = Prisma.OrderGetPayload<{ include: { User: true; OrderItem: true } }>;

const DB_TO_ADMIN_STATUS: Record<string, OrderStatus> = {
  PENDING: "pending",
  PAID: "pending",
  PROCESSING: "processing",
  SHIPPED: "processing",
  DELIVERED: "delivered",
  CANCELLED: "cancelled",
};

export const ADMIN_TO_DB_STATUS: Record<OrderStatus, string> = {
  pending: "PENDING",
  processing: "PROCESSING",
  delivered: "DELIVERED",
  cancelled: "CANCELLED",
};

function formatAddress(shippingAddress: unknown): string {
  if (typeof shippingAddress === "string") return shippingAddress;
  if (shippingAddress && typeof shippingAddress === "object") {
    const a = shippingAddress as Record<string, string>;
    return [a.addressLine, a.city, a.state, a.pincode].filter(Boolean).join(", ");
  }
  return "";
}

export function toAdminOrder(row: DbOrderRow): Order {
  return {
    id: row.id,
    customerName: row.User.name ?? "Unknown",
    phone: row.User.phone ?? "",
    address: formatAddress(row.shippingAddress),
    items: row.OrderItem.map((item) => ({
      productId: item.productId,
      name: item.nameAtPurchase,
      qty: item.quantity,
      price: item.priceAtPurchase / 100,
    })),
    total: row.totalAmount / 100,
    status: DB_TO_ADMIN_STATUS[row.status] ?? "pending",
    date: row.createdAt.toISOString().slice(0, 10),
  };
}
