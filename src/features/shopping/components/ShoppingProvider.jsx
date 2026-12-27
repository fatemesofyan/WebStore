"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { useAuth } from "@/context/AuthContext";
import { createShoppingStore, GUEST_KEY, initialShoppingSnapshot, selectProductFavorite } from "../services/shoppingStore";
import { getCartSummary } from "@/features/cart/utils/cart";

const ShoppingContext = createContext(null);
const StoreContext = createContext(null);
const serverSnapshot = () => initialShoppingSnapshot;
const serverFavoriteSnapshot = () => 0;
function browserStorage(name) {
  try { return window[name]; } catch { return undefined; }
}

export function ShoppingProvider({ children }) {
  const { status, user, expiresAt } = useAuth();
  const scope = status === "guest" ? "guest" : status === "authenticated" && user?.id
    ? JSON.stringify(["account", user.id, expiresAt ?? null]) : null;
  const [store] = useState(createShoppingStore);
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
  const access = useMemo(() => ({ store, scope, unavailable: status === "unavailable" }), [store, scope, status]);
  return <StoreContext.Provider value={access}>
    <ShoppingSnapshotProvider access={access}>{children}</ShoppingSnapshotProvider>
  </StoreContext.Provider>;
}

function ShoppingSnapshotProvider({ access, children }) {
  const { store, scope, unavailable } = access;
  const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot, serverSnapshot);
  const ready = Boolean(scope && scope === snapshot.scope);
  const data = ready ? snapshot : initialShoppingSnapshot;
  const summary = useMemo(() => getCartSummary(data.cart), [data.cart]);
  const actions = useMemo(() => ({
    addToCart: item => store.add(scope, item),
    changeQuantity: (productId, variantId, quantity) => store.quantity(scope, productId, variantId, quantity),
    removeFromCart: (productId, variantId) => store.remove(scope, productId, variantId),
    toggleFavorite: id => store.toggle(scope, id),
  }), [store, scope]);
  const value = useMemo(() => ({
    ready, unavailable, persistent: data.persistent,
    favorites: data.favorites, favoriteCount: data.favorites.length, summary, ...actions,
  }), [ready, unavailable, data.persistent, data.favorites, summary, actions]);
  return <ShoppingContext.Provider value={value}>{children}</ShoppingContext.Provider>;
}

export function useShopping() {
  const value = useContext(ShoppingContext);
  if (!value) throw new Error("useShopping requires ShoppingProvider");
  return value;
}

function useShoppingAccess() {
  const access = useContext(StoreContext);
  if (!access) throw new Error("Shopping hooks require ShoppingProvider");
  return access;
}

// A primitive snapshot prevents unrelated cart/favorite changes from rerendering controls.
export function useProductFavorite(productId) {
  const { store, scope } = useShoppingAccess();
  const id = String(productId);
  const getSnapshot = useCallback(() => selectProductFavorite(store.getSnapshot(), scope, id), [store, scope, id]);
  const state = useSyncExternalStore(store.subscribe, getSnapshot, serverFavoriteSnapshot);
  const toggle = useCallback(() => store.toggle(scope, id), [store, scope, id]);
  return { ready: state !== 0, isFavorite: state === 2, toggle };
}

const serverReady = () => false;
export function useShoppingPurchase() {
  const { store, scope } = useShoppingAccess();
  const getReady = useCallback(() => Boolean(scope && scope === store.getSnapshot().scope), [store, scope]);
  const ready = useSyncExternalStore(store.subscribe, getReady, serverReady);
  const addToCart = useCallback(item => store.add(scope, item), [store, scope]);
  return { ready, addToCart };
}
