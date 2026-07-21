"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { User, Mail, Lock, ShieldCheck } from "lucide-react";
import { ADMIN_USERNAME, ADMIN_EMAIL, ADMIN_PASSWORD, setAdminAuthed } from "@/lib/admin-auth";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      username.trim().toLowerCase() === ADMIN_USERNAME &&
      email.trim().toLowerCase() === ADMIN_EMAIL &&
      password === ADMIN_PASSWORD
    ) {
      setAdminAuthed(true);
      router.push("/admin");
    } else {
      setError("Invalid credentials. Try again.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg-primary p-4">
      <div className="w-full max-w-sm rounded-3xl bg-bg-card p-8 shadow-[0_20px_60px_-15px_rgba(134,92,0,0.25)]">
        <div className="mb-6 flex flex-col items-center text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-primary shadow-md shadow-accent-primary/30">
            <ShieldCheck className="h-6 w-6 text-text-on-accent" strokeWidth={2} />
          </span>
          <h1 className="mt-4 font-heading text-2xl font-semibold text-text-primary">
            Admin Login
          </h1>
          <p className="mt-1 text-sm text-text-secondary">Jay Bhavani Dairy — Admin Panel</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="relative flex items-center overflow-hidden rounded-2xl border border-border-theme focus-within:border-accent-secondary focus-within:ring-1 focus-within:ring-accent-secondary transition-all">
            <div className="flex pl-4 pr-3 text-text-secondary">
              <User className="h-4 w-4" />
            </div>
            <input
              type="text"
              placeholder="Username"
              required
              autoFocus
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="h-12 w-full px-2 text-sm text-text-primary outline-none"
            />
          </div>

          <div className="relative flex items-center overflow-hidden rounded-2xl border border-border-theme focus-within:border-accent-secondary focus-within:ring-1 focus-within:ring-accent-secondary transition-all">
            <div className="flex pl-4 pr-3 text-text-secondary">
              <Mail className="h-4 w-4" />
            </div>
            <input
              type="email"
              placeholder="Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12 w-full px-2 text-sm text-text-primary outline-none"
            />
          </div>

          <div className="relative flex items-center overflow-hidden rounded-2xl border border-border-theme focus-within:border-accent-secondary focus-within:ring-1 focus-within:ring-accent-secondary transition-all">
            <div className="flex pl-4 pr-3 text-text-secondary">
              <Lock className="h-4 w-4" />
            </div>
            <input
              type="password"
              placeholder="Admin password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-12 w-full px-2 text-sm text-text-primary outline-none"
            />
          </div>

          {error && <p className="text-center text-sm font-semibold text-accent-secondary">{error}</p>}

          <button
            type="submit"
            className="h-12 w-full rounded-full bg-accent-primary text-sm font-bold tracking-widest text-text-on-accent transition-all hover:bg-button-hover hover:shadow-lg hover:-translate-y-0.5"
          >
            LOGIN
          </button>
        </form>
      </div>
    </div>
  );
}
