import type { Prisma } from "@/lib/generated/prisma/client";
import type { AdminUser } from "@/lib/admin-data";

export type DbUserRow = Prisma.UserGetPayload<{ include: { Address: true } }>;

export function toAdminUser(row: DbUserRow): AdminUser {
  const defaultAddress = row.Address.find((a) => a.isDefault) ?? row.Address[0];
  return {
    id: row.id,
    name: row.name ?? "Unknown",
    phone: row.phone ?? "",
    city: defaultAddress?.city ?? "",
    state: defaultAddress?.state ?? "",
    joined: row.createdAt.toISOString().slice(0, 10),
    status: row.status === "SUSPENDED" ? "suspended" : "active",
  };
}
