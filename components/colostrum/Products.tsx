"use client";

import { useState, useMemo, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  X,
  ChevronDown,
  Star,
  Check,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  PackageSearch,
  ShoppingBag,
  Eye,
  Heart,
  Sparkles,
  Filter,
} from "lucide-react";
import { useStore } from "@/contexts/StoreContext";
import { CATEGORIES, type Product } from "@/lib/products-data";
import { ProductCard } from "./ProductCard";
import { JarGraphic } from "./JarGraphic";

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Customer Rating" },
  { value: "newest", label: "Newest Arrivals" },
];

export function Products() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { products, addToCart, toggleWishlist, isWishlisted } = useStore();

  const categoryParam = searchParams.get("category");

  // Search & Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [maxPrice, setMaxPrice] = useState<number>(5000);
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "rating" | "newest">("featured");
  const [isSortOpen, setIsSortOpen] = useState(false);

  // Sync category from URL parameter
  useEffect(() => {
    if (categoryParam && CATEGORIES.includes(categoryParam)) {
      setSelectedCategory(categoryParam);
    }
  }, [categoryParam]);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // UI States
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [quickView, setQuickView] = useState<Product | null>(null);

  // Reset to page 1 whenever filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, maxPrice, minRating, sortBy]);

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        // Search Filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchName = product.name.toLowerCase().includes(q);
          const matchDesc = product.description.toLowerCase().includes(q);
          const matchTag = product.tagline?.toLowerCase().includes(q);
          const matchCat = product.category.toLowerCase().includes(q);
          if (!matchName && !matchDesc && !matchTag && !matchCat) return false;
        }
        // Category Filter
        if (selectedCategory !== "All Categories" && product.category !== selectedCategory) {
          return false;
        }
        // Price Filter
        if (product.price > maxPrice) {
          return false;
        }
        // Rating Filter
        if (minRating > 0 && product.rating < minRating) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        if (sortBy === "rating") return b.rating - a.rating;
        if (sortBy === "newest") return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
        // Featured default
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [products, searchQuery, selectedCategory, maxPrice, minRating, sortBy]);

  // Pagination calculations
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage) || 1;
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, currentPage, itemsPerPage]);

  const activeFilterCount =
    (selectedCategory !== "All Categories" ? 1 : 0) +
    (maxPrice < 5000 ? 1 : 0) +
    (minRating > 0 ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All Categories");
    setMaxPrice(5000);
    setMinRating(0);
    setSortBy("featured");
    setCurrentPage(1);
  };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    const gridEl = document.getElementById("product-grid-top");
    if (gridEl) {
      gridEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="products" className="relative bg-[var(--cp-bg)] px-4 pt-20 pb-28 sm:px-8 sm:py-20 lg:px-16 lg:py-24 min-h-screen">
      <div className="mx-auto max-w-7xl" id="product-grid-top">
        
        {/* Header Title */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-6 sm:mb-10 max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[var(--cp-primary)]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[var(--cp-primary)]">
            <Sparkles className="h-3.5 w-3.5" /> Premium Wellness Range
          </span>
          <h1 className="mt-4 font-heading text-4xl font-semibold text-[var(--cp-secondary)] sm:text-5xl lg:text-6xl">
            Explore All Products
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[var(--cp-secondary)]/70 max-w-xl mx-auto">
            100% natural, grass-fed cow colostrum formulations designed for pure immunity, gut health & daily vitality.
          </p>
        </motion.div>

        {/* Top Control Bar: Search & Sort & Mobile Filter Button */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl bg-[var(--cp-primary)]/[0.03] p-4 border border-[var(--cp-secondary)]/10 shadow-sm">
          
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--cp-secondary)]/50" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products by name, benefit..."
              className="w-full rounded-xl bg-white/80 px-10 py-2.5 text-xs sm:text-sm text-[var(--cp-secondary)] placeholder-[var(--cp-secondary)]/40 border border-[var(--cp-secondary)]/15 outline-none transition-all focus:border-[var(--cp-primary)] focus:bg-white focus:ring-2 focus:ring-[var(--cp-primary)]/20"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--cp-secondary)]/40 hover:text-[var(--cp-secondary)]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 justify-between sm:justify-end">
            {/* Mobile Filter Toggle Button */}
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="flex items-center gap-2 rounded-xl bg-[var(--cp-primary)] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--cp-bg)] transition-colors hover:bg-[var(--cp-secondary)] lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>Filters</span>
              {activeFilterCount > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[10px] font-extrabold text-[var(--cp-primary)]">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {/* Custom Theme-Matched Sort Dropdown */}
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline text-xs font-semibold uppercase tracking-wider text-[var(--cp-secondary)]/60">
                Sort by:
              </span>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsSortOpen((prev) => !prev)}
                  className="flex items-center gap-2 rounded-xl bg-white/90 px-3.5 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm font-semibold text-[var(--cp-secondary)] border border-[var(--cp-secondary)]/20 shadow-sm transition-all hover:border-[var(--cp-primary)] hover:bg-white active:scale-95 min-w-[140px] sm:min-w-[160px] justify-between"
                >
                  <span>{SORT_OPTIONS.find((opt) => opt.value === sortBy)?.label}</span>
                  <ChevronDown className={`h-4 w-4 text-[var(--cp-primary)] shrink-0 transition-transform duration-300 ${isSortOpen ? "rotate-180" : ""}`} />
                </button>

                <AnimatePresence>
                  {isSortOpen && (
                    <>
                      {/* Transparent backdrop to close dropdown */}
                      <div className="fixed inset-0 z-30" onClick={() => setIsSortOpen(false)} />
                      
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-0 top-full mt-2 z-40 w-48 sm:w-52 rounded-2xl border border-[var(--cp-primary)]/30 bg-[#FDFBF7] p-1.5 shadow-2xl backdrop-blur-xl"
                      >
                        {SORT_OPTIONS.map((option) => {
                          const isSelected = sortBy === option.value;
                          return (
                            <button
                              key={option.value}
                              type="button"
                              onClick={() => {
                                setSortBy(option.value as any);
                                setIsSortOpen(false);
                              }}
                              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold transition-all ${
                                isSelected
                                  ? "bg-[var(--cp-primary)] text-[var(--cp-bg)] shadow-md"
                                  : "text-[var(--cp-secondary)] hover:bg-[var(--cp-primary)]/10 hover:text-[var(--cp-primary)]"
                              }`}
                            >
                              <span>{option.label}</span>
                              {isSelected && <Check className="h-4 w-4 text-[var(--cp-bg)]" />}
                            </button>
                          );
                        })}
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Active Filters Bar */}
        {activeFilterCount > 0 && (
          <div className="mb-6 flex flex-wrap items-center gap-2">
            <span className="text-xs text-[var(--cp-secondary)]/60 font-medium mr-1">Active Filters:</span>
            
            {selectedCategory !== "All Categories" && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--cp-primary)]/15 px-3 py-1 text-xs font-medium text-[var(--cp-secondary)]">
                Category: {selectedCategory}
                <X className="h-3 w-3 cursor-pointer hover:opacity-70" onClick={() => setSelectedCategory("All Categories")} />
              </span>
            )}

            {maxPrice < 5000 && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--cp-primary)]/15 px-3 py-1 text-xs font-medium text-[var(--cp-secondary)]">
                Max Price: ₹{maxPrice}
                <X className="h-3 w-3 cursor-pointer hover:opacity-70" onClick={() => setMaxPrice(5000)} />
              </span>
            )}

            {minRating > 0 && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--cp-primary)]/15 px-3 py-1 text-xs font-medium text-[var(--cp-secondary)]">
                Rating: {minRating}★ & above
                <X className="h-3 w-3 cursor-pointer hover:opacity-70" onClick={() => setMinRating(0)} />
              </span>
            )}

            {searchQuery && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--cp-primary)]/15 px-3 py-1 text-xs font-medium text-[var(--cp-secondary)]">
                Search: "{searchQuery}"
                <X className="h-3 w-3 cursor-pointer hover:opacity-70" onClick={() => setSearchQuery("")} />
              </span>
            )}

            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-xs font-bold text-[var(--cp-primary)] hover:underline ml-2"
            >
              <RotateCcw className="h-3 w-3" /> Reset All
            </button>
          </div>
        )}

        {/* Main Content Layout: Sidebar + Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block lg:col-span-1">
            <div className="sticky top-28 space-y-6 rounded-3xl border border-[var(--cp-secondary)]/10 bg-[var(--cp-primary)]/[0.03] p-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-[var(--cp-secondary)]/10 pb-4">
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-[var(--cp-primary)]" />
                  <h3 className="font-heading text-lg font-semibold text-[var(--cp-secondary)]">
                    Filter Products
                  </h3>
                </div>
                {activeFilterCount > 0 && (
                  <button
                    onClick={resetFilters}
                    className="text-xs font-medium text-[var(--cp-primary)] hover:underline"
                  >
                    Clear all
                  </button>
                )}
              </div>

              {/* Category Filter */}
              <div>
                <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)]">
                  Category
                </h4>
                <div className="space-y-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition-all ${
                        selectedCategory === cat
                          ? "bg-[var(--cp-primary)] text-[var(--cp-bg)] shadow-sm"
                          : "text-[var(--cp-secondary)]/80 hover:bg-white/60"
                      }`}
                    >
                      <span>{cat}</span>
                      {selectedCategory === cat && <Check className="h-3.5 w-3.5" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="border-t border-[var(--cp-secondary)]/10 pt-5">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)]">
                    Max Price
                  </h4>
                  <span className="font-heading text-sm font-bold text-[var(--cp-primary)]">
                    ₹{maxPrice.toLocaleString("en-IN")}
                  </span>
                </div>
                <input
                  type="range"
                  min={500}
                  max={5000}
                  step={100}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[var(--cp-primary)] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-[var(--cp-secondary)]/50 mt-1">
                  <span>₹500</span>
                  <span>₹5,000</span>
                </div>
              </div>

              {/* Rating Filter */}
              <div className="border-t border-[var(--cp-secondary)]/10 pt-5">
                <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)]">
                  Minimum Rating
                </h4>
                <div className="space-y-1.5">
                  {[0, 4.8, 4.5, 4.0].map((ratingVal) => (
                    <button
                      key={ratingVal}
                      onClick={() => setMinRating(ratingVal)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition-all ${
                        minRating === ratingVal
                          ? "bg-[var(--cp-primary)] text-[var(--cp-bg)] shadow-sm"
                          : "text-[var(--cp-secondary)]/80 hover:bg-white/60"
                      }`}
                    >
                      <div className="flex items-center gap-1">
                        {ratingVal === 0 ? (
                          <span>All Ratings</span>
                        ) : (
                          <>
                            <Star className="h-3.5 w-3.5 fill-current text-amber-500" />
                            <span>{ratingVal}★ & above</span>
                          </>
                        )}
                      </div>
                      {minRating === ratingVal && <Check className="h-3.5 w-3.5" />}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </aside>

          {/* Product Grid Area */}
          <main className="lg:col-span-3">
            {filteredProducts.length === 0 ? (
              <div className="mx-auto flex max-w-md flex-col items-center rounded-3xl border border-[var(--cp-secondary)]/10 bg-[var(--cp-primary)]/[0.03] px-8 py-20 text-center shadow-sm">
                <PackageSearch className="mb-4 h-12 w-12 text-[var(--cp-primary)]/50" strokeWidth={1.5} />
                <h3 className="font-heading text-2xl font-semibold text-[var(--cp-secondary)]">
                  No products found
                </h3>
                <p className="mt-2 text-sm text-[var(--cp-secondary)]/70">
                  Try adjusting your search query or clear your active filters.
                </p>
                <button
                  onClick={resetFilters}
                  className="mt-6 rounded-full bg-[var(--cp-primary)] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--cp-bg)] shadow-md transition-colors hover:bg-[var(--cp-secondary)]"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <>
                {/* Result summary */}
                <div className="mb-4 flex items-center justify-between text-xs text-[var(--cp-secondary)]/70">
                  <span>
                    Showing <strong className="text-[var(--cp-secondary)]">{((currentPage - 1) * itemsPerPage) + 1}</strong>–<strong className="text-[var(--cp-secondary)]">{Math.min(currentPage * itemsPerPage, filteredProducts.length)}</strong> of <strong className="text-[var(--cp-secondary)]">{filteredProducts.length}</strong> products
                  </span>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-2 gap-3 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {paginatedProducts.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      index={index}
                      onQuickView={setQuickView}
                    />
                  ))}
                </div>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                  <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[var(--cp-secondary)]/10 pt-6">
                    <p className="text-xs text-[var(--cp-secondary)]/70">
                      Page <strong className="text-[var(--cp-secondary)]">{currentPage}</strong> of <strong className="text-[var(--cp-secondary)]">{totalPages}</strong>
                    </p>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="flex h-10 px-3.5 items-center justify-center gap-1.5 rounded-xl border border-[var(--cp-secondary)]/15 bg-white text-xs font-semibold text-[var(--cp-secondary)] transition-all hover:bg-[var(--cp-primary)] hover:text-white disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-[var(--cp-secondary)] shadow-sm"
                        aria-label="Previous Page"
                      >
                        <ChevronLeft className="h-4 w-4" />
                        <span>Previous</span>
                      </button>

                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                        <button
                          key={pageNum}
                          onClick={() => handlePageChange(pageNum)}
                          className={`h-10 w-10 rounded-xl text-xs font-bold transition-all ${
                            currentPage === pageNum
                              ? "bg-[var(--cp-primary)] text-[var(--cp-bg)] shadow-md"
                              : "border border-[var(--cp-secondary)]/15 bg-white text-[var(--cp-secondary)] hover:bg-[var(--cp-primary)]/10"
                          }`}
                        >
                          {pageNum}
                        </button>
                      ))}

                      <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="flex h-10 px-3.5 items-center justify-center gap-1.5 rounded-xl border border-[var(--cp-secondary)]/15 bg-white text-xs font-semibold text-[var(--cp-secondary)] transition-all hover:bg-[var(--cp-primary)] hover:text-white disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-[var(--cp-secondary)] shadow-sm"
                        aria-label="Next Page"
                      >
                        <span>Next</span>
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex justify-end bg-black/50 backdrop-blur-sm lg:hidden"
            onClick={() => setIsMobileFilterOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-xs flex-col bg-[var(--cp-bg)] p-6 shadow-2xl overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-[var(--cp-secondary)]/10 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <Filter className="h-5 w-5 text-[var(--cp-primary)]" />
                  <h3 className="font-heading text-xl font-semibold text-[var(--cp-secondary)]">
                    Filters
                  </h3>
                </div>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="rounded-full p-2 text-[var(--cp-secondary)] hover:bg-[var(--cp-primary)]/10"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-6 flex-1">
                {/* Category Filter */}
                <div>
                  <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)]">
                    Category
                  </h4>
                  <div className="space-y-2">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition-all ${
                          selectedCategory === cat
                            ? "bg-[var(--cp-primary)] text-[var(--cp-bg)]"
                            : "text-[var(--cp-secondary)]/80 hover:bg-white/60"
                        }`}
                      >
                        <span>{cat}</span>
                        {selectedCategory === cat && <Check className="h-3.5 w-3.5" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Filter */}
                <div className="border-t border-[var(--cp-secondary)]/10 pt-5">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)]">
                      Max Price
                    </h4>
                    <span className="font-heading text-sm font-bold text-[var(--cp-primary)]">
                      ₹{maxPrice.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={500}
                    max={5000}
                    step={100}
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-[var(--cp-primary)] cursor-pointer"
                  />
                </div>

                {/* Rating Filter */}
                <div className="border-t border-[var(--cp-secondary)]/10 pt-5">
                  <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)]">
                    Rating
                  </h4>
                  <div className="space-y-1.5">
                    {[0, 4.8, 4.5, 4.0].map((ratingVal) => (
                      <button
                        key={ratingVal}
                        onClick={() => setMinRating(ratingVal)}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition-all ${
                          minRating === ratingVal
                            ? "bg-[var(--cp-primary)] text-[var(--cp-bg)]"
                            : "text-[var(--cp-secondary)]/80 hover:bg-white/60"
                        }`}
                      >
                        <div className="flex items-center gap-1">
                          {ratingVal === 0 ? (
                            <span>All Ratings</span>
                          ) : (
                            <>
                              <Star className="h-3.5 w-3.5 fill-current text-amber-500" />
                              <span>{ratingVal}★ & above</span>
                            </>
                          )}
                        </div>
                        {minRating === ratingVal && <Check className="h-3.5 w-3.5" />}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Drawer Actions */}
              <div className="mt-8 border-t border-[var(--cp-secondary)]/10 pt-4 flex gap-3">
                <button
                  onClick={resetFilters}
                  className="flex-1 rounded-xl border border-[var(--cp-secondary)]/20 py-2.5 text-xs font-bold text-[var(--cp-secondary)]"
                >
                  Reset
                </button>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="flex-1 rounded-xl bg-[var(--cp-primary)] py-2.5 text-xs font-bold text-[var(--cp-bg)]"
                >
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick View Modal */}
      <AnimatePresence>
        {quickView && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQuickView(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[var(--cp-secondary)]/40 px-6 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-2xl grid-cols-1 gap-8 rounded-[2rem] bg-[var(--cp-bg)] p-8 shadow-2xl sm:grid-cols-2 sm:p-10"
            >
              <button
                type="button"
                onClick={() => setQuickView(null)}
                aria-label="Close quick view"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--cp-primary)]/10 text-[var(--cp-secondary)]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center justify-center">
                {quickView.image ? (
                  <img
                    src={quickView.image}
                    alt={quickView.name}
                    className="h-56 w-56 rounded-2xl object-cover drop-shadow-xl"
                  />
                ) : (
                  <JarGraphic className="h-56 w-auto drop-shadow-xl" />
                )}
              </div>

              <div className="flex flex-col justify-center">
                {quickView.brand && (
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--cp-primary)]">
                    {quickView.brand}
                  </span>
                )}
                <h3 className="mt-1 font-heading text-2xl font-semibold text-[var(--cp-secondary)]">
                  {quickView.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--cp-secondary)]/70">
                  {quickView.description}
                </p>
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="font-heading text-2xl font-bold text-[var(--cp-secondary)]">
                    ₹{quickView.price.toLocaleString("en-IN")}
                  </span>
                  {quickView.originalPrice && (
                    <span className="text-sm text-[var(--cp-secondary)]/40 line-through">
                      ₹{quickView.originalPrice.toLocaleString("en-IN")}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  disabled={quickView.soldOut}
                  onClick={() => {
                    addToCart(quickView);
                    setQuickView(null);
                  }}
                  className="mt-6 flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--cp-primary)] text-xs font-bold uppercase tracking-widest text-[var(--cp-bg)] disabled:opacity-60"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  {quickView.soldOut ? "Sold Out" : "Add To Cart"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
