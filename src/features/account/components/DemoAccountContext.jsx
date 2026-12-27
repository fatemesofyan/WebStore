"use client";

import { createContext, useContext, useRef, useState } from "react";
import { useAuth } from "@/context/AuthContext";

const DemoAccountContext = createContext(null);
export function DemoAccountProvider({ children }) {
  const { demoMode, status, expiresAt } = useAuth();
  const sessionKey = demoMode && status === "authenticated" ? expiresAt : null;
  const sequence = useRef(0);
  const [store, setStore] = useState({ sessionKey, addresses: [] });
  // Reset only this demo store on session changes, not the application tree.
  if (store.sessionKey !== sessionKey) setStore({ sessionKey, addresses: [] });
  const addresses = store.sessionKey === sessionKey ? store.addresses : [];
  function setAddresses(update) {
    setStore(previous => previous.sessionKey === sessionKey
      ? { ...previous, addresses: update(previous.addresses) } : previous);
  }
  function saveAddress(address, id) {
    if (!sessionKey) return;
    if (id) setAddresses(previous => previous.map(item => item.id === id ? { ...address, id } : item));
    else {
      const newId = `demo-address-${++sequence.current}`;
      setAddresses(previous => [...previous, { ...address, id: newId }]);
    }
  }
  function removeAddress(id) {
    if (sessionKey) setAddresses(previous => previous.filter(item => item.id !== id));
  }
  return <DemoAccountContext.Provider value={{ addresses, saveAddress, removeAddress }}>{children}</DemoAccountContext.Provider>;
}
export function useDemoAccount() {
  const context = useContext(DemoAccountContext);
  if (!context) throw new Error("useDemoAccount requires DemoAccountProvider");
  return context;
}
