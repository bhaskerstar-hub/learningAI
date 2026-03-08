"use client";

import React, { createContext, useContext, useReducer, useCallback } from "react";

export interface CartItem {
  _id: string;
  name: string;
  slug: string;
  price: number;
  image?: string;
  quantity: number;
  size?: string;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

type CartAction =
  | { type: "ADD"; payload: Omit<CartItem, "quantity"> & { quantity?: number } }
  | { type: "REMOVE"; payload: string }
  | { type: "SET_OPEN"; payload: boolean }
  | { type: "CLEAR" };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD": {
      const existing = state.items.find((i) => i._id === action.payload._id && i.size === action.payload.size);
      const qty = action.payload.quantity ?? 1;
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i._id === action.payload._id && i.size === action.payload.size
              ? { ...i, quantity: i.quantity + qty }
              : i
          ),
        };
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: qty }],
      };
    }
    case "REMOVE":
      return { ...state, items: state.items.filter((i) => i._id !== action.payload) };
    case "SET_OPEN":
      return { ...state, isOpen: action.payload };
    case "CLEAR":
      return { ...state, items: [] };
    default:
      return state;
  }
}

const initialState: CartState = { items: [], isOpen: false };

const CartContext = createContext<{
  state: CartState;
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeItem: (id: string) => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  clearCart: () => void;
} | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addItem = useCallback(
    (item: Omit<CartItem, "quantity">, quantity = 1) => {
      dispatch({ type: "ADD", payload: { ...item, quantity } });
    },
    []
  );

  const removeItem = useCallback((id: string) => {
    dispatch({ type: "REMOVE", payload: id });
  }, []);

  const openCart = useCallback(() => dispatch({ type: "SET_OPEN", payload: true }), []);
  const closeCart = useCallback(() => dispatch({ type: "SET_OPEN", payload: false }), []);
  const toggleCart = useCallback(() => dispatch({ type: "SET_OPEN", payload: !state.isOpen }), [state.isOpen]);
  const clearCart = useCallback(() => dispatch({ type: "CLEAR" }), []);

  return (
    <CartContext.Provider
      value={{
        state,
        addItem,
        removeItem,
        openCart,
        closeCart,
        toggleCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
