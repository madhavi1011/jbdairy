"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  Share2,
  CheckCircle2,
  Sparkles,
  BookOpen,
  ShoppingBag,
  ChevronRight,
  Newspaper
} from "lucide-react";

interface ArticleData {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  galleryImages: string[];
  content: string[];
}

const ARTICLES_LIST: ArticleData[] = [
  {
    id: "art-1",
    title: "The Ultimate Guide to Cow Colostrum: First Milk Power for Natural Immunity",
    excerpt: "Discover why cow colostrum (Piyush) is revered as nature's ultimate bio-active superfood packed with IgG antibodies, growth factors, and essential nutrients.",
    category: "Immunity",
    author: "Dr. Rajesh Sharma (Nutrition Expert)",
    date: "26 Jul 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&auto=format&fit=crop&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?w=500&auto=format&fit=crop&q=80"
    ],
    content: [
      "Cow colostrum, often called 'First Milk' or 'Piyush', is the golden nutrient-rich fluid produced by cows immediately after giving birth. It contains 50x higher concentration of immunoglobulins (IgG antibodies) compared to regular commercial milk.",
      "Key Health Benefits of Cow Colostrum:",
      "• 1. Strengthens Gut Lining: Natural lactoferrin repairs gut microflora and reduces leaky gut symptoms.",
      "• 2. Boosts Natural Immunity: Bio-active IgG antibodies protect against seasonal viral flu and infections.",
      "• 3. Accelerates Cellular Recovery: Rich in natural growth factors (IGF-1 & IGF-2) for muscle repair and joint strength.",
      "At Jay Bhavani Dairy, we cold-process colostrum under low temperatures to preserve 100% bio-active antibodies without adding any artificial preservatives."
    ]
  },
  {
    id: "art-2",
    title: "How to Take Colostrum Powder Daily: Correct Dosage & Best Time to Consume",
    excerpt: "Learn the exact recommended daily dosage of 100% pure colostrum powder for adults, children, athletes, and seniors for maximum absorption.",
    category: "Guide",
    author: "Jay Bhavani Wellness Team",
    date: "24 Jul 2026",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=800&auto=format&fit=crop&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=80"
    ],
    content: [
      "To maximize the bio-availability of colostrum immunoglobulins, timing and preparation matter.",
      "Recommended Dosage Guidelines:",
      "• Adults & Seniors: 2-3 grams (approx. 1 level scoop) daily on an empty stomach.",
      "• Athletes & Fitness Enthusiasts: 5 grams daily after workout for fast muscle recovery.",
      "• Children (Above 3 years): 1 gram daily mixed in lukewarm milk or honey.",
      "Pro Tip: Always mix colostrum powder in lukewarm or room temperature milk/water. Avoid boiling water, as extreme heat deactivates bio-active IgG proteins."
    ]
  },
  {
    id: "art-3",
    title: "Desi Cow (A2) Colostrum vs Regular Milk: Key Differences Explained",
    excerpt: "Understand the biochemical difference between A2 Gir cow colostrum and commercial milk powder, and why natural first milk is superior.",
    category: "Nutrition",
    author: "Dr. Meera Patel",
    date: "20 Jul 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?w=800&auto=format&fit=crop&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?w=500&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=80"
    ],
    content: [
      "While regular milk provides general calcium and protein, first milk colostrum is a therapeutic bio-active formula.",
      "Colostrum contains high concentrations of Proline-Rich Polypeptides (PRPs) which regulate immune responses, along with natural antimicrobial peptides.",
      "Jay Bhavani Dairy sources exclusively from grass-fed desi cows ensuring 100% unadulterated purity."
    ]
  }
];

export default function BlogDetailsPage() {
  const params = useParams();
  const articleId = params?.id as string;
  const [copied, setCopied] = useState(false);

  const article = ARTICLES_LIST.find((a) => a.id === articleId) || ARTICLES_LIST[0];

  // Related Blogs: Articles excluding current article
  const relatedBlogs = ARTICLES_LIST.filter((a) => a.id !== article.id);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[var(--cp-bg)] pt-4 pb-24 font-sans">
      <div className="mx-auto max-w-4xl px-4">
        
        {/* Top Header */}
        <div className="mb-6 flex items-center justify-between bg-[var(--cp-bg)] px-5 py-4 rounded-2xl shadow-sm border border-[var(--cp-secondary)]/15">
          <Link
            href="/blog"
            className="flex items-center gap-2 text-xs font-bold text-[var(--cp-secondary)] hover:text-[var(--cp-primary)] transition-colors"
          >
            <ArrowLeft className="h-4 w-4 text-[var(--cp-primary)]" /> Back to Blog Hub
          </Link>
          
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 rounded-full bg-[var(--cp-primary)]/10 px-3.5 py-1 text-xs font-bold text-[var(--cp-primary)] hover:bg-[var(--cp-primary)] hover:text-white transition-all"
          >
            <Share2 className="h-3.5 w-3.5" /> {copied ? "Link Copied ✓" : "Share Article"}
          </button>
        </div>

        {/* Article Details Container */}
        <div className="rounded-3xl bg-[var(--cp-bg)] p-6 sm:p-10 shadow-sm border border-[var(--cp-secondary)]/15 mb-10">
          
          {/* Category & Read Time */}
          <div className="flex items-center gap-2.5 mb-4">
            <span className="rounded-full bg-[var(--cp-primary)] px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-sm">
              {article.category}
            </span>
            <span className="text-xs font-semibold text-[var(--cp-secondary)]/60">• {article.readTime}</span>
          </div>

          {/* Title */}
          <h1 className="font-heading text-2xl sm:text-4xl font-bold text-[var(--cp-secondary)] leading-snug mb-4">
            {article.title}
          </h1>

          {/* Author & Date Bar */}
          <div className="flex items-center gap-4 text-xs text-[var(--cp-secondary)]/60 pb-6 border-b border-[var(--cp-secondary)]/10 mb-6">
            <span className="flex items-center gap-1.5 font-bold text-[var(--cp-secondary)]">
              <User className="h-4 w-4 text-[var(--cp-primary)]" /> {article.author}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5 text-[var(--cp-secondary)]/60">
              <Calendar className="h-4 w-4 text-[var(--cp-primary)]" /> {article.date}
            </span>
          </div>

          {/* 1. IMAGES: Featured Main Image */}
          <div className="relative mb-8 overflow-hidden rounded-3xl border border-[var(--cp-secondary)]/15 shadow-md">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-[340px] sm:h-[420px] object-cover"
            />
          </div>

          {/* 2. CONTENT: Rich Article Body Text & Paragraphs */}
          <div className="space-y-5 text-sm text-[var(--cp-secondary)]/80 leading-relaxed font-normal mb-8">
            <p className="text-base font-semibold text-[var(--cp-secondary)] bg-[var(--cp-primary)]/10 p-4 rounded-2xl border border-[var(--cp-primary)]/20 italic">
              "{article.excerpt}"
            </p>

            {article.content.map((para, idx) => (
              <p key={idx} className="text-xs sm:text-sm text-[var(--cp-secondary)] leading-relaxed font-medium">
                {para}
              </p>
            ))}
          </div>

          {/* 1. IMAGES: Additional Image Gallery Showcase */}
          {article.galleryImages.length > 0 && (
            <div className="mb-8 pt-6 border-t border-[var(--cp-secondary)]/10">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)] mb-3 flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-[var(--cp-primary)]" /> Article Photo Gallery
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {article.galleryImages.map((img, i) => (
                  <div key={i} className="h-32 sm:h-40 overflow-hidden rounded-2xl border border-[var(--cp-secondary)]/15 shadow-sm">
                    <img
                      src={img}
                      alt={`Gallery image ${i + 1}`}
                      className="h-full w-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Product Banner Link */}
          <div className="rounded-3xl bg-gradient-to-r from-[#8B5E3C] to-amber-900 p-6 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-200 bg-white/10 px-3 py-1 rounded-full">
                Pure Cow Colostrum Powder
              </span>
              <h4 className="font-heading text-lg font-bold mt-2">Boost Immunity Naturally with 100% Piyush</h4>
              <p className="text-xs text-white/80 mt-1">Cold-processed for maximum IgG immunoglobulins.</p>
            </div>
            <Link
              href="/products"
              className="shrink-0 rounded-full bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#8B5E3C] hover:bg-amber-100 shadow-sm transition-all flex items-center gap-1.5"
            >
              <ShoppingBag className="h-4 w-4" /> Shop Now
            </Link>
          </div>

        </div>

        {/* 3. RELATED BLOGS: Recommended Related Articles */}
        <div className="rounded-3xl bg-white p-6 sm:p-8 shadow-sm border border-gray-200/80">
          <div className="flex items-center gap-2 mb-6 pb-3 border-b border-gray-100">
            <Newspaper className="h-5 w-5 text-[#8B5E3C]" />
            <h3 className="font-heading text-xl font-bold text-gray-900">Related Blogs</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {relatedBlogs.map((rel) => (
              <Link
                key={rel.id}
                href={`/blog/${rel.id}`}
                className="group rounded-2xl border border-gray-200 p-4 hover:border-[#8B5E3C]/40 hover:shadow-md transition-all flex gap-4 bg-gray-50/50"
              >
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-gray-200">
                  <img
                    src={rel.image}
                    alt={rel.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-[#8B5E3C] uppercase tracking-wider block mb-0.5">
                      {rel.category}
                    </span>
                    <h4 className="font-heading text-xs font-bold text-gray-900 line-clamp-2 group-hover:text-[#8B5E3C] transition-colors">
                      {rel.title}
                    </h4>
                  </div>
                  <span className="text-[11px] font-semibold text-[#8B5E3C] flex items-center gap-1 mt-1">
                    Read Story <ChevronRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
}
