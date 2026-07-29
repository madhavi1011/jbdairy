"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Package,
  Truck,
  CreditCard,
  RotateCcw,
  ShieldCheck,
  HelpCircle,
  Sparkles
} from "lucide-react";

type FaqCategory = "orders" | "shipping" | "payment" | "returns" | "warranty";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_DATA: Record<FaqCategory, { title: string; icon: any; items: FaqItem[] }> = {
  orders: {
    title: "Orders",
    icon: Package,
    items: [
      {
        id: "ord-1",
        question: "How do I place an order on Jay Bhavani Dairy?",
        answer: "Simply browse our Products page, select your preferred weight or pack (e.g. 100g, 250g, 500g), click 'Add to Cart', and proceed to Checkout with your delivery address."
      },
      {
        id: "ord-2",
        question: "Can I modify or cancel my order after placing it?",
        answer: "Yes! You can cancel or modify your order within 2 hours of placing it directly from your Account Dashboard or by contacting our 24/7 WhatsApp Support before dispatch."
      },
      {
        id: "ord-3",
        question: "How can I track my live order status?",
        answer: "You can track your order anytime via our 'Track Order' page or by clicking on any order in your Account > Orders tab for real-time BlueDart tracking updates."
      }
    ]
  },
  shipping: {
    title: "Shipping",
    icon: Truck,
    items: [
      {
        id: "shp-1",
        question: "What are the estimated delivery timelines across India?",
        answer: "Metro cities receive delivery within 24-48 hours. Regional locations across Gujarat & India take 2-4 business days via Express Priority Air Delivery."
      },
      {
        id: "shp-2",
        question: "Is shipping free on colostrum orders?",
        answer: "Yes! We offer FREE Express Shipping on all colostrum powder and milk orders across India with zero hidden delivery fees."
      },
      {
        id: "shp-3",
        question: "How is fresh colostrum milk & powder packaged during transit?",
        answer: "Our colostrum products are packed in temperature-controlled, insulated cold-chain packaging to protect bio-active IgG immunoglobulins and freshness during transit."
      }
    ]
  },
  payment: {
    title: "Payment",
    icon: CreditCard,
    items: [
      {
        id: "pay-1",
        question: "What payment methods do you accept?",
        answer: "We accept all major payment modes including UPI (GPay, PhonePe, Paytm), Credit & Debit Cards (Visa, Mastercard, RuPay), Net Banking, and Cash on Delivery (COD)."
      },
      {
        id: "pay-2",
        question: "Is Cash on Delivery (COD) available?",
        answer: "Yes, Cash on Delivery is available across 19,000+ pincodes in India for your convenience."
      },
      {
        id: "pay-3",
        question: "Are online payments 100% safe and encrypted?",
        answer: "Absolutely. All transactions are processed through 256-bit SSL encrypted PCI-DSS compliant Razorpay / PhonePe payment gateways."
      }
    ]
  },
  returns: {
    title: "Returns",
    icon: RotateCcw,
    items: [
      {
        id: "ret-1",
        question: "What is your 7-day return & replacement policy?",
        answer: "We offer a hassle-free 7-day Replacement & Return policy if your item arrives damaged, tampered, or defective."
      },
      {
        id: "ret-2",
        question: "How do I request a return or replacement?",
        answer: "Go to your Orders page, click 'Need Help / Support', or message us on WhatsApp with your Order ID and photo of the item. We will dispatch a replacement immediately."
      },
      {
        id: "ret-3",
        question: "When will I receive my refund for returned items?",
        answer: "Refunds are processed within 24-48 hours of return verification back to your original payment method or UPI bank account."
      }
    ]
  },
  warranty: {
    title: "Warranty",
    icon: ShieldCheck,
    items: [
      {
        id: "war-1",
        question: "Is there a 100% Purity & Quality Guarantee on products?",
        answer: "Yes! Every batch of Jay Bhavani Dairy colostrum is guaranteed 100% pure, unadulterated, and cold-processed from grass-fed desi cows."
      },
      {
        id: "war-2",
        question: "Are your products lab-tested for IgG immunoglobulin levels?",
        answer: "Yes, every batch undergoes strict NABL accredited laboratory testing ensuring high bio-active IgG antibody levels for maximum immunity support."
      },
      {
        id: "war-3",
        question: "What certifications does Jay Bhavani Dairy hold?",
        answer: "Our facilities are FSSAI Certified, ISO 22000 Food Safety Certified, and GMP Compliant."
      }
    ]
  }
};

export function FaqSection() {
  const [activeCategory, setActiveCategory] = useState<FaqCategory>("orders");
  const [openItem, setOpenItem] = useState<string | null>("ord-1");

  const categories: FaqCategory[] = ["orders", "shipping", "payment", "returns", "warranty"];

  const toggleItem = (id: string) => {
    setOpenItem(openItem === id ? null : id);
  };

  return (
    <section id="faq" className="relative bg-[var(--cp-bg)] px-4 py-16 sm:px-8 sm:py-24 lg:px-16 lg:py-28 border-t border-[var(--cp-secondary)]/10">
      <div className="mx-auto max-w-5xl">
        
        {/* Section Title */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-[var(--cp-primary)]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[var(--cp-primary)] mb-3">
            <Sparkles className="h-3.5 w-3.5" /> Frequently Asked Questions
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold text-[var(--cp-secondary)]">
            Got Questions? We Have Answers
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-[var(--cp-secondary)]/70">
            Find everything you need to know about placing orders, shipping, payment modes, returns, and purity guarantees.
          </p>
        </div>

        {/* 5 Category Navigation Tabs */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {categories.map((cat) => {
            const data = FAQ_DATA[cat];
            const Icon = data.icon;
            const isActive = activeCategory === cat;

            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setOpenItem(FAQ_DATA[cat].items[0].id);
                }}
                className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  isActive
                    ? "bg-[var(--cp-primary)] text-[var(--cp-bg)] shadow-md scale-105"
                    : "bg-white text-[var(--cp-secondary)] border border-[var(--cp-secondary)]/10 hover:border-[var(--cp-primary)]/40 hover:bg-[var(--cp-primary)]/5"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{data.title}</span>
              </button>
            );
          })}
        </div>

        {/* FAQ Accordion List */}
        <div className="rounded-3xl border border-[var(--cp-secondary)]/10 bg-white p-6 sm:p-10 shadow-sm">
          <div className="flex items-center gap-2 mb-6 pb-4 border-b border-[var(--cp-secondary)]/10">
            {(() => {
              const CurrentIcon = FAQ_DATA[activeCategory].icon;
              return <CurrentIcon className="h-5 w-5 text-[var(--cp-primary)]" />;
            })()}
            <h3 className="font-heading text-xl font-bold text-[var(--cp-secondary)]">
              {FAQ_DATA[activeCategory].title} FAQs
            </h3>
          </div>

          <div className="space-y-4">
            {FAQ_DATA[activeCategory].items.map((item) => {
              const isOpen = openItem === item.id;

              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? "border-[var(--cp-primary)] bg-[var(--cp-primary)]/[0.03] shadow-sm"
                      : "border-[var(--cp-secondary)]/10 bg-white hover:border-[var(--cp-primary)]/30"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full items-center justify-between p-4 sm:p-5 text-left text-xs sm:text-sm font-bold text-[var(--cp-secondary)] gap-3"
                  >
                    <span>{item.question}</span>
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-transform duration-300 ${
                      isOpen ? "bg-[var(--cp-primary)] text-white rotate-180" : "bg-[var(--cp-secondary)]/5 text-[var(--cp-secondary)]"
                    }`}>
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden px-4 pb-4 sm:px-5 sm:pb-5 pt-0"
                      >
                        <p className="text-xs sm:text-sm text-[var(--cp-secondary)]/80 leading-relaxed pt-2 border-t border-[var(--cp-secondary)]/10">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
