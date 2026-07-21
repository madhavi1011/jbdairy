import type { Prisma } from "@/lib/generated/prisma/client";
import type { PromoCode } from "@/lib/admin-data";

export function toAdminPromo(row: Prisma.PromoCodeGetPayload<object>): PromoCode {
  return {
    id: row.id,
    code: row.code,
    type: row.type === "PERCENT" ? "percent" : "flat",
    discount: row.discount,
    minOrder: row.minOrder ?? undefined,
    maxDiscount: row.maxDiscount ?? undefined,
    usageLimit: row.usageLimit ?? undefined,
    usedCount: row.usedCount,
    expiry: row.expiry ? row.expiry.toISOString().slice(0, 10) : undefined,
    active: row.active,
  };
}
