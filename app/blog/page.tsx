"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Newspaper,
  Lightbulb,
  Clock,
  User,
  ArrowRight,
  Search,
  Sparkles,
  BookOpen,
  CheckCircle2,
  Share2,
  Calendar,
  X
} from "lucide-react";

interface Article {
  id: string;
  title: string;
  excerpt: string;
  category: "Immunity" | "Nutrition" | "Guide" | "Wellness";
  author: string;
  date: string;
  readTime: string;
  image: string;
  content: string[];
}

interface Tip {
  id: string;
  title: string;
  description: string;
  icon: string;
  badge: string;
}

const ARTICLES: Article[] = [
  {
    id: "art-1",
    title: "The Ultimate Guide to Cow Colostrum: First Milk Power for Natural Immunity",
    excerpt: "Discover why cow colostrum (Piyush) is revered as nature's ultimate bio-active superfood packed with IgG antibodies, growth factors, and essential nutrients.",
    category: "Immunity",
    author: "Dr. Rajesh Sharma (Nutrition Expert)",
    date: "26 Jul 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&auto=format&fit=crop&q=80",
    content: [
      "Cow colostrum, often called 'First Milk' or 'Piyush', is the golden nutrient-rich fluid produced by cows immediately after giving birth. It contains 50x higher concentration of immunoglobulins (IgG antibodies) compared to regular milk.",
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
    content: [
      "To maximize the bio-availability of colostrum immunoglobulins, timing and preparation matter.",
      "Recommended Dosage:",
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
    content: [
      "While regular milk provides general calcium and protein, first milk colostrum is a therapeutic bio-active formula.",
      "Colostrum contains high concentrations of Proline-Rich Polypeptides (PRPs) which regulate immune responses, along with natural antimicrobial peptides.",
      "Jay Bhavani Dairy sources exclusively from grass-fed desi cows ensuring 100% unadulterated purity."
    ]
  }
];

const TIPS: Tip[] = [
  {
    id: "tip-1",
    title: "Best Time to Consume Colostrum",
    description: "Take 1 scoop of colostrum powder first thing in the morning on an empty stomach with room temperature water or warm milk for maximum gut absorption.",
    icon: "🌅",
    badge: "Morning Routine"
  },
  {
    id: "tip-2",
    title: "Never Boil Colostrum",
    description: "Bio-active IgG antibodies in colostrum are heat-sensitive. Never boil or mix in boiling hot liquids (above 50°C) to keep immunoglobulins 100% active.",
    icon: "🔥",
    badge: "Temperature Guide"
  },
  {
    id: "tip-3",
    title: "Combine with Honey or Smoothie",
    description: "For children and picky eaters, blend colostrum powder into fresh banana smoothies, yogurt bowls, or mix with 1 tsp of organic honey.",
    icon: "🍌",
    badge: "Delicious Tip"
  },
  {
    id: "tip-4",
    title: "Store in a Cool, Dry Place",
    description: "Keep your colostrum powder container tightly sealed in a cool, dry pantry away from direct sunlight. Refrigeration after opening extends shelf life.",
    icon: "🫙",
    badge: "Storage Advice"
  }
];

export default function BlogPage() {
  const [activeTab, setActiveTab] = useState<"articles" | "tips">("articles");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const categories = ["All", "Immunity", "Nutrition", "Guide"];

  const filteredArticles = ARTICLES.filter((art) => {
    const matchesCategory = selectedCategory === "All" || art.category === selectedCategory;
    const matchesSearch =
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[var(--cp-bg)] pt-20 pb-28 font-sans">
      <div className="mx-auto max-w-5xl px-4">
        
        {/* Page Header */}
        <div className="mb-8 text-center bg-[var(--cp-bg)] p-8 sm:p-10 rounded-3xl shadow-sm border border-[var(--cp-secondary)]/15">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--cp-primary)]/10 text-[var(--cp-primary)] mb-4">
            <BookOpen className="h-7 w-7" />
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[var(--cp-secondary)]">
            Jay Bhavani Dairy Blog & Wellness Hub
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-[var(--cp-secondary)]/75 max-w-xl mx-auto leading-relaxed">
            Discover expert articles, daily health insights, and practical tips on cow colostrum, immunity, and natural nutrition.
          </p>
        </div>

        {/* 2 Main Tabs: Articles & Tips */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <button
            type="button"
            onClick={() => setActiveTab("articles")}
            className={`flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
              activeTab === "articles"
                ? "bg-[var(--cp-primary)] text-white shadow-md scale-105"
                : "bg-[var(--cp-bg)] text-[var(--cp-secondary)] border border-[var(--cp-secondary)]/20 hover:border-[var(--cp-primary)]/40 hover:bg-[var(--cp-primary)]/10"
            }`}
          >
            <Newspaper className="h-4 w-4" /> Articles ({filteredArticles.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("tips")}
            className={`flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
              activeTab === "tips"
                ? "bg-[var(--cp-primary)] text-white shadow-md scale-105"
                : "bg-[var(--cp-bg)] text-[var(--cp-secondary)] border border-[var(--cp-secondary)]/20 hover:border-[var(--cp-primary)]/40 hover:bg-[var(--cp-primary)]/10"
            }`}
          >
            <Lightbulb className="h-4 w-4" /> Daily Tips ({TIPS.length})
          </button>
        </div>

        {/* SECTION 1: ARTICLES */}
        {activeTab === "articles" && (
          <div className="space-y-6 animate-fade-in">
            
            {/* Search & Category Filter */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-[var(--cp-bg)] p-4 rounded-2xl border border-[var(--cp-secondary)]/15 shadow-sm">
              
              {/* Category Pills */}
              <div className="flex items-center gap-2 flex-wrap">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                      selectedCategory === cat
                        ? "bg-[var(--cp-primary)] text-white shadow-sm"
                        : "bg-[var(--cp-secondary)]/10 text-[var(--cp-secondary)] hover:bg-[var(--cp-secondary)]/20"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Search Bar */}
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-[var(--cp-secondary)]/50" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-xl border border-[var(--cp-secondary)]/20 bg-[var(--cp-bg)] pl-9 pr-4 py-2 text-xs text-[var(--cp-secondary)] placeholder-[var(--cp-secondary)]/50 outline-none focus:border-[var(--cp-primary)]"
                />
              </div>

            </div>

            {/* Articles Grid */}
            <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((art) => (
                <Link
                  key={art.id}
                  href={`/blog/${art.id}`}
                  className="group cursor-pointer rounded-2xl sm:rounded-3xl bg-[var(--cp-bg)] border border-[var(--cp-secondary)]/15 overflow-hidden shadow-sm hover:shadow-xl hover:border-[var(--cp-primary)] transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Image */}
                    <div className="relative h-28 sm:h-48 w-full overflow-hidden bg-[var(--cp-secondary)]/10">
                      <img
                        src={art.image}
                        alt={art.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-2 left-2 rounded-full bg-[var(--cp-primary)] px-2 py-0.5 sm:px-3 sm:py-1 text-[9px] sm:text-[10px] font-bold text-white shadow-md">
                        {art.category}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="p-3 sm:p-5">
                      <div className="flex items-center gap-1.5 sm:gap-3 text-[9px] sm:text-[11px] text-[var(--cp-secondary)]/60 mb-1.5 sm:mb-2">
                        <span className="flex items-center gap-0.5"><Calendar className="h-3 w-3 text-[var(--cp-primary)]" /> {art.date}</span>
                        <span>•</span>
                        <span className="flex items-center gap-0.5"><Clock className="h-3 w-3 text-[var(--cp-primary)]" /> {art.readTime}</span>
                      </div>

                      <h3 className="font-heading text-xs sm:text-base font-bold text-[var(--cp-secondary)] group-hover:text-[var(--cp-primary)] transition-colors line-clamp-2 leading-snug">
                        {art.title}
                      </h3>

                      <p className="mt-1 sm:mt-2 text-[10px] sm:text-xs text-[var(--cp-secondary)]/70 line-clamp-2 sm:line-clamp-3 leading-relaxed">
                        {art.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="p-3 pt-0 sm:p-5 sm:pt-0 border-t border-[var(--cp-secondary)]/10 mt-1 sm:mt-2 flex items-center justify-between">
                    <span className="text-[9px] sm:text-[11px] font-semibold text-[var(--cp-secondary)]/60 truncate max-w-[100px] sm:max-w-[150px]">
                      By {art.author}
                    </span>
                    <span className="text-[10px] sm:text-xs font-bold text-[var(--cp-primary)] group-hover:translate-x-1 transition-transform flex items-center gap-0.5">
                      Read <span className="hidden sm:inline">Full Article</span> →
                    </span>
                  </div>
                </Link>
              ))}
            </div>

          </div>
        )}

        {/* SECTION 2: TIPS */}
        {activeTab === "tips" && (
          <div className="space-y-6 animate-fade-in">
            <div className="rounded-2xl sm:rounded-3xl bg-[var(--cp-bg)] p-4 sm:p-8 shadow-sm border border-[var(--cp-secondary)]/15">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 text-[var(--cp-primary)]" />
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-[var(--cp-secondary)]">Daily Colostrum & Wellness Tips</h2>
              </div>
              <p className="text-[11px] sm:text-xs text-[var(--cp-secondary)]/70 mb-4 sm:mb-6">
                Quick, actionable advice to help you get the most out of your daily colostrum routine.
              </p>

              <div className="grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-2">
                {TIPS.map((tip) => (
                  <div
                    key={tip.id}
                    className="rounded-xl sm:rounded-2xl border border-[var(--cp-secondary)]/15 bg-[var(--cp-bg)] p-3 sm:p-5 hover:border-[var(--cp-primary)]/50 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xl sm:text-2xl">{tip.icon}</span>
                        <span className="rounded-full bg-[var(--cp-primary)]/10 px-2 py-0.5 sm:px-3 sm:py-1 text-[8px] sm:text-[10px] font-bold text-[var(--cp-primary)]">
                          {tip.badge}
                        </span>
                      </div>

                      <h3 className="font-heading text-xs sm:text-base font-bold text-[var(--cp-secondary)] mb-1 leading-snug">
                        {tip.title}
                      </h3>

                      <p className="text-[10px] sm:text-xs text-[var(--cp-secondary)]/70 leading-relaxed">
                        {tip.description}
                      </p>
                    </div>

                    <div className="mt-3 pt-2 border-t border-[var(--cp-secondary)]/10 flex items-center justify-between text-[9px] sm:text-[11px] text-[var(--cp-primary)] font-semibold">
                      <span className="flex items-center gap-1">
                        <CheckCircle2 className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-emerald-600" /> <span className="hidden sm:inline">Dairy Expert</span> Verified
                      </span>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        )}

        {/* Article Reader Modal */}
        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl bg-[var(--cp-bg)] p-6 sm:p-8 shadow-2xl border border-[var(--cp-secondary)]/20">
              
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 h-9 w-9 rounded-full bg-[var(--cp-secondary)]/10 text-[var(--cp-secondary)] flex items-center justify-center hover:bg-[var(--cp-secondary)]/20 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-2 mb-3">
                <span className="rounded-full bg-[var(--cp-primary)] px-3 py-0.5 text-[10px] font-bold text-white">
                  {selectedArticle.category}
                </span>
                <span className="text-xs text-[var(--cp-secondary)]/60">• {selectedArticle.readTime}</span>
              </div>

              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[var(--cp-secondary)] mb-4 leading-snug">
                {selectedArticle.title}
              </h2>

              <div className="flex items-center gap-3 text-xs text-[var(--cp-secondary)]/60 pb-4 border-b border-[var(--cp-secondary)]/10 mb-6">
                <span>By <strong className="text-[var(--cp-secondary)]">{selectedArticle.author}</strong></span>
                <span>•</span>
                <span>{selectedArticle.date}</span>
              </div>

              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full h-64 object-cover rounded-2xl mb-6 shadow-sm"
              />

              <div className="space-y-4 text-xs sm:text-sm text-[var(--cp-secondary)]/80 leading-relaxed">
                {selectedArticle.content.map((paragraph, idx) => (
                  <p key={idx} className="font-medium text-[var(--cp-secondary)]">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-8 pt-4 border-t border-[var(--cp-secondary)]/10 flex items-center justify-between">
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="rounded-full bg-[var(--cp-secondary)]/10 px-5 py-2 text-xs font-bold text-[var(--cp-secondary)] hover:bg-[var(--cp-secondary)]/20 transition-colors"
                >
                  Close Article
                </button>

                <Link
                  href="/products"
                  className="rounded-full bg-[var(--cp-primary)] px-6 py-2 text-xs font-bold text-white hover:bg-[var(--cp-secondary)] transition-all flex items-center gap-1.5 shadow-sm"
                >
                  Shop Pure Colostrum Powder →
                </Link>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
