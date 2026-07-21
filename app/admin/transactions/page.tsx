"use client";

import { useAdmin } from "@/contexts/AdminContext";
import type { TransactionStatus } from "@/lib/admin-data";

const STATUS_STYLES: Record<TransactionStatus, string> = {
  confirmed: "bg-accent-primary text-text-on-accent",
  placed: "bg-accent-primary/20 text-text-primary border border-accent-primary/40",
  cancelled: "bg-bg-secondary text-text-secondary border border-dashed border-border-theme italic",
};

function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export default function AdminTransactionsPage() {
  const { transactions } = useAdmin();

  const today = todayISO();
  const todaysTransactions = transactions.filter((tx) => tx.date === today);
  const successfulPayments = todaysTransactions.filter((tx) => tx.status === "confirmed");
  const collected = successfulPayments.reduce((sum, tx) => sum + tx.total, 0);

  const dateObj = new Date();
  const formattedDate = `${dateObj.getDate()}/${dateObj.getMonth() + 1}/${dateObj.getFullYear()} (IST)`;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-heading text-lg font-semibold text-text-primary">Transactions · Today</h2>
        <p className="text-sm text-text-secondary">{formattedDate}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-bg-card p-5 shadow-[0_10px_30px_-15px_rgba(134,92,0,0.25)]">
          <p className="text-xs font-semibold uppercase tracking-widest text-text-secondary">Orders Today</p>
          <p className="mt-0.5 font-heading text-2xl font-semibold text-text-primary">{todaysTransactions.length}</p>
        </div>
        <div className="rounded-2xl bg-bg-card p-5 shadow-[0_10px_30px_-15px_rgba(134,92,0,0.25)]">
          <p className="text-xs font-semibold uppercase tracking-widest text-text-secondary">Successful Payments</p>
          <p className="mt-0.5 font-heading text-2xl font-semibold text-text-primary">{successfulPayments.length}</p>
        </div>
        <div className="rounded-2xl bg-bg-card p-5 shadow-[0_10px_30px_-15px_rgba(134,92,0,0.25)]">
          <p className="text-xs font-semibold uppercase tracking-widest text-text-secondary">Collected (Paid)</p>
          <p className="mt-0.5 font-heading text-2xl font-semibold text-text-primary">₹{collected.toLocaleString("en-IN")}</p>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl bg-bg-card shadow-[0_10px_30px_-15px_rgba(134,92,0,0.25)]">
        <table className="w-full min-w-[750px] text-left text-sm">
          <thead>
            <tr className="border-b border-border-theme text-xs uppercase tracking-wider text-text-secondary">
              <th className="px-5 py-4 font-semibold">Order</th>
              <th className="px-5 py-4 font-semibold">Time</th>
              <th className="px-5 py-4 font-semibold">Phone</th>
              <th className="px-5 py-4 font-semibold">Amount</th>
              <th className="px-5 py-4 font-semibold">Payment</th>
              <th className="px-5 py-4 font-semibold">Txn / Reference ID</th>
              <th className="px-5 py-4 font-semibold">UTR</th>
              <th className="px-5 py-4 font-semibold">Mode</th>
            </tr>
          </thead>
          <tbody>
            {todaysTransactions.map((tx) => (
              <tr key={tx.id} className="border-b border-border-theme/60 last:border-0">
                <td className="px-5 py-3 font-medium text-text-primary">{tx.id}</td>
                <td className="px-5 py-3 text-text-secondary">{tx.time}</td>
                <td className="px-5 py-3 text-text-secondary">+91 {tx.phone}</td>
                <td className="px-5 py-3 text-text-secondary">₹{tx.total.toLocaleString("en-IN")}</td>
                <td className="px-5 py-3">
                  <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLES[tx.status]}`}>
                    {tx.paymentMethod}
                  </span>
                </td>
                <td className="px-5 py-3 text-text-secondary">{tx.txnRef ?? "—"}</td>
                <td className="px-5 py-3 text-text-secondary">{tx.utr ?? "—"}</td>
                <td className="px-5 py-3 text-text-secondary">{tx.mode}</td>
              </tr>
            ))}
            {todaysTransactions.length === 0 && (
              <tr>
                <td colSpan={8} className="py-6 text-center text-text-secondary">
                  No orders today.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
