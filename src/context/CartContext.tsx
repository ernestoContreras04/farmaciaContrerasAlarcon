'use client';

import React, { createContext, useContext, useState, useSyncExternalStore } from 'react';

export interface Product {
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: string;
  marca: string;
  imagen: string;
}

export interface CartItem extends Product {
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (nombre: string) => void;
  updateQuantity: (nombre: string, quantity: number) => void;
  clearCart: () => void;
  replaceCart: (items: CartItem[]) => void;
  cartTotal: number;
  cartCount: number;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

// The cart lives in localStorage; React reads it through useSyncExternalStore.
const EMPTY_CART: CartItem[] = [];
let cartCache: CartItem[] | null = null;
const listeners = new Set<() => void>();

function readCart(): CartItem[] {
  if (cartCache === null) {
    try {
      cartCache = JSON.parse(localStorage.getItem('farmaciaCart') || '[]');
    } catch (e) {
      console.error('Error parsing cart from localStorage', e);
      cartCache = [];
    }
  }
  return cartCache!;
}

function setCart(update: (prev: CartItem[]) => CartItem[]) {
  cartCache = update(readCart());
  localStorage.setItem('farmaciaCart', JSON.stringify(cartCache));
  listeners.forEach(listener => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  // Server and hydration render an empty cart, then the stored one.
  const cart = useSyncExternalStore(subscribe, readCart, () => EMPTY_CART);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.nombre === product.nombre);
      if (existing) {
        return prev.map(item => 
          item.nombre === product.nombre 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (nombre: string) => {
    setCart(prev => prev.filter(item => item.nombre !== nombre));
  };

  const updateQuantity = (nombre: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(nombre);
      return;
    }
    setCart(prev => prev.map(item => 
      item.nombre === nombre 
        ? { ...item, quantity }
        : item
    ));
  };

  const clearCart = () => setCart(() => []);
  const replaceCart = (items: CartItem[]) => setCart(() => items);

  const cartTotal = cart.reduce((total, item) => total + (item.precio * item.quantity), 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      replaceCart,
      cartTotal,
      cartCount,
      isCartOpen,
      setIsCartOpen
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
