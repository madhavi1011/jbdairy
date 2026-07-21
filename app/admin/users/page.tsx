"use client";

import { useAdmin } from "@/contexts/AdminContext";

export default function AdminUsersPage() {
  const { users, toggleUserStatus } = useAdmin();

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-text-secondary">{users.length} registered customers.</p>

      <div className="overflow-x-auto rounded-2xl bg-bg-card shadow-[0_10px_30px_-15px_rgba(134,92,0,0.25)]">
        <table className="w-full min-w-[750px] text-left text-sm">
          <thead>
            <tr className="border-b border-border-theme text-xs uppercase tracking-wider text-text-secondary">
              <th className="px-5 py-4 font-semibold">Name</th>
              <th className="px-5 py-4 font-semibold">Phone</th>
              <th className="px-5 py-4 font-semibold">Location</th>
              <th className="px-5 py-4 font-semibold">Last Login</th>
              <th className="px-5 py-4 font-semibold">Activity</th>
              <th className="px-5 py-4 font-semibold">Status</th>
              <th className="px-5 py-4 font-semibold text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b border-border-theme/60 last:border-0">
                <td className="px-5 py-3 font-medium text-text-primary">{user.name}</td>
                <td className="px-5 py-3 text-text-secondary">+91 {user.phone}</td>
                <td className="px-5 py-3 text-text-secondary">
                  {user.city}, {user.state}
                </td>
                <td className="px-5 py-3 text-text-secondary">{user.lastLogin ?? "Never"}</td>
                <td className="px-5 py-3 text-text-secondary">{user.activity ?? "No views"}</td>
                <td className="px-5 py-3">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                      user.status === "active"
                        ? "bg-accent-primary text-text-on-accent"
                        : "bg-bg-secondary text-text-secondary border border-dashed border-border-theme italic"
                    }`}
                  >
                    {user.status}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <div className="flex justify-end">
                    <button
                      onClick={() => toggleUserStatus(user.id)}
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                        user.status === "active"
                          ? "border border-border-theme text-text-secondary hover:bg-bg-secondary"
                          : "bg-accent-primary/15 text-accent-secondary hover:bg-accent-primary/25"
                      }`}
                    >
                      {user.status === "active" ? "Suspend" : "Activate"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan={7} className="py-6 text-center text-text-secondary">
                  No users yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
