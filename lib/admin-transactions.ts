import type { Prisma } from "@/lib/generated/prisma/client";
import type { Transaction, TransactionStatus } from "@/lib/admin-data";

export type DbPaymentRow = Prisma.PaymentGetPayload<{
  include: { Order: { include: { User: true; OrderItem: true } } };
}>;

const STATUS_MAP: Record<string, TransactionStatus> = {
  PAID: "confirmed",
  PENDING: "placed",
  FAILED: "cancelled",
  REFUNDED: "cancelled",
};

export function toAdminTransaction(row: DbPaymentRow): Transaction {
  const isPrepaid = Boolean(row.razorpayOrderId);
  return {
    id: row.id,
    orderId: row.orderId,
    phone: row.Order.User.phone ?? "",
    items: row.Order.OrderItem.length,
    total: row.amount / 100,
    status: STATUS_MAP[row.status] ?? "placed",
    date: row.createdAt.toISOString().slice(0, 10),
    time: row.createdAt.toISOString().slice(11, 16),
    paymentMethod: isPrepaid ? "Prepaid" : "COD",
    mode: isPrepaid ? "Online" : "Cash",
    txnRef: row.razorpayPaymentId ?? undefined,
  };
}
