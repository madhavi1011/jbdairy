"use client";

import React from 'react';
import Image from 'next/image';
import { Heart, Eye, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';
interface Product {
  id: string;
  name: string;
  price: number;
  discountPrice?: number | null;
  description?: string | null;
  images: string[];
}

const products = [
  {
    id: 1,
    name: 'Premium A2 Desi Ghee',
    price: 850,
    rating: 5.0,
    description: 'Rich in aroma and deeply nourishing.',
    image: 'https://images.unsplash.com/photo-1648412615569-424a1b0bd218?q=80&w=600&auto=format&fit=crop', // Placeholder for ghee
  },
  {
    id: 2,
    name: 'Fresh Malai Paneer',
    price: 320,
    rating: 5.0,
    description: 'Soft, fresh, and perfect for rich curries.',
    image: 'https://images.unsplash.com/photo-1596225301825-728b1db80f2d?q=80&w=600&auto=format&fit=crop', // Placeholder for paneer
  },
  {
    id: 3,
    name: 'Kesar Pista Shrikhand',
    price: 250,
    rating: 5.0,
    description: 'Traditional sweet delight with real saffron.',
    image: 'https://images.unsplash.com/photo-1579543886561-125959da49e0?q=80&w=600&auto=format&fit=crop', // Placeholder for dessert
  },
  {
    id: 4,
    name: 'Organic White Butter',
    price: 400,
    rating: 5.0,
    description: 'Farm-fresh traditional makhan.',
    image: 'https://images.unsplash.com/photo-1589128522301-447a242f31f9?q=80&w=600&auto=format&fit=crop', // Placeholder for butter
  },
];

export const BestSellers = ({ dbProducts }: { dbProducts?: Product[] }) => {
  const displayProducts = dbProducts && dbProducts.length > 0
    ? dbProducts.map((p, index) => ({
      id: p.id,
      name: p.name,
      price: index === 0 ? 148 : index === 1 ? 298 : (p.discountPrice || p.price),
      rating: 5.0, // Placeholder rating
      description: p.description || 'Premium dairy product.',
      image: p.images[0] || 'https://images.unsplash.com/photo-1648412615569-424a1b0bd218?q=80&w=600&auto=format&fit=crop'
    }))
    : products;

  return (
    <section className="py-20 bg-[#F2EAE0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-[#8B5E3C]/20 pb-6">
          <div>
            <h2 className="text-4xl md:text-6xl font-serif text-[#8B5E3C] mb-2" style={{ fontFamily: '"Playfair Display", serif' }}>
              Best Sellers
            </h2>
            <p className="text-sm tracking-[0.2em] text-[#8B5E3C]/70 uppercase">
              The Foundations of Jay Bhavani
            </p>
          </div>
          <a
            href="/shop"
            className="mt-4 md:mt-0 text-sm font-medium tracking-widest text-[#8B5E3C] hover:text-[#D4AF37] transition-colors uppercase border-b border-transparent hover:border-[#D4AF37] pb-1"
          >
            View All
          </a>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
          {displayProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group cursor-pointer p-3 sm:p-5 flex flex-col h-full bg-[#EBE0CF] rounded-2xl sm:rounded-3xl shadow-sm hover:shadow-lg border border-transparent transition-all duration-300 transform hover:-translate-y-1"
            >
              {/* Product Image */}
              <div className="relative aspect-[4/3] w-full mb-4 sm:mb-6 overflow-hidden rounded-xl sm:rounded-2xl bg-white/50">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out"
                />
                <button className="absolute top-2 right-2 sm:top-4 sm:right-4 bg-white/60 hover:bg-white backdrop-blur-sm p-1.5 sm:p-2 rounded-full transition-colors text-[#8B5E3C]">
                  <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>

              {/* Title */}
              <h3 className="font-serif text-sm sm:text-xl font-bold text-[#8B5E3C] mb-2 sm:mb-4 line-clamp-2" style={{ fontFamily: '"Playfair Display", serif' }}>
                {product.name}
              </h3>

              {/* Price & Quick view row */}
              <div className="flex justify-between items-center mb-4 sm:mb-6">
                <span className="text-lg sm:text-2xl font-serif font-bold text-[#8B5E3C]" style={{ fontFamily: '"Playfair Display", serif' }}>
                  ₹{product.price}
                </span>
                <button className="hidden sm:flex items-center gap-1 text-[10px] sm:text-xs uppercase tracking-widest font-bold text-[#C87A30] hover:text-[#8B5E3C] transition-colors">
                  <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
                  Quick View
                </button>
              </div>

              {/* Buttons Row */}
              <div className="grid grid-cols-2 gap-2 mt-auto">
                <button className="flex h-11 sm:h-12 w-full items-center justify-center gap-1.5 px-2 border border-[#C87A30] rounded-full text-[#C87A30] text-[10px] sm:text-xs font-bold uppercase tracking-wider hover:bg-[#C87A30] hover:text-white transition-colors whitespace-nowrap">
                  <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">Cart</span>
                </button>
                <button className="flex h-11 sm:h-12 w-full items-center justify-center px-2 bg-[#C87A30] rounded-full text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider hover:bg-[#B36B28] transition-colors shadow-md whitespace-nowrap">
                  <span className="truncate">Buy Now</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
