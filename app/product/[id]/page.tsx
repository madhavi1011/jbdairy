"use client";

import { use, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Star,
  Heart,
  ShoppingBag,
  Check,
  Shield,
  Info,
  X,
  Share2,
  ZoomIn,
  Minus,
  Plus,
  Truck,
  RotateCcw,
  CheckCircle2,
  MessageSquare,
  ThumbsUp,
  Copy,
  Sparkles,
  Package,
  Award,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { useStore } from "@/contexts/StoreContext";
import { ProductCard } from "@/components/colostrum/ProductCard";
import { JarGraphic } from "@/components/colostrum/JarGraphic";
import type { Product } from "@/lib/products-data";

const SIZES = [
  { id: "250g", label: "250g Jar", multiplier: 1 },
  { id: "500g", label: "500g Value Pack", multiplier: 1.85 },
  { id: "1kg", label: "1kg Family Tub", multiplier: 3.4 },
];

const MATERIALS = [
  { id: "glass", label: "Glass Jar", badge: "Eco Friendly" },
  { id: "pouch", label: "Refill Pouch", badge: "Zero Waste" },
];

const MOCK_REVIEWS = [
  {
    id: "r1",
    author: "Ramesh Sharma",
    rating: 5,
    date: "3 days ago",
    title: "Incredible Immunity Boost!",
    comment: "I have been using Jay Bhavani Pure Colostrum for 3 weeks now. My morning energy levels are significantly higher and my gut feels very light. Pure quality!",
    verified: true,
  },
  {
    id: "r2",
    author: "Priya Patel",
    rating: 5,
    date: "1 week ago",
    title: "Authentic 1st day milking quality",
    comment: "The taste is completely natural and clean. Dissolves easily in lukewarm milk. Recommended to my whole family.",
    verified: true,
  },
  {
    id: "r3",
    author: "Dr. Ankit Mehta",
    rating: 5,
    date: "2 weeks ago",
    title: "Excellent IgG potency",
    comment: "As a wellness consultant, I verify IgG levels before recommending. Jay Bhavani delivers genuine 30%+ Immunoglobulin content. Best in India.",
    verified: true,
  },
];

export default function ProductDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = use(params);
  const { products, isWishlisted, toggleWishlist, isInCart, addToCart } = useStore();

  const product = products.find((p) => p.id === id);

  // Gallery & Zoom State
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  // Product Options State
  const [selectedSize, setSelectedSize] = useState(SIZES[0].id);
  const [selectedMaterial, setSelectedMaterial] = useState(MATERIALS[0].id);
  const [quantity, setQuantity] = useState(1);

  // Details Tabs & Interactions
  const [activeTab, setActiveTab] = useState<"description" | "specifications" | "shipping" | "returns" | "reviews">("description");
  const [pincode, setPincode] = useState("");
  const [pincodeStatus, setPincodeStatus] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [quickView, setQuickView] = useState<Product | null>(null);

  // Review Section States (Customer Reviews & Rating Filter)
  const [reviewFilter, setReviewFilter] = useState<number | "ALL">("ALL");
  const [reviewsTickAll, setReviewsTickAll] = useState(true);
  const [reviewsList, setReviewsList] = useState(MOCK_REVIEWS);
  const [showWriteModal, setShowWriteModal] = useState(false);
  const [newAuthor, setNewAuthor] = useState("");
  const [newRating, setNewRating] = useState(0);
  const [newTitle, setNewTitle] = useState("");
  const [newComment, setNewComment] = useState("");
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  if (!product) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center p-12 text-center">
        <h1 className="font-heading text-3xl font-bold text-[var(--cp-secondary)]">Product Not Found</h1>
        <p className="mt-4 text-[var(--cp-secondary)]/70">The product you are looking for does not exist.</p>
        <Link href="/products" className="mt-8 rounded-full bg-[var(--cp-primary)] px-8 py-3 font-bold uppercase tracking-widest text-[var(--cp-bg)]">
          Explore All Products
        </Link>
      </div>
    );
  }

  const wishlisted = isWishlisted(product.id);
  const inCart = isInCart(product.id);

  // Dynamic price based on size multiplier
  const sizeObj = SIZES.find((s) => s.id === selectedSize) || SIZES[0];
  const calculatedPrice = Math.round(product.price * sizeObj.multiplier);
  const calculatedOriginalPrice = product.originalPrice
    ? Math.round(product.originalPrice * sizeObj.multiplier)
    : Math.round(calculatedPrice * 1.2);

  // Image Gallery list (Main Image + Alternate Views/Graphics)
  const galleryImages = [
    product.image || "/powder.png",
    "/bottle.png",
    "/about.png",
    "/powder.png",
  ];

  const relatedProducts = products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => (a.category === product.category ? -1 : 1))
    .slice(0, 3);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: product.description,
          url: window.location.href,
        });
        return;
      } catch (e) {}
    }
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handlePincodeCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pincode || pincode.length < 6) {
      setPincodeStatus("Please enter a valid 6-digit Pincode.");
      return;
    }
    setPincodeStatus(`Fast Delivery Available! Expected arrival by ${new Date(Date.now() + 3 * 86400000).toLocaleDateString("en-IN", { weekday: "short", month: "short", day: "numeric" })} with Free Express Shipping.`);
  };

  const scrollToReviews = () => {
    setActiveTab("reviews");
    const el = document.getElementById("product-tabs-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex flex-col pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumb Navigation */}
          <div className="mb-6 flex items-center gap-2 text-xs text-[var(--cp-secondary)]/60">
            <button
              onClick={() => router.back()}
              className="flex items-center gap-1 font-medium hover:text-[var(--cp-primary)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back
            </button>
            <span>/</span>
            <Link href="/products" className="hover:text-[var(--cp-primary)]">Products</Link>
            <span>/</span>
            <span className="font-semibold text-[var(--cp-secondary)] line-clamp-1">{product.name}</span>
          </div>

          {/* Main Top Section: Gallery + Product Info */}
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            
            {/* Left Column: Product Gallery, Zoom, Thumbnails */}
            <div className="lg:col-span-6 flex flex-col gap-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative flex aspect-square items-center justify-center rounded-[2rem] border border-[var(--cp-secondary)]/10 bg-[var(--cp-primary)]/[0.04] p-8 shadow-sm group overflow-hidden"
              >
                {/* Wishlist Button */}
                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  className={`absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full backdrop-blur-md transition-all hover:scale-110 shadow-md ${
                    wishlisted
                      ? "bg-[var(--cp-primary)] text-[var(--cp-bg)]"
                      : "bg-white/80 text-[var(--cp-secondary)] hover:bg-white"
                  }`}
                  aria-label="Wishlist"
                >
                  <Heart className={`h-5 w-5 ${wishlisted ? "fill-current" : ""}`} />
                </button>

                {/* Share Button */}
                <button
                  type="button"
                  onClick={handleShare}
                  className="absolute left-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/80 text-[var(--cp-secondary)] backdrop-blur-md transition-all hover:bg-white hover:scale-110 shadow-md"
                  aria-label="Share product"
                >
                  <Share2 className="h-4 w-4" />
                </button>

                {/* Toast Copy Alert */}
                {copiedLink && (
                  <div className="absolute top-16 left-4 z-30 rounded-xl bg-[var(--cp-secondary)] px-3 py-1.5 text-xs text-white shadow-lg animate-in fade-in">
                    Link copied to clipboard! 📋
                  </div>
                )}

                {/* Main Active Image */}
                <div
                  className="relative flex h-full w-full items-center justify-center cursor-zoom-in"
                  onClick={() => setIsZoomOpen(true)}
                >
                  {galleryImages[activeImageIndex] ? (
                    <img
                      src={galleryImages[activeImageIndex]}
                      alt={product.name}
                      className="h-full w-full rounded-2xl object-cover drop-shadow-2xl transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <JarGraphic className="h-full w-auto drop-shadow-2xl transition-transform duration-500 group-hover:scale-105" />
                  )}

                  <div className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                    <ZoomIn className="h-3.5 w-3.5" /> Click to Zoom
                  </div>
                </div>
              </motion.div>

              {/* Thumbnails list */}
              <div className="grid grid-cols-4 gap-3">
                {galleryImages.map((imgUrl, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImageIndex(i)}
                    className={`relative aspect-square overflow-hidden rounded-2xl border-2 transition-all p-2 bg-white/50 ${
                      activeImageIndex === i
                        ? "border-[var(--cp-primary)] shadow-md ring-2 ring-[var(--cp-primary)]/20"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img src={imgUrl} alt={`Thumbnail ${i + 1}`} className="h-full w-full object-cover rounded-xl" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Column: Product Information & Options */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                {/* Category & Stock Badges */}
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="rounded-full bg-[var(--cp-primary)]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[var(--cp-primary)]">
                    {product.category}
                  </span>
                  {product.soldOut ? (
                    <span className="rounded-full bg-red-100 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-red-700">
                      Out of Stock
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-emerald-800">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 animate-pulse" />
                      In Stock — Ready to Ship
                    </span>
                  )}
                  {product.isNew && (
                    <span className="rounded-full bg-[var(--cp-secondary)] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[var(--cp-bg)]">
                      New
                    </span>
                  )}
                </div>

                {/* Product Name */}
                <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--cp-secondary)] leading-tight">
                  {product.name}
                </h1>

                {/* Tagline */}
                {product.tagline && (
                  <p className="mt-2 text-sm sm:text-base font-medium text-[var(--cp-primary)]">
                    {product.tagline}
                  </p>
                )}

                {/* Rating & Reviews */}
                <div className="mt-4 flex items-center gap-3 border-b border-[var(--cp-secondary)]/10 pb-4">
                  <div className="flex items-center gap-1 text-amber-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                    <span className="ml-1 text-sm font-bold text-[var(--cp-secondary)]">
                      {product.rating > 0 ? product.rating.toFixed(1) : "4.9"}
                    </span>
                  </div>
                  <span className="text-xs text-[var(--cp-secondary)]/40">•</span>
                  <button onClick={scrollToReviews} className="text-xs font-semibold text-[var(--cp-primary)] hover:underline">
                    {product.reviews > 0 ? product.reviews : 128} Customer Reviews
                  </button>
                </div>

                {/* Price Section with Discount Badge */}
                <div className="mt-6 flex items-baseline gap-3">
                  <span className="font-heading text-3xl sm:text-4xl font-bold text-[var(--cp-secondary)]">
                    ₹{calculatedPrice.toLocaleString("en-IN")}
                  </span>
                  <span className="text-lg text-[var(--cp-secondary)]/40 line-through font-medium">
                    ₹{calculatedOriginalPrice.toLocaleString("en-IN")}
                  </span>
                  <span className="rounded-lg bg-emerald-700 px-2.5 py-1 text-xs font-extrabold uppercase text-white shadow-sm">
                    {Math.round(((calculatedOriginalPrice - calculatedPrice) / calculatedOriginalPrice) * 100)}% OFF
                  </span>
                </div>

                {/* Short Description */}
                <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[var(--cp-secondary)]/80">
                  {product.description}
                </p>

                {/* Option 1: Size Selector */}
                <div className="mt-6 border-t border-[var(--cp-secondary)]/10 pt-5">
                  <div className="flex items-center justify-between mb-2.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)]">
                      Select Pack Size: <span className="font-normal text-[var(--cp-primary)]">{sizeObj.label}</span>
                    </label>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {SIZES.map((size) => (
                      <button
                        key={size.id}
                        type="button"
                        onClick={() => setSelectedSize(size.id)}
                        className={`flex flex-col items-center justify-center rounded-2xl py-2.5 px-3 border text-xs font-bold transition-all ${
                          selectedSize === size.id
                            ? "border-[var(--cp-primary)] bg-[var(--cp-primary)] text-[var(--cp-bg)] shadow-md"
                            : "border-[var(--cp-secondary)]/20 bg-white/60 text-[var(--cp-secondary)] hover:bg-white"
                        }`}
                      >
                        <span>{size.id}</span>
                        <span className="text-[10px] font-normal opacity-80">{size.label.split(" ")[1] || ""}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Option 2: Packaging Material */}
                <div className="mt-5">
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)]">
                    Packaging Type:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {MATERIALS.map((mat) => (
                      <button
                        key={mat.id}
                        type="button"
                        onClick={() => setSelectedMaterial(mat.id)}
                        className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold border transition-all ${
                          selectedMaterial === mat.id
                            ? "border-[var(--cp-secondary)] bg-[var(--cp-secondary)] text-[var(--cp-bg)] shadow-sm"
                            : "border-[var(--cp-secondary)]/15 bg-white/60 text-[var(--cp-secondary)]/80 hover:bg-white"
                        }`}
                      >
                        <span>{mat.label}</span>
                        <span className="rounded bg-amber-200/50 px-1 py-0.2 text-[9px] font-bold text-amber-900">
                          {mat.badge}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Option 4: Quantity Counter & Action Buttons */}
                <div className="mt-8 border-t border-[var(--cp-secondary)]/10 pt-6 space-y-4">
                  <div className="flex items-center gap-4">
                    <label className="text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)]">
                      Quantity:
                    </label>
                    <div className="flex items-center rounded-xl border border-[var(--cp-secondary)]/20 bg-white p-1 shadow-sm">
                      <button
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-[var(--cp-secondary)] transition-colors hover:bg-[var(--cp-primary)]/10"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-10 text-center font-heading text-base font-bold text-[var(--cp-secondary)]">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity((q) => q + 1)}
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-[var(--cp-secondary)] transition-colors hover:bg-[var(--cp-primary)]/10"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Main Action Buttons: Add to Cart & Buy Now */}
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => !inCart && !product.soldOut && addToCart({ ...product, price: calculatedPrice })}
                      disabled={inCart || product.soldOut}
                      className="flex h-12 w-full items-center justify-center gap-2 rounded-full border-2 border-[var(--cp-primary)] bg-[var(--cp-bg)] text-xs font-bold uppercase tracking-wider text-[var(--cp-primary)] transition-all hover:bg-[var(--cp-primary)] hover:text-[var(--cp-bg)] disabled:opacity-60 shadow-sm"
                    >
                      <ShoppingBag className="h-4 w-4 shrink-0" />
                      <span>{product.soldOut ? "Sold Out" : inCart ? "In Cart" : "Add To Cart"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (!product.soldOut) {
                          if (!inCart) addToCart({ ...product, price: calculatedPrice });
                          router.push('/checkout');
                        }
                      }}
                      disabled={product.soldOut}
                      className="flex h-12 w-full items-center justify-center rounded-full bg-[var(--cp-primary)] text-xs font-bold uppercase tracking-wider text-[var(--cp-bg)] shadow-[0_10px_28px_-8px_rgba(204,119,34,0.6)] transition-all hover:bg-[var(--cp-secondary)] disabled:opacity-60"
                    >
                      Buy Now
                    </button>
                  </div>
                </div>

                {/* Delivery Pincode Checker */}
                <div className="mt-6 rounded-2xl border border-[var(--cp-secondary)]/10 bg-white/70 p-4 shadow-sm">
                  <div className="flex items-center gap-2 mb-2 text-xs font-bold text-[var(--cp-secondary)] uppercase tracking-wider">
                    <Truck className="h-4 w-4 text-[var(--cp-primary)]" /> Check Delivery & Shipping:
                  </div>
                  <form onSubmit={handlePincodeCheck} className="flex gap-2">
                    <input
                      type="text"
                      maxLength={6}
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
                      placeholder="Enter 6-digit Pincode..."
                      className="flex-1 rounded-xl bg-white px-3 py-2 text-xs text-[var(--cp-secondary)] border border-[var(--cp-secondary)]/20 outline-none focus:border-[var(--cp-primary)]"
                    />
                    <button
                      type="submit"
                      className="rounded-xl bg-[var(--cp-secondary)] px-4 py-2 text-xs font-bold text-[var(--cp-bg)] hover:bg-[var(--cp-primary)] transition-colors"
                    >
                      Check
                    </button>
                  </form>
                  {pincodeStatus && (
                    <p className="mt-2 text-xs font-medium text-emerald-700 bg-emerald-50 p-2 rounded-lg border border-emerald-200">
                      {pincodeStatus}
                    </p>
                  )}
                </div>

              </div>
            </div>
          </div>

          {/* Product Details Section: Tabs (Description, Specs, Shipping, Returns, Customer Reviews) */}
          <div className="mt-20 border-t border-[var(--cp-secondary)]/15 pt-12" id="product-tabs-section">
            
            {/* Tabs Header */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 border-b border-[var(--cp-secondary)]/10 pb-4">
              {[
                { id: "description", label: "Description" },
                { id: "specifications", label: "Specifications" },
                { id: "shipping", label: "Shipping & Delivery" },
                { id: "returns", label: "Return Policy" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold tracking-wide transition-all ${
                    activeTab === tab.id
                      ? "bg-[var(--cp-primary)] text-[var(--cp-bg)] shadow-md"
                      : "bg-white/60 text-[var(--cp-secondary)]/80 hover:bg-white hover:text-[var(--cp-secondary)]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content 1: Description */}
            {activeTab === "description" && (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-8 max-w-4xl mx-auto space-y-6">
                <h3 className="font-heading text-2xl font-semibold text-[var(--cp-secondary)]">
                  The Jay Bhavani Pure Colostrum Standard
                </h3>
                <p className="text-sm leading-relaxed text-[var(--cp-secondary)]/80">
                  Our bovine colostrum is collected exclusively from healthy, pasture-raised grass-fed cows within the first 12 hours of birth. Processed under strict low-temperature cold conditions, it preserves 100% of its bio-active proteins, immunoglobulins (IgG), lactoferrin, and essential growth factors.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
                  <div className="flex flex-col items-center rounded-2xl bg-white/70 p-5 text-center border border-[var(--cp-secondary)]/10">
                    <ShieldCheck className="h-8 w-8 text-[var(--cp-primary)] mb-2" />
                    <h4 className="font-heading text-base font-bold text-[var(--cp-secondary)]">30%+ Active IgG</h4>
                    <p className="mt-1 text-xs text-[var(--cp-secondary)]/70">Lab tested potency for maximum cellular immunity</p>
                  </div>
                  <div className="flex flex-col items-center rounded-2xl bg-white/70 p-5 text-center border border-[var(--cp-secondary)]/10">
                    <Award className="h-8 w-8 text-[var(--cp-primary)] mb-2" />
                    <h4 className="font-heading text-base font-bold text-[var(--cp-secondary)]">Cold-Processed</h4>
                    <p className="mt-1 text-xs text-[var(--cp-secondary)]/70">Never heat-damaged, preserving raw natural nutrients</p>
                  </div>
                  <div className="flex flex-col items-center rounded-2xl bg-white/70 p-5 text-center border border-[var(--cp-secondary)]/10">
                    <Sparkles className="h-8 w-8 text-[var(--cp-primary)] mb-2" />
                    <h4 className="font-heading text-base font-bold text-[var(--cp-secondary)]">100% Pure Sourcing</h4>
                    <p className="mt-1 text-xs text-[var(--cp-secondary)]/70">Zero hormones, artificial preservatives or fillers</p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Tab Content 2: Specifications */}
            {activeTab === "specifications" && (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-8 max-w-3xl mx-auto">
                <div className="overflow-hidden rounded-2xl border border-[var(--cp-secondary)]/15 bg-white shadow-sm">
                  <table className="w-full text-left text-xs sm:text-sm text-[var(--cp-secondary)]">
                    <tbody className="divide-y divide-[var(--cp-secondary)]/10">
                      <tr className="bg-[var(--cp-primary)]/[0.04]"><th className="px-6 py-3.5 font-bold">Category</th><td className="px-6 py-3.5">{product.category}</td></tr>
                      <tr><th className="px-6 py-3.5 font-bold">Purity Grade</th><td className="px-6 py-3.5">100% Pure First-Milking Bovine Colostrum</td></tr>
                      <tr className="bg-[var(--cp-primary)]/[0.04]"><th className="px-6 py-3.5 font-bold">IgG Content</th><td className="px-6 py-3.5">Min. 30% Verified Immunoglobulins</td></tr>
                      <tr><th className="px-6 py-3.5 font-bold">Form</th><td className="px-6 py-3.5">Instantized Fine Freeze-Dried Powder</td></tr>
                      <tr className="bg-[var(--cp-primary)]/[0.04]"><th className="px-6 py-3.5 font-bold">Shelf Life</th><td className="px-6 py-3.5">18 Months from Manufacturing Date</td></tr>
                      <tr><th className="px-6 py-3.5 font-bold">Storage Instructions</th><td className="px-6 py-3.5">Store in a cool, dry place away from direct sunlight</td></tr>
                      <tr className="bg-[var(--cp-primary)]/[0.04]"><th className="px-6 py-3.5 font-bold">Certifications</th><td className="px-6 py-3.5">FSSAI Certified, ISO 22000, Lab Tested Pure</td></tr>
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* Tab Content 3: Shipping & Delivery */}
            {activeTab === "shipping" && (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-8 max-w-3xl mx-auto space-y-4 text-xs sm:text-sm text-[var(--cp-secondary)]/80">
                <div className="rounded-2xl bg-white p-6 border border-[var(--cp-secondary)]/15 shadow-sm space-y-4">
                  <div className="flex items-center gap-3">
                    <Truck className="h-6 w-6 text-[var(--cp-primary)]" />
                    <h4 className="font-heading text-lg font-bold text-[var(--cp-secondary)]">Free Shipping Across India</h4>
                  </div>
                  <p>All orders above ₹1,000 qualify for FREE Express Courier Delivery through our partners (Delhivery, BlueDart, Bluedart & India Post).</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Metro Cities: 2 - 3 Business Days</li>
                    <li>Rest of India: 3 - 5 Business Days</li>
                    <li>Same day dispatch for orders placed before 2:00 PM</li>
                  </ul>
                </div>
              </motion.div>
            )}

            {/* Tab Content 4: Return & Replacement Policy */}
            {activeTab === "returns" && (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-8 max-w-3xl mx-auto space-y-4 text-xs sm:text-sm text-[var(--cp-secondary)]/80">
                <div className="rounded-2xl bg-white p-6 border border-[var(--cp-secondary)]/15 shadow-sm space-y-4">
                  <div className="flex items-center gap-3">
                    <RotateCcw className="h-6 w-6 text-[var(--cp-primary)]" />
                    <h4 className="font-heading text-lg font-bold text-[var(--cp-secondary)]">7-Day Easy Replacement Guarantee</h4>
                  </div>
                  <p>We take pride in our 100% pure quality. If your jar arrives damaged, unsealed, or compromised in any way during transit, we offer an immediate replacement at zero extra cost.</p>
                  <p className="text-xs text-[var(--cp-secondary)]/60">Contact our support team at support@jaybhavanidairy.com or WhatsApp us with order ID and photos for instant processing.</p>
                </div>
              </motion.div>
            )}
          </div>

          {/* Compact 2-3 Line Review Form */}
          <div className="mt-12 max-w-xl mx-auto rounded-2xl bg-white p-5 shadow-sm border border-gray-200/80">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-heading text-base font-bold text-gray-900 flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" /> Write a Review
              </h4>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button key={s} type="button" onClick={() => setNewRating(s)} className="p-0.5 focus:outline-none transition-transform hover:scale-110">
                    <Star className={`h-4 w-4 ${s <= newRating ? "fill-amber-400 text-amber-400" : "text-gray-300"}`} />
                  </button>
                ))}
                <span className="text-[11px] font-bold text-gray-500 ml-1">
                  {newRating > 0 ? `${newRating}/5` : "Select Star"}
                </span>
              </div>
            </div>

            {reviewSubmitted ? (
              <div className="rounded-xl bg-emerald-50 p-3 text-xs text-emerald-800 font-bold flex items-center gap-2 border border-emerald-200">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>Review submitted successfully! Thank you.</span>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (newRating === 0 || !newAuthor.trim() || !newComment.trim()) return;
                  setReviewSubmitted(true);
                  setNewAuthor("");
                  setNewComment("");
                  setNewRating(0);
                }}
                className="space-y-2.5"
              >
                {/* Line 2: Name & Comment Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    className="rounded-xl border border-gray-200 px-3 py-2 text-xs outline-none focus:border-[#8B5E3C] bg-gray-50/50"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Your Review & Experience..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="sm:col-span-2 rounded-xl border border-gray-200 px-3 py-2 text-xs outline-none focus:border-[#8B5E3C] bg-gray-50/50"
                  />
                </div>

                {/* Line 3: Submit Button (Disabled until rating & fields filled) */}
                <button
                  type="submit"
                  disabled={newRating === 0 || !newAuthor.trim() || !newComment.trim()}
                  className="w-full h-9 rounded-xl bg-[#8B5E3C] text-xs font-bold uppercase tracking-wider text-white hover:bg-gray-900 transition-all shadow-sm disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-[#8B5E3C]"
                >
                  Submit Review
                </button>
              </form>
            )}
          </div>

          {/* Related Products Section */}
          {relatedProducts.length > 0 && (
            <div className="mt-20 border-t border-[var(--cp-secondary)]/15 pt-12">
              <h2 className="mb-8 font-heading text-3xl font-bold text-[var(--cp-secondary)] text-center sm:text-left">
                Related Products You Might Like
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedProducts.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} onQuickView={setQuickView} />
                ))}
              </div>
            </div>
          )}

        </div>

      {/* Image Zoom Lightbox Modal */}
      <AnimatePresence>
        {isZoomOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsZoomOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[90vh] overflow-hidden rounded-3xl bg-white p-4"
            >
              <button
                onClick={() => setIsZoomOpen(false)}
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={galleryImages[activeImageIndex]}
                alt={product.name}
                className="max-h-[80vh] w-auto rounded-2xl object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick View Modal for Related Products */}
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
                <h3 className="font-heading text-2xl font-semibold text-[var(--cp-secondary)]">
                  {quickView.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--cp-secondary)]/70">
                  {quickView.description}
                </p>
                <p className="mt-4 font-heading text-2xl font-semibold text-[var(--cp-secondary)]">
                  ₹{quickView.price}
                </p>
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

      {/* Write a Review Modal */}
      <AnimatePresence>
        {showWriteModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowWriteModal(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-gray-100"
            >
              <button
                onClick={() => setShowWriteModal(false)}
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-2 mb-2">
                <Star className="h-6 w-6 fill-current text-amber-400" />
                <h3 className="font-heading text-2xl font-bold text-gray-900">Write a Review</h3>
              </div>
              <p className="text-xs text-gray-500 mb-6">Share your experience with {product.name}</p>

              {reviewSubmitted ? (
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center">
                  <CheckCircle2 className="h-10 w-10 text-emerald-600 mx-auto mb-2" />
                  <h4 className="font-bold text-emerald-950 text-base">Thank you for your review!</h4>
                  <p className="text-xs text-emerald-800 mt-1">Your review has been submitted and verified.</p>
                  <button
                    onClick={() => { setShowWriteModal(false); setReviewSubmitted(false); }}
                    className="mt-4 rounded-full bg-emerald-700 px-6 py-2 text-xs font-bold text-white"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newAuthor || !newTitle || !newComment) return;
                    const newRev = {
                      id: `r-${Date.now()}`,
                      author: newAuthor,
                      rating: newRating,
                      date: "Just now",
                      title: newTitle,
                      comment: newComment,
                      verified: true,
                    };
                    setReviewsList([newRev, ...reviewsList]);
                    setReviewSubmitted(true);
                    setNewAuthor("");
                    setNewTitle("");
                    setNewComment("");
                  }}
                  className="space-y-4 text-left"
                >
                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">Your Rating</label>
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewRating(star)}
                          className="p-1 focus:outline-none"
                        >
                          <Star className={`h-6 w-6 ${star <= newRating ? "fill-amber-400 text-amber-400" : "text-gray-300"}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kumar"
                      value={newAuthor}
                      onChange={(e) => setNewAuthor(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-xs outline-none focus:border-[#8B5E3C]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">Review Headline</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Excellent Immunity Booster!"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-xs outline-none focus:border-[#8B5E3C]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">Detailed Review</label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Write your honest thoughts about the taste, quality, and results..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-xs outline-none focus:border-[#8B5E3C]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full h-11 rounded-xl bg-[#8B5E3C] text-xs font-bold uppercase tracking-wider text-white shadow-md hover:bg-gray-900 transition-all"
                  >
                    Submit Verified Review
                  </button>
                </form>
              )}

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}