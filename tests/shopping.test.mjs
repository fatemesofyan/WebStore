import test from 'node:test';
import assert from 'node:assert/strict';
import { addCartItem, changeCartQuantity, getCartSummary, normalizeCart, removeCartItem, resolveOffer } from '../src/features/cart/utils/cart.js';
import { getFavoriteProducts, normalizeFavorites, toggleFavorite } from '../src/features/favorites/utils/favorites.js';
import { ACCOUNT_KEY, GUEST_KEY, createShoppingStore, mergeShopping } from '../src/features/shopping/services/shoppingStore.js';

const item = (quantity = 1) => ({ productId: 1, variantId: 101, quantity });
const storage = () => { const data = new Map(); return { getItem: key => data.get(key) ?? null, setItem: (key, value) => data.set(key, value), removeItem: key => data.delete(key) }; };
const adapters = () => ({ guest: storage(), account: storage() });
const account = JSON.stringify(['account', 'demo-customer', 123]);

test('add uses catalog price and combines identical variants without exceeding stock', () => {
  const first = addCartItem([], { ...item(2), price: 1, stock: 100 });
  assert.equal(first.success, true);
  const second = addCartItem(first.cart, item(3));
  assert.equal(second.cart.length, 1);
  assert.equal(second.cart[0].quantity, 5);
  assert.equal(addCartItem(second.cart, item(11)).success, false);
  assert.equal(getCartSummary(second.cart).total, 19_500_000);
  assert.equal(getCartSummary(second.cart).discount, 4_875_000);
  assert.equal(first.cart[0].quantity, 2);
});
test('reject mismatched variants, unavailable products, unknown prices and invalid quantities', () => {
  for (const invalid of [{ ...item(), variantId: 102 }, { productId: 8, variantId: 108, quantity: 1 }, { productId: 9, variantId: 109, quantity: 1 }, { ...item(), variantId: null }, item(0), item(-1), item(1.5), item('2'), item(16)]) assert.equal(addCartItem([], invalid).success, false);
  assert.equal(resolveOffer({ toString: null }, 101), null);
  assert.equal(resolveOffer(1, { toString: null }), null);
});
test('quantity and removal affect only the requested line', () => {
  const cart = normalizeCart([item(2), { productId: 2, variantId: 102, quantity: 1 }]);
  assert.equal(changeCartQuantity(cart, 1, 101, 0).success, false);
  assert.equal(changeCartQuantity(cart, 1, 101, 16).success, false);
  assert.equal(changeCartQuantity(cart, 1, 101, 3).cart[0].quantity, 3);
  assert.equal(removeCartItem(cart, 1, 101).length, 1);
  assert.equal(getCartSummary(cart).count, 3);
  assert.equal(getCartSummary(cart).total, 13_300_000);
});
test('storage data is revalidated against current catalog and duplicate lines are capped', () => {
  assert.deepEqual(normalizeCart([item(12), item(12), null, { ...item(), productId: {} }, { ...item(), quantity: '2' }, { ...item(), variantId: 999 }]), [{ productId: '1', variantId: '101', quantity: 15 }]);
  assert.deepEqual(normalizeCart({}), []);
});
test('favorites are unique, allow preview products and resolve only catalog IDs', () => {
  assert.deepEqual(normalizeFavorites([1, '1', 9, 999, null, {}]), ['1', '9']);
  assert.deepEqual(toggleFavorite(['1'], 1), []);
  assert.deepEqual(toggleFavorite([], 2), ['2']);
  assert.equal(getFavoriteProducts(['9'])[0].isPreviewOnly, true);
});
test('merge unions favorites and sums quantities within stock', () => {
  const merged = mergeShopping({ cart: [item(10)], favorites: ['1'] }, { cart: [item(10)], favorites: ['1', '2'] });
  assert.equal(merged.cart[0].quantity, 15);
  assert.deepEqual(merged.favorites, ['1', '2']);
});
test('guest state survives reload, notifications are synchronous and stale scope is rejected', () => {
  const io = adapters(); const store = createShoppingStore();
  assert.equal(store.add('guest', item()).success, false);
  store.activate('guest', io);
  let notifications = 0; const unsubscribe = store.subscribe(() => notifications++);
  store.add('guest', item(2)); store.toggle('guest', 1);
  assert.equal(notifications, 2); unsubscribe();
  const reloaded = createShoppingStore(); reloaded.activate('guest', io);
  assert.equal(reloaded.getSnapshot().cart[0].quantity, 2);
  assert.deepEqual(reloaded.getSnapshot().favorites, ['1']);
  assert.equal(reloaded.add(account, item()).success, false);
});
test('login transfers guest once; reload retains account; logout clears private data', () => {
  const io = adapters(); const store = createShoppingStore();
  store.activate('guest', io); store.add('guest', item(2)); store.toggle('guest', 1);
  store.activate(account, io);
  assert.equal(io.guest.getItem(GUEST_KEY), null);
  assert.equal(store.getSnapshot().cart[0].quantity, 2);
  assert.equal(store.add('guest', item()).success, false);
  const reloaded = createShoppingStore(); reloaded.activate(account, io);
  assert.equal(reloaded.getSnapshot().cart[0].quantity, 2);
  reloaded.activate('guest', io);
  assert.deepEqual(reloaded.getSnapshot().cart, []);
  assert.deepEqual(reloaded.getSnapshot().favorites, []);
  assert.equal(io.account.getItem(ACCOUNT_KEY), null);
});
test('account identity changes never expose previous account data', () => {
  const io = adapters(); const store = createShoppingStore();
  store.activate(account, io); store.add(account, item()); store.toggle(account, 1);
  store.activate('another-account', io);
  assert.deepEqual(store.getSnapshot().cart, []);
  assert.deepEqual(store.getSnapshot().favorites, []);
});
test('blocked storage keeps in-memory shopping usable and signals persistence failure', () => {
  const blocked = { getItem() { throw Error(); }, setItem() { throw Error(); }, removeItem() { throw Error(); } };
  const store = createShoppingStore(); store.activate('guest', { guest: blocked, account: blocked });
  assert.equal(store.add('guest', item()).success, true);
  assert.equal(store.getSnapshot().persistent, false);
  store.activate(account, { guest: blocked, account: blocked });
  assert.equal(store.getSnapshot().cart[0].quantity, 1);
});
test('failed account persistence does not delete the guest copy', () => {
  const io = adapters(); const store = createShoppingStore(); store.activate('guest', io); store.add('guest', item());
  store.activate(account, { ...io, account: undefined });
  assert.notEqual(io.guest.getItem(GUEST_KEY), null);
  assert.equal(store.getSnapshot().persistent, false);
});
test('failed guest deletion does not replay the same transfer on reload', () => {
  const io = adapters(); const store = createShoppingStore(); store.activate('guest', io); store.add('guest', item(2));
  io.guest.removeItem = () => { throw Error(); };
  store.activate(account, io);
  const reloaded = createShoppingStore(); reloaded.activate(account, io);
  assert.equal(reloaded.getSnapshot().cart[0].quantity, 2);
});
test('guest cross-tab update and corrupt storage recovery', () => {
  const io = adapters(); io.guest.setItem(GUEST_KEY, 'invalid');
  const store = createShoppingStore(); store.activate('guest', io);
  assert.deepEqual(store.getSnapshot().cart, []);
  io.guest.setItem(GUEST_KEY, JSON.stringify({ cart: [item(3)], favorites: [2] })); store.syncGuest();
  assert.equal(store.getSnapshot().cart[0].quantity, 3);
  assert.deepEqual(store.getSnapshot().favorites, ['2']);
});

test('favorite snapshot remains unchanged for unrelated shopping operations and rejects stale sessions', async () => {
  const { selectProductFavorite, initialShoppingSnapshot } = await import('../src/features/shopping/services/shoppingStore.js');
  const io = adapters(); const store = createShoppingStore();
  assert.equal(selectProductFavorite(initialShoppingSnapshot, 'guest', 1), 0);
  store.activate('guest', io);
  const select = id => selectProductFavorite(store.getSnapshot(), 'guest', id);
  assert.equal(select(1), 1);
  store.add('guest', item());
  assert.equal(select(1), 1);
  store.toggle('guest', 2);
  assert.equal(select(1), 1);
  assert.equal(select(2), 2);
  store.toggle('guest', 1);
  assert.equal(select(1), 2);
  store.activate(account, io);
  assert.equal(select(1), 0);
  assert.equal(selectProductFavorite(store.getSnapshot(), account, '1'), 2);
});

test('invalid favorite identifiers do not mutate or publish the shopping snapshot', () => {
  const store = createShoppingStore(); store.activate('guest', adapters());
  const original = store.getSnapshot(); let notifications = 0;
  const unsubscribe = store.subscribe(() => notifications++);
  for (const id of [null, 999, {}, { toString: null }, Infinity]) {
    assert.equal(store.toggle('guest', id).success, false);
    assert.equal(store.getSnapshot(), original);
  }
  assert.equal(notifications, 0); unsubscribe();
});

test('malformed cart payloads and identifiers do not throw or alter valid lines', () => {
  assert.equal(addCartItem([], null).success, false);
  assert.equal(addCartItem([], undefined).success, false);
  const lines = normalizeCart([item(2)]);
  assert.equal(removeCartItem(lines, { toString: null }, 101), lines);
  assert.equal(removeCartItem(lines, 1, { toString: null }), lines);
});

test('header count selectors reflect only the active shopping scope', async () => {
  const { selectCartCount, selectFavoriteCount, initialShoppingSnapshot } = await import('../src/features/shopping/services/shoppingStore.js');
  const store = createShoppingStore();
  const io = adapters();
  for (const select of [selectCartCount, selectFavoriteCount]) {
    assert.equal(select(initialShoppingSnapshot, 'guest'), 0);
  }
  store.activate('guest', io);
  store.add('guest', item(3));
  assert.equal(selectCartCount(store.getSnapshot(), 'guest'), 3);
  assert.equal(selectFavoriteCount(store.getSnapshot(), 'guest'), 0);
  store.toggle('guest', 2);
  assert.equal(selectCartCount(store.getSnapshot(), 'guest'), 3);
  assert.equal(selectFavoriteCount(store.getSnapshot(), 'guest'), 1);
  store.activate(account, io);
  for (const select of [selectCartCount, selectFavoriteCount]) {
    assert.equal(select(store.getSnapshot(), 'guest'), 0);
    assert.equal(select(store.getSnapshot(), null), 0);
  }
  assert.equal(selectCartCount(store.getSnapshot(), account), 3);
  assert.equal(selectFavoriteCount(store.getSnapshot(), account), 1);
});

test('unchanged quantities and absent removals do not publish or persist', () => {
  const io = adapters();
  const store = createShoppingStore();
  store.activate('guest', io);
  store.add('guest', item(2));
  const original = store.getSnapshot();
  let writes = 0;
  let notifications = 0;
  const setItem = io.guest.setItem;
  io.guest.setItem = (...args) => { writes++; setItem(...args); };
  const unsubscribe = store.subscribe(() => notifications++);
  assert.equal(store.quantity('guest', 1, 101, 2).success, true);
  assert.equal(store.remove('guest', 2, 102).success, true);
  assert.equal(store.getSnapshot(), original);
  assert.equal(writes, 0);
  assert.equal(notifications, 0);
  assert.equal(store.quantity('guest', 1, 101, 3).success, true);
  assert.equal(writes, 1);
  assert.equal(notifications, 1);
  unsubscribe();
});

test('cached variant lookup does not expose mutable offer data to callers', () => {
  const offer = resolveOffer(1, 101);
  const oldPrice = offer.variant.price;
  const oldStock = offer.variant.stock;
  offer.variant.price = 1;
  offer.variant.stock = 1;
  const next = resolveOffer(1, 101);
  assert.equal(next.variant.price, oldPrice);
  assert.equal(next.variant.stock, oldStock);
  assert.equal(getCartSummary([item(2)]).total, oldPrice * 2);
});
