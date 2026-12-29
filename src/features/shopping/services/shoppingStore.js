import { addCartItem, changeCartQuantity, normalizeCart, removeCartItem } from "../../cart/utils/cart.js";
import { normalizeFavorites, toggleFavorite } from "../../favorites/utils/favorites.js";

export const GUEST_KEY = "memora.shopping.guest.v1";
export const ACCOUNT_KEY = "memora.shopping.account.v1";
const empty = () => ({ cart: [], favorites: [] });
export const initialShoppingSnapshot = Object.freeze({ scope: null, cart: Object.freeze([]), favorites: Object.freeze([]), persistent: true });
const unavailable = { success: false, message: "لطفاً تا آماده شدن سبد خرید صبر کنید." };

// A stable primitive for useSyncExternalStore; 0 = unavailable, 1 = ready, 2 = saved.
export function selectProductFavorite(snapshot, scope, productId) {
  if (!scope || scope !== snapshot.scope) return 0;
  return snapshot.favorites.includes(String(productId)) ? 2 : 1;
}

export function selectCartCount(snapshot, scope) {
  return scope && scope === snapshot.scope
    ? snapshot.cart.reduce((count, item) => count + item.quantity, 0)
    : 0;
}

export function selectFavoriteCount(snapshot, scope) {
  return scope && scope === snapshot.scope ? snapshot.favorites.length : 0;
}

export function normalizeShopping(value) {
  return { cart: normalizeCart(value?.cart), favorites: normalizeFavorites(value?.favorites) };
}
export function mergeShopping(account, guest) {
  return normalizeShopping({ cart: [...account.cart, ...guest.cart], favorites: [...account.favorites, ...guest.favorites] });
}

// A per-provider store. The browser adapters are supplied after hydration.
// Storage contains only catalog IDs and quantities, never credentials or prices.
export function createShoppingStore() {
  let snapshot = initialShoppingSnapshot;
  let guestStorage, accountStorage;
  let mergedGuest = null;
  let transferPending = false;
  const listeners = new Set();
  function publish(next) {
    snapshot = next;
    for (const listener of listeners) listener();
  }
  function read(storage, key) {
    try { return JSON.parse(storage?.getItem(key) ?? "null"); } catch { return null; }
  }
  function write(storage, key, value) {
    try {
      if (!storage) return false;
      if (value === null) storage.removeItem(key);
      else storage.setItem(key, JSON.stringify(value));
      return true;
    } catch { return false; }
  }
  function persist(scope, data) {
    return scope === "guest" ? write(guestStorage, GUEST_KEY, data)
      : write(accountStorage, ACCOUNT_KEY, { scope, data, mergedGuest });
  }
  function activate(scope, storage) {
    if (!scope || scope === snapshot.scope) return;
    guestStorage = storage.guest;
    accountStorage = storage.account;
    const previous = snapshot;
    const guest = previous.scope === "guest" ? normalizeShopping(previous) : normalizeShopping(read(guestStorage, GUEST_KEY));
    let data;
    let persistent = true;
    if (scope === "guest") {
      data = guest;
      mergedGuest = null;
      transferPending = false;
      // Do not expose a previous customer's data after logout or expiry.
      persistent = write(accountStorage, ACCOUNT_KEY, null);
    } else {
      const saved = read(accountStorage, ACCOUNT_KEY);
      const account = saved?.scope === scope ? normalizeShopping(saved.data) : empty();
      // A receipt prevents replay if the guest storage could not be cleared.
      const fingerprint = JSON.stringify(guest);
      mergedGuest = fingerprint;
      data = saved?.scope === scope && saved.mergedGuest === fingerprint ? account : mergeShopping(account, guest);
      // Never delete the guest copy before saving the account copy.
      persistent = persist(scope, data);
      if (persistent) {
        persistent = write(guestStorage, GUEST_KEY, null);
        if (persistent) {
          mergedGuest = null;
          persistent = persist(scope, data);
        }
      }
      transferPending = !persistent;
    }
    if (scope === "guest") persistent = persist(scope, data) && persistent;
    publish({ scope, ...data, persistent });
  }
  function update(scope, operation) {
    if (!scope || scope !== snapshot.scope) return unavailable;
    const result = operation(snapshot);
    if (!result.success) return result;
    const data = { cart: result.cart ?? snapshot.cart, favorites: result.favorites ?? snapshot.favorites };
    if (data.cart === snapshot.cart && data.favorites === snapshot.favorites) return { success: true };
    publish({ scope, ...data, persistent: persist(scope, data) && !transferPending });
    return { success: true };
  }
  return {
    subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); },
    getSnapshot: () => snapshot,
    activate,
    add: (scope, item) => update(scope, state => addCartItem(state.cart, item)),
    quantity: (scope, productId, variantId, quantity) => update(scope, state => changeCartQuantity(state.cart, productId, variantId, quantity)),
    remove: (scope, productId, variantId) => update(scope, state => ({ success: true, cart: removeCartItem(state.cart, productId, variantId) })),
    toggle: (scope, id) => update(scope, state => {
      const favorites = toggleFavorite(state.favorites, id);
      return favorites === state.favorites
        ? { success: false, message: "این محصول در کاتالوگ موجود نیست." }
        : { success: true, favorites };
    }),
    syncGuest() {
      if (snapshot.scope !== "guest") return;
      const data = normalizeShopping(read(guestStorage, GUEST_KEY));
      publish({ scope: "guest", ...data, persistent: snapshot.persistent });
    },
  };
}
