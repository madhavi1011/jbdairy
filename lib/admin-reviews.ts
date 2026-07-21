import type { Prisma } from "@/lib/generated/prisma/client";
import type { Review } from "@/lib/admin-data";

export function toAdminReview(row: Prisma.ReviewGetPayload<object>): Review {
  return {
    id: row.id,
    showOn: row.showOn,
    rating: row.rating,
    author: row.author,
    role: row.role ?? undefined,
    reviewText: row.reviewText,
    date: row.createdAt.toISOString().slice(0, 10),
  };
}
