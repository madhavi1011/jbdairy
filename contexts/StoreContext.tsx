"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import type { Product } from "@/lib/products-data";

export interface CartItem extends Product {
  quantity: number;
}

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  imageColor: string;
}

export interface OrderAddress {
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

export interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  address: OrderAddress;
  payment: "cod" | "upi" | "card" | "netbanking";
  placedAt: string;
}

interface StoreContextType {
  cart: CartItem[];
  wishlist: Product[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  isWishlisted: (productId: string) => boolean;
  isInCart: (productId: string) => boolean;

  orders: Order[];
  placeOrder: (order: Omit<Order, "id" | "placedAt">) => void;

  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;

  introFinished: boolean;
  setIntroFinished: (val: boolean) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({
  children,
  initialProducts,
}: {
  children: ReactNode;
  initialProducts: Product[];
}) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [isLoaded, setIsLoaded] = useState(false);
  const [introFinished, setIntroFinished] = useState(false);

  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    const savedWishlist = localStorage.getItem("wishlist");
    const savedOrders = localStorage.getItem("orders");

    if (savedCart) {
      try {
        const parsed = JSON.parse(savedCart);
        const rebuiltCart = parsed.map((item: any) => {
          const fullProduct = initialProducts.find(p => p.id === item.id);
          if (fullProduct) return { ...fullProduct, quantity: item.quantity || 1 };
          // Fallback if product not in initial (e.g. dynamic add)
          return item;
        }).filter(Boolean);
        setCart(rebuiltCart);
      } catch (e) {}
    }
    
    if (savedWishlist) {
      try {
        const parsed = JSON.parse(savedWishlist);
        const rebuiltWishlist = parsed.map((item: any) => {
           const id = typeof item === 'string' ? item : item.id;
           const fullProduct = initialProducts.find(p => p.id === id);
           return fullProduct || (typeof item === 'object' ? item : null);
        }).filter(Boolean);
        setWishlist(rebuiltWishlist);
      } catch (e) {}
    }
    
    if (savedOrders) {
      try { setOrders(JSON.parse(savedOrders)); } catch(e) {}
    }

    setIsLoaded(true);
  }, []);

  // Drop cart/wishlist entries whose product no longer exists in the DB
  useEffect(() => {
    if (!isLoaded) return;
    const validIds = new Set(products.map((p) => p.id));
    setCart((prev) => prev.filter((item) => validIds.has(item.id)));
    setWishlist((prev) => prev.filter((item) => validIds.has(item.id)));
  }, [products, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      try {
        // Strip out large image arrays before saving to prevent QuotaExceededError
        const minimalCart = cart.map(item => ({ ...item, images: [] }));
        const minimalWishlist = wishlist.map(item => ({ ...item, images: [] }));
        
        localStorage.setItem("cart", JSON.stringify(minimalCart));
        localStorage.setItem("wishlist", JSON.stringify(minimalWishlist));
        // Orders also might have huge images in items
        const minimalOrders = orders.map(order => ({
          ...order,
          items: order.items.map(i => ({ ...i, image: undefined, imageColor: undefined }))
        }));
        localStorage.setItem("orders", JSON.stringify(minimalOrders));
      } catch (e) {
        console.warn("localStorage quota exceeded despite minimizing data.");
        localStorage.clear();
      }
    }
  }, [cart, wishlist, orders, isLoaded]);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === product.id);
      if (existing) {
        return prev.map((p) => (p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p));
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((p) => p.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    setCart((prev) => {
      if (quantity <= 0) return prev.filter((p) => p.id !== productId);
      return prev.map((p) => (p.id === productId ? { ...p, quantity } : p));
    });
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const isWishlisted = (productId: string) => wishlist.some((p) => p.id === productId);
  const isInCart = (productId: string) => cart.some((p) => p.id === productId);

  const placeOrder = (order: Omit<Order, "id" | "placedAt">) => {
    const newOrder: Order = {
      ...order,
      id: `ORD${Date.now()}`,
      placedAt: new Date().toISOString(),
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);

    // Syncs the order into the DB so the admin panel's Orders page (which reads
    // live from /api/admin/orders) sees it. Best-effort â€” the local order above
    // already gives the shopper their "My Orders" confirmation either way.
    fetch("/api/admin/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: order.address.name,
        phone: order.address.phone,
        addressLine: order.address.address,
        city: order.address.city,
        state: order.address.state,
        pincode: order.address.pincode,
        items: order.items,
        total: order.total,
        payment: order.payment,
      }),
    }).catch(() => {});
  };

  const addProduct = (product: Product) => {
    fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    })
      .then((res) => res.json())
      .then((saved: Product) => setProducts((prev) => [...prev, saved]));
  };

  const updateProduct = (product: Product) => {
    fetch(`/api/admin/products/${product.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    })
      .then((res) => res.json())
      .then((saved: Product) => setProducts((prev) => prev.map((p) => (p.id === saved.id ? saved : p))));
  };

  const deleteProduct = (productId: string) => {
    fetch(`/api/admin/products/${productId}`, { method: "DELETE" }).then(() =>
      setProducts((prev) => prev.filter((p) => p.id !== productId))
    );
  };

  return (
    <StoreContext.Provider
      value={{
        introFinished,
        setIntroFinished,
        cart,
        wishlist,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        isWishlisted,
        isInCart,
        orders,
        placeOrder,
        products,
        addProduct,
        updateProduct,
        deleteProduct,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (context === undefined) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return context;
}


