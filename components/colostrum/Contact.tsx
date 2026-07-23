"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";

interface StoreSettings {
  contactEmail: string;
  contactPhone: string;
  address: string;
}

export function Contact() {
  const [settings, setSettings] = useState<StoreSettings | null>(null);

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) setSettings(data);
      })
      .catch(() => {});
  }, []);

  const contactDetails = settings
    ? [
        { icon: Mail, label: "Email", value: settings.contactEmail },
        { icon: Phone, label: "Call / WhatsApp", value: settings.contactPhone },
        { icon: MapPin, label: "Studio", value: settings.address },
      ]
    : [];

  return (
    <section id="contact" className="relative bg-[var(--cp-bg)] px-4 py-12 sm:px-10 sm:py-20 lg:px-20 lg:py-28">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl sm:rounded-[3rem] border border-[var(--cp-secondary)]/10 bg-[var(--cp-primary)]/[0.05] p-6 sm:p-16 shadow-[0_25px_60px_-25px_rgba(129,89,0,0.4)]"
        >
          <div className="mx-auto mb-8 sm:mb-12 max-w-xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-[var(--cp-primary)]">
              Get In Touch
            </p>
            <h2 className="mt-4 font-heading text-4xl font-semibold text-[var(--cp-secondary)] sm:text-5xl">
              Let's Talk Wellness
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_1fr]">
            <form className="flex flex-col gap-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Your name"
                  className="h-12 rounded-xl border border-[var(--cp-secondary)]/15 bg-[var(--cp-bg)] px-4 text-sm text-[var(--cp-secondary)] outline-none transition-colors focus:border-[var(--cp-primary)]"
                />
                <input
                  type="email"
                  placeholder="Your email"
                  className="h-12 rounded-xl border border-[var(--cp-secondary)]/15 bg-[var(--cp-bg)] px-4 text-sm text-[var(--cp-secondary)] outline-none transition-colors focus:border-[var(--cp-primary)]"
                />
              </div>
              <textarea
                rows={4}
                placeholder="Tell us what you need..."
                className="resize-none rounded-xl border border-[var(--cp-secondary)]/15 bg-[var(--cp-bg)] px-4 py-3 text-sm text-[var(--cp-secondary)] outline-none transition-colors focus:border-[var(--cp-primary)]"
              />
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ y: 0 }}
                className="mt-2 flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--cp-primary)] text-xs font-bold uppercase tracking-widest text-[var(--cp-bg)] shadow-[0_10px_28px_-8px_rgba(204,119,34,0.6)]"
              >
                Send Message
                <ArrowRight className="h-3.5 w-3.5" />
              </motion.button>
            </form>

            <div className="flex flex-col gap-4">
              {contactDetails.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 sm:gap-4 rounded-2xl bg-[var(--cp-bg)] p-4 sm:p-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--cp-primary)]/15">
                    <Icon className="h-5 w-5 text-[var(--cp-primary)]" strokeWidth={2} />
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--cp-secondary)]/60">
                      {label}
                    </p>
                    <p className="mt-0.5 font-heading text-sm font-semibold text-[var(--cp-secondary)]">
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
