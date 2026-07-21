export interface OrderItem {
  productId: string;
  name: string;
  qty: number;
  price: number;
}

export type OrderStatus = "pending" | "processing" | "delivered" | "cancelled";

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  date: string;
}

export type UserStatus = "active" | "suspended";

export interface AdminUser {
  id: string;
  name: string;
  phone: string;
  city: string;
  state: string;
  joined: string;
  lastLogin?: string;
  activity?: string;
  status: UserStatus;
}

export type TransactionStatus = "confirmed" | "placed" | "cancelled";

export interface Transaction {
  id: string;
  orderId: string;
  phone: string;
  items: number;
  total: number;
  status: TransactionStatus;
  date: string;
  time: string;
  paymentMethod: "Prepaid" | "COD";
  mode: string;
  txnRef?: string;
  utr?: string;
}

export type PromoType = "percent" | "flat";

export interface PromoCode {
  id: string;
  code: string;
  type: PromoType;
  discount: number;
  minOrder?: number;
  maxDiscount?: number;
  usageLimit?: number;
  usedCount: number;
  expiry?: string;
  active: boolean;
}

export interface Review {
  id: string;
  showOn: string;
  rating: number;
  author: string;
  role?: string;
  reviewText: string;
  date: string;
}

export interface AdminSettings {
  storeName: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
}

export const ORDER_STATUSES: OrderStatus[] = ["pending", "processing", "delivered", "cancelled"];
export const TRANSACTION_STATUSES: TransactionStatus[] = ["confirmed", "placed", "cancelled"];

export const ADMIN_STORAGE_KEYS = {
  auth: "admin_auth",
};
