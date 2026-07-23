import base64
import os

content = """\"use client\";

import { use } from \"react\";
import Link from \"next/link\";
import { useRouter } from \"next/navigation\";
import { motion } from \"framer-motion\";
import { ArrowLeft, Star, Heart, ShoppingBag, Check, Shield, Info } from \"lucide-react\";
import { useStore } from \"@/contexts/StoreContext\";
import { Navbar } from \"@/components/colostrum/Navbar\";
import { Footer } from \"@/components/colostrum/Footer\";
import { ProductCard } from \"@/components/colostrum/ProductCard\";
import { JarGraphic } from \"@/components/colostrum/JarGraphic\";

export default function ProductDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = use(params);
  const { products, isWishlisted, toggleWishlist, isInCart, addToCart, setQuickView } = useStore();
  
  const product = products.find((p) => p.id === id);
  
  if (!product) {
    return (
      <div className=\"flex min-h-screen flex-col bg-[var(--cp-bg)]\">
        <Navbar />
        <div className=\"flex flex-1 flex-col items-center justify-center p-6 text-center\">
          <h1 className=\"font-heading text-3xl font-bold text-[var(--cp-secondary)]\">Product Not Found</h1>
          <p className=\"mt-4 text-[var(--cp-secondary)]/70\">The product you are looking for does not exist.</p>
          <Link href=\"/\" className=\"mt-8 rounded-full bg-[var(--cp-primary)] px-8 py-3 font-bold uppercase tracking-widest text-[var(--cp-bg)]\">
            Back to Home
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const wishlisted = isWishlisted(product.id);
  const inCart = isInCart(product.id);
  
  // Get 3 related products (same category if possible, excluding current)
  const relatedProducts = products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => {
      if (a.category === product.category && b.category !== product.category) return -1;
      if (a.category !== product.category && b.category === product.category) return 1;
      return 0;
    })
    .slice(0, 3);

  return (
    <div className=\"flex min-h-screen flex-col bg-[var(--cp-bg)]\">
      <Navbar />
      
      <main className=\"flex-1 pt-24 pb-16\">
        <div className=\"mx-auto max-w-7xl px-4 sm:px-6 lg:px-8\">
          
          <button
            onClick={() => router.back()}
            className=\"mb-8 flex items-center gap-2 text-sm font-semibold text-[var(--cp-secondary)]/70 transition-colors hover:text-[var(--cp-primary)]\"
          >
            <ArrowLeft className=\"h-4 w-4\" />
            Back
          </button>

          <div className=\"grid gap-12 lg:grid-cols-2 lg:gap-16\">
            {/* Product Image */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className=\"relative flex aspect-square items-center justify-center rounded-[2rem] border border-[var(--cp-secondary)]/10 bg-[var(--cp-primary)]/[0.04] p-8 sm:p-12\"
            >
              <button
                type=\"button\"
                onClick={() => toggleWishlist(product)}
                className={bsolute right-6 top-6 z-10 flex h-12 w-12 items-center justify-center rounded-full backdrop-blur-sm transition-all hover:scale-110 }
              >
                <Heart className={h-5 w-5 } />
              </button>

              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  className=\"h-full w-full rounded-2xl object-cover drop-shadow-2xl\"
                />
              ) : (
                <JarGraphic className=\"h-full w-auto drop-shadow-2xl\" />
              )}
            </motion.div>

            {/* Product Details */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className=\"flex flex-col\"
            >
              {product.isNew && (
                <span className=\"mb-4 inline-block w-max rounded-full bg-[var(--cp-secondary)] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[var(--cp-bg)]\">
                  New Arrival
                </span>
              )}
              
              <h1 className=\"font-heading text-4xl font-bold text-[var(--cp-secondary)] sm:text-5xl\">
                {product.name}
              </h1>
              
              {product.tagline && (
                <p className=\"mt-2 text-lg text-[var(--cp-primary)] font-medium\">
                  {product.tagline}
                </p>
              )}

              {product.rating > 0 && (
                <div className=\"mt-4 flex items-center gap-1.5 text-[var(--cp-primary)]\">
                  <Star className=\"h-4 w-4 fill-current\" />
                  <span className=\"text-sm font-medium text-[var(--cp-secondary)]/70\">
                    {product.rating.toFixed(1)} ({product.reviews} reviews)
                  </span>
                </div>
              )}

              <div className=\"mt-6 font-heading text-3xl font-semibold text-[var(--cp-secondary)]\">
                ₹{product.price}
              </div>

              <p className=\"mt-6 text-base leading-relaxed text-[var(--cp-secondary)]/80\">
                {product.description}
              </p>

              {product.whyYoullLoveIt && product.whyYoullLoveIt.length > 0 && (
                <div className=\"mt-8\">
                  <h3 className=\"font-heading text-lg font-semibold text-[var(--cp-secondary)]\">
                    Why you'll love it
                  </h3>
                  <ul className=\"mt-4 space-y-3\">
                    {product.whyYoullLoveIt.map((reason, i) => (
                      <li key={i} className=\"flex items-start gap-3 text-[var(--cp-secondary)]/80\">
                        <Check className=\"mt-0.5 h-5 w-5 shrink-0 text-[var(--cp-primary)]\" />
                        <span>{reason}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className=\"mt-10 flex flex-col sm:flex-row gap-4\">
                <button
                  type=\"button\"
                  onClick={() => !inCart && !product.soldOut && addToCart(product)}
                  disabled={inCart || product.soldOut}
                  className=\"flex h-14 w-full sm:flex-1 items-center justify-center gap-2 rounded-full border-2 border-[var(--cp-primary)] bg-transparent text-sm font-bold uppercase tracking-widest text-[var(--cp-primary)] transition-colors hover:bg-[var(--cp-primary)] hover:text-[var(--cp-bg)] disabled:opacity-60\"
                >
                  <ShoppingBag className=\"h-4 w-4\" />
                  {product.soldOut ? \"Sold Out\" : inCart ? \"In Cart\" : \"Add To Cart\"}
                </button>
                <button
                  type=\"button\"
                  onClick={() => {
                    if (!product.soldOut) {
                      if (!inCart) addToCart(product);
                      router.push('/checkout');
                    }
                  }}
                  disabled={product.soldOut}
                  className=\"flex h-14 w-full sm:flex-1 items-center justify-center rounded-full bg-[var(--cp-primary)] text-sm font-bold uppercase tracking-widest text-[var(--cp-bg)] shadow-[0_8px_24px_-8px_rgba(204,119,34,0.55)] transition-shadow hover:shadow-[0_14px_32px_-6px_rgba(204,119,34,0.75)] disabled:opacity-60\"
                >
                  Buy Now
                </button>
              </div>
              
              <div className=\"mt-8 flex flex-col gap-3 rounded-2xl bg-[var(--cp-secondary)]/5 p-5 text-sm text-[var(--cp-secondary)]/70\">
                <div className=\"flex items-center gap-3\">
                  <Shield className=\"h-5 w-5 text-[var(--cp-primary)]\" />
                  <span>100% Pure & Natural Colostrum</span>
                </div>
                <div className=\"flex items-center gap-3\">
                  <Info className=\"h-5 w-5 text-[var(--cp-primary)]\" />
                  <span>Free shipping on orders above ₹1000</span>
                </div>
              </div>

            </motion.div>
          </div>
          
          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className=\"mt-24 border-t border-[var(--cp-secondary)]/10 pt-16\">
              <h2 className=\"mb-8 font-heading text-3xl font-semibold text-[var(--cp-secondary)] text-center\">
                Other Products You May Like
              </h2>
              <div className=\"grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-3\">
                {relatedProducts.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            </div>
          )}

        </div>
      </main>
      
      <Footer />
    </div>
  );
}
"""

with open('e:/NextJS/jaybhavanidairy/app/product/[id]/page.tsx', 'w', encoding='utf-8') as f:
    f.write(content)
print("File created successfully")
