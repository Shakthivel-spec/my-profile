// Tiny external stores so any code (React or plain DOM) can raise toasts and open dialogs.
import { useSyncExternalStore } from 'react';

function createStore(initial) {
  let state = initial;
  const subs = new Set();
  return {
    get: () => state,
    set(next) { state = typeof next === 'function' ? next(state) : next; subs.forEach((fn) => fn()); },
    subscribe(fn) { subs.add(fn); return () => subs.delete(fn); },
  };
}

export const useStore = (store) => useSyncExternalStore(store.subscribe, store.get, store.get);

/* ---- toasts ---- */
export const toastStore = createStore([]);
let nextId = 0;

export function toast(type, title, message, opts = {}) {
  const list = toastStore.get();
  if (list.some((t) => t.title === title && t.message === message)) return null; // never stack duplicates
  const item = { id: ++nextId, type, title, message, duration: opts.duration || (type === 'error' ? 7500 : 5000) };
  toastStore.set((l) => [...l.slice(-3), item]);
  return item.id;
}
toast.success = (title, message, o) => toast('success', title, message, o);
toast.error = (title, message, o) => toast('error', title, message, o);
toast.info = (title, message, o) => toast('info', title, message, o);
export const dismissToast = (id) => toastStore.set((l) => l.filter((t) => t.id !== id));

/* ---- modal dialog ---- */
export const modalStore = createStore(null);
export const openModal = (modal) => modalStore.set({ ...modal, opener: document.activeElement });
export const closeModal = () => modalStore.set(null);
