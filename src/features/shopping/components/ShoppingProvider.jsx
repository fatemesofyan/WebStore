"use client";

import { createContext, useContext, useEffect, useState, useSyncExternalStore } from "react";
import { useAuth } from "@/context/AuthContext";
import { createShoppingStore, GUEST_KEY, initialShoppingSnapshot } from "../services/shoppingStore";
import { getCartSummary } from "@/features/cart/utils/cart";

const ShoppingContext = createContext(null);
const serverSnapshot = () => initialShoppingSnapshot;
function browserStorage(name) {
  try { return window[name]; } catch { return undefined; }
}

export function ShoppingProvider({ children }) {
  const { status, user, expiresAt } = useAuth();
  const scope = status === "guest" ? "guest" : status === "authenticated" && user?.id
    ? JSON.stringify(["account", user.id, expiresAt ?? null]) : null;
  const [store] = useState(createShoppingStore);
  const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot, serverSnapshot);
  useEffect(() => {
    store.activate(scope, { guest: browserStorage("localStorage"), account: browserStorage("sessionStorage") });
  }, [scope, store]);
  useEffect(() => {
    function sync(event) {
      if (event.storageArea === browserStorage("localStorage") && (event.key === GUEST_KEY || event.key === null)) store.syncGuest();
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [store]);
  const ready = Boolean(scope && scope === snapshot.scope);
  const data = ready ? snapshot : initialShoppingSnapshot;
  const summary = getCartSummary(data.cart);
  return <ShoppingContext.Provider value={{
    ready, unavailable: status === "unavailable", persistent: data.persistent,
    favorites: data.favorites, favoriteCount: data.favorites.length, summary,
    addToCart: item => store.add(scope, item),
    changeQuantity: (productId, variantId, quantity) => store.quantity(scope, productId, variantId, quantity),
    removeFromCart: (productId, variantId) => store.remove(scope, productId, variantId),
    toggleFavorite: id => store.toggle(scope, id),
  }}>{children}</ShoppingContext.Provider>;
}

export function useShopping() {
  const value = useContext(ShoppingContext);
  if (!value) throw new Error("useShopping requires ShoppingProvider");
  return value;
}
