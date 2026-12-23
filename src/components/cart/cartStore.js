"use client";
import { useSyncExternalStore } from "react";

const KEY = "sably-cart";
const EMPTY = [];
const listeners = new Set();
let lastRaw = null;
let items = EMPTY;

function getItems() {
  const raw = localStorage.getItem(KEY);
  if (raw !== lastRaw) {
    lastRaw = raw;
    items = raw ? JSON.parse(raw) : EMPTY;
  }
  return items;
}

function setItems(next) {
  localStorage.setItem(KEY, JSON.stringify(next));
  listeners.forEach((notify) => notify());
}

function subscribe(notify) {
  listeners.add(notify);
  window.addEventListener("storage", notify);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", notify);
  };
}

export const useCart = () => useSyncExternalStore(subscribe, getItems, () => EMPTY);

export const addToCart = (item) =>
  setItems([...getItems().filter(({ id }) => id !== item.id), item]);
export const removeFromCart = (id) => setItems(getItems().filter((item) => item.id !== id));
export const clearCart = () => setItems(EMPTY);
