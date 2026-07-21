"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import {
  type Order,
  type OrderStatus,
  type AdminUser,
  type Transaction,
  type PromoCode,
  type Review,
  type AdminSettings,
} from "@/lib/admin-data";

interface AdminContextType {
  orders: Order[];
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;

  users: AdminUser[];
  toggleUserStatus: (userId: string) => void;

  transactions: Transaction[];

  promoCodes: PromoCode[];
  addPromoCode: (promo: Omit<PromoCode, "id">) => void;
  togglePromoCode: (promoId: string) => void;
  deletePromoCode: (promoId: string) => void;

  reviews: Review[];
  addReview: (review: Omit<Review, "id">) => void;
  updateReview: (review: Review) => void;
  deleteReview: (reviewId: string) => void;

  settings: AdminSettings;
  updateSettings: (settings: AdminSettings) => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

const EMPTY_SETTINGS: AdminSettings = {
  storeName: "",
  contactEmail: "",
  contactPhone: "",
  address: "",
};

export function AdminProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [promoCodes, setPromoCodes] = useState<PromoCode[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [settings, setSettings] = useState<AdminSettings>(EMPTY_SETTINGS);

  useEffect(() => {
    fetch("/api/admin/orders").then((res) => res.json()).then(setOrders);
    fetch("/api/admin/users").then((res) => res.json()).then(setUsers);
    fetch("/api/admin/transactions").then((res) => res.json()).then(setTransactions);
    fetch("/api/admin/promo-codes").then((res) => res.json()).then(setPromoCodes);
    fetch("/api/admin/reviews").then((res) => res.json()).then(setReviews);
    fetch("/api/admin/settings").then((res) => res.json()).then(setSettings);
  }, []);

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    fetch(`/api/admin/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    })
      .then((res) => res.json())
      .then((updated: Order) => setOrders((prev) => prev.map((o) => (o.id === updated.id ? updated : o))));
  };

  const toggleUserStatus = (userId: string) => {
    fetch(`/api/admin/users/${userId}`, { method: "PATCH" })
      .then((res) => res.json())
      .then((updated: AdminUser) => setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u))));
  };

  const addPromoCode = (promo: Omit<PromoCode, "id">) => {
    fetch("/api/admin/promo-codes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(promo),
    })
      .then((res) => res.json())
      .then((created: PromoCode) => setPromoCodes((prev) => [created, ...prev]));
  };

  const togglePromoCode = (promoId: string) => {
    fetch(`/api/admin/promo-codes/${promoId}`, { method: "PATCH" })
      .then((res) => res.json())
      .then((updated: PromoCode) => setPromoCodes((prev) => prev.map((p) => (p.id === updated.id ? updated : p))));
  };

  const deletePromoCode = (promoId: string) => {
    fetch(`/api/admin/promo-codes/${promoId}`, { method: "DELETE" }).then(() =>
      setPromoCodes((prev) => prev.filter((p) => p.id !== promoId))
    );
  };

  const addReview = (review: Omit<Review, "id">) => {
    fetch("/api/admin/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(review),
    })
      .then((res) => res.json())
      .then((created: Review) => setReviews((prev) => [created, ...prev]));
  };

  const updateReview = (review: Review) => {
    fetch(`/api/admin/reviews/${review.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(review),
    })
      .then((res) => res.json())
      .then((updated: Review) => setReviews((prev) => prev.map((r) => (r.id === updated.id ? updated : r))));
  };

  const deleteReview = (reviewId: string) => {
    fetch(`/api/admin/reviews/${reviewId}`, { method: "DELETE" }).then(() =>
      setReviews((prev) => prev.filter((r) => r.id !== reviewId))
    );
  };

  const updateSettings = (next: AdminSettings) => {
    fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(next),
    })
      .then((res) => res.json())
      .then(setSettings);
  };

  return (
    <AdminContext.Provider
      value={{
        orders,
        updateOrderStatus,
        users,
        toggleUserStatus,
        transactions,
        promoCodes,
        addPromoCode,
        togglePromoCode,
        deletePromoCode,
        reviews,
        addReview,
        updateReview,
        deleteReview,
        settings,
        updateSettings,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error("useAdmin must be used within an AdminProvider");
  }
  return context;
}
