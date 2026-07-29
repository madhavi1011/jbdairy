"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Clock,
  Sparkles,
  MessageSquare
} from "lucide-react";

interface StoreSettings {
  contactEmail: string;
  contactPhone: string;
  address: string;
}

export function Contact() {
  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Product Inquiry",
    message: ""
  });

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) setSettings(data);
      })
      .catch(() => {});
  }, []);

  const phoneNum = settings?.contactPhone || "9876543210";
  const emailAddr = settings?.contactEmail || "admin@jaybhavanidairy.com";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: "", email: "", phone: "", subject: "Product Inquiry", message: "" });
    }, 4000);
  };

  return (
    <section id="contact" className="relative bg-[var(--cp-bg)] px-4 pt-20 pb-28 sm:px-8 sm:py-16 lg:px-16 lg:py-20">
      <div className="mx-auto max-w-6xl">
        
        {/* Header Title */}
        <div className="mx-auto mb-6 sm:mb-10 max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-[var(--cp-primary)]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[var(--cp-primary)] mb-3">
            <Sparkles className="h-3.5 w-3.5" /> Contact Jay Bhavani Dairy
          </div>
          <h1 className="font-heading text-3xl sm:text-5xl font-bold text-[var(--cp-secondary)]">
            We'd Love to Hear From You
          </h1>
          <p className="mt-3 text-xs sm:text-sm text-[var(--cp-secondary)]/70">
            Have questions about our 100% pure cow colostrum powder, fresh colostrum milk, or bulk orders? Reach out to us anytime!
          </p>
        </div>

        {/* Main 2-Column Section: Contact Form (Left) & Google Map (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
          
          {/* Left Column: Contact Form */}
          <div className="lg:col-span-6 rounded-[2.5rem] border border-[var(--cp-secondary)]/10 bg-white p-6 sm:p-10 shadow-md">
            <h2 className="font-heading text-2xl font-bold text-[var(--cp-secondary)] flex items-center gap-2 mb-2">
              <Mail className="h-6 w-6 text-[var(--cp-primary)]" /> Send Us A Message
            </h2>
            <p className="text-xs text-[var(--cp-secondary)]/70 mb-6">
              Fill in your details below and our dairy wellness experts will get back to you within 2 hours.
            </p>

            <AnimatePresence>
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mb-6 rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-xs text-emerald-900 flex items-center gap-3 font-semibold"
                >
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                  <span>Thank you! Your message has been sent successfully. Our team will contact you shortly.</span>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)] mb-1">
                  Your Full Name *
                </label>
                <input
                  required
                  type="text"
                  placeholder="Enter your name..."
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl border border-[var(--cp-secondary)]/20 px-4 py-3 text-xs font-semibold text-[var(--cp-secondary)] outline-none focus:border-[var(--cp-primary)]"
                />
              </div>

              {/* Email & Phone Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)] mb-1">
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="name@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl border border-[var(--cp-secondary)]/20 px-4 py-3 text-xs font-semibold text-[var(--cp-secondary)] outline-none focus:border-[var(--cp-primary)]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)] mb-1">
                    Phone / Mobile *
                  </label>
                  <input
                    required
                    type="tel"
                    maxLength={10}
                    placeholder="10-digit mobile..."
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, "") })}
                    className="w-full rounded-xl border border-[var(--cp-secondary)]/20 px-4 py-3 text-xs font-semibold text-[var(--cp-secondary)] outline-none focus:border-[var(--cp-primary)]"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)] mb-1">
                  Subject / Topic
                </label>
                <select
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full rounded-xl border border-[var(--cp-secondary)]/20 px-4 py-3 text-xs font-semibold text-[var(--cp-secondary)] outline-none focus:border-[var(--cp-primary)] bg-white"
                >
                  <option value="Product Inquiry">Product Inquiry (Colostrum Powder / Milk)</option>
                  <option value="Order Support">Order & Delivery Status</option>
                  <option value="Bulk Order">Bulk / Wholesale Inquiry</option>
                  <option value="Feedback">Feedback & Suggestions</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)] mb-1">
                  Your Message *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="How can we help you today?"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full resize-none rounded-xl border border-[var(--cp-secondary)]/20 px-4 py-3 text-xs text-[var(--cp-secondary)] outline-none focus:border-[var(--cp-primary)]"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full h-12 rounded-full bg-[var(--cp-primary)] text-xs font-bold uppercase tracking-widest text-[var(--cp-bg)] shadow-md hover:bg-[var(--cp-secondary)] transition-all flex items-center justify-center gap-2"
              >
                <Send className="h-4 w-4" /> Submit Inquiry
              </button>

            </form>
          </div>

          {/* Right Column: Embedded Google Map */}
          <div className="lg:col-span-6 rounded-[2.5rem] border border-[var(--cp-secondary)]/10 bg-white p-6 sm:p-8 shadow-md flex flex-col justify-between h-full min-h-[500px]">
            <div>
              <h2 className="font-heading text-2xl font-bold text-[var(--cp-secondary)] flex items-center gap-2 mb-2">
                <MapPin className="h-6 w-6 text-[var(--cp-primary)]" /> Find Us On Google Map
              </h2>
              <p className="text-xs text-[var(--cp-secondary)]/70 mb-5">
                Visit Jay Bhavani Dairy headquarters in Gujarat, India.
              </p>
            </div>

            {/* Embedded Google Map iframe */}
            <div className="w-full flex-1 min-h-[360px] rounded-2xl overflow-hidden border border-[var(--cp-secondary)]/15 shadow-inner">
              <iframe
                title="Jay Bhavani Dairy Google Map Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d118835.4851239857!2d72.07223631853488!3d21.76451636279441!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395f5081abb84e29%3A0xf6031f0cf0a63ef0!2sBhavnagar%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "360px" }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="mt-4 pt-4 border-t border-[var(--cp-secondary)]/10 flex items-center justify-between text-xs text-[var(--cp-secondary)]/70">
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[var(--cp-primary)]" /> Mon - Sat: 8:00 AM - 8:00 PM
              </span>
              <span className="font-bold text-[var(--cp-primary)]">Surat, Gujarat</span>
            </div>
          </div>

        </div>

        {/* 4 Ultra-Compact Contact Cards Grid: Phone, Email, WhatsApp, Office Address (PLACED UNDERNEATH FORM & MAP) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          
          {/* 1. Phone Card */}
          <a
            href={`tel:${phoneNum.replace(/\D/g, "")}`}
            className="group rounded-2xl border border-[var(--cp-secondary)]/10 bg-white p-3.5 shadow-sm hover:shadow-md hover:border-[var(--cp-primary)]/40 transition-all flex items-center gap-3"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--cp-primary)]/15 text-[var(--cp-primary)] group-hover:bg-[var(--cp-primary)] group-hover:text-[var(--cp-bg)] transition-colors">
              <Phone className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[9px] font-bold uppercase tracking-wider text-[var(--cp-secondary)]/60">Phone Support</p>
              <h3 className="font-heading text-xs font-bold text-[var(--cp-secondary)] truncate group-hover:text-[var(--cp-primary)] transition-colors">
                {phoneNum}
              </h3>
              <span className="text-[10px] font-semibold text-[var(--cp-primary)] group-hover:underline block">
                Call Now →
              </span>
            </div>
          </a>

          {/* 2. Email Card */}
          <a
            href={`mailto:${emailAddr}`}
            className="group rounded-2xl border border-[var(--cp-secondary)]/10 bg-white p-3.5 shadow-sm hover:shadow-md hover:border-[var(--cp-primary)]/40 transition-all flex items-center gap-3"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--cp-primary)]/15 text-[var(--cp-primary)] group-hover:bg-[var(--cp-primary)] group-hover:text-[var(--cp-bg)] transition-colors">
              <Mail className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[9px] font-bold uppercase tracking-wider text-[var(--cp-secondary)]/60">Email Support</p>
              <h3 className="font-heading text-xs font-bold text-[var(--cp-secondary)] truncate group-hover:text-[var(--cp-primary)] transition-colors">
                {emailAddr}
              </h3>
              <span className="text-[10px] font-semibold text-[var(--cp-primary)] group-hover:underline block">
                Send Email →
              </span>
            </div>
          </a>

          {/* 3. WhatsApp Card */}
          <a
            href={`https://wa.me/${phoneNum.replace(/\D/g, "")}?text=Hi%20Jay%20Bhavani%20Dairy,%20I%20have%20an%20inquiry.`}
            target="_blank"
            rel="noreferrer"
            className="group rounded-2xl border border-[var(--cp-secondary)]/10 bg-white p-3.5 shadow-sm hover:shadow-md hover:border-[var(--cp-primary)]/40 transition-all flex items-center gap-3"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--cp-primary)]/15 text-[var(--cp-primary)] group-hover:bg-[var(--cp-primary)] group-hover:text-[var(--cp-bg)] transition-colors">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.461c-1.926 0-3.708-.513-5.247-1.408l-.376-.219-3.901 1.023 1.041-3.803-.243-.386c-.982-1.562-1.502-3.376-1.502-5.234 0-5.32 4.329-9.65 9.649-9.65 2.58 0 5.006 1.006 6.83 2.83 1.823 1.824 2.828 4.25 2.828 6.83 0 5.322-4.329 9.65-9.649 9.65m0-21.364c-6.449 0-11.699 5.25-11.699 11.713 0 2.064.537 4.084 1.558 5.86l-1.658 6.059 6.2-1.626c1.714.935 3.652 1.428 5.6 1.428 6.449 0 11.699-5.25 11.699-11.714 0-3.13-1.219-6.074-3.432-8.287-2.213-2.213-5.158-3.433-8.287-3.433" />
              </svg>
            </div>
            <div className="min-w-0">
              <p className="text-[9px] font-bold uppercase tracking-wider text-[var(--cp-secondary)]/60">WhatsApp Chat</p>
              <h3 className="font-heading text-xs font-bold text-[var(--cp-secondary)] truncate group-hover:text-[var(--cp-primary)] transition-colors">
                Instant Chat 24/7
              </h3>
              <span className="text-[10px] font-semibold text-[var(--cp-primary)] group-hover:underline block">
                Start WhatsApp →
              </span>
            </div>
          </a>

          {/* 4. Head Office Address Card */}
          <div className="rounded-2xl border border-[var(--cp-secondary)]/10 bg-white p-3.5 shadow-sm flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--cp-primary)]/15 text-[var(--cp-primary)]">
              <MapPin className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[9px] font-bold uppercase tracking-wider text-[var(--cp-secondary)]/60">Dairy Headquarters</p>
              <h3 className="font-heading text-xs font-bold text-[var(--cp-secondary)] truncate">
                Surat, Gujarat, India
              </h3>
              <span className="text-[10px] font-semibold text-[var(--cp-primary)] block">
                Gujarat, India 🇮🇳
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
