"use client";

import { useEffect, useRef } from "react";

export const FOCUS_EVENT = "app:focus";

export function useTarget(onTarget: (id: string) => void) {
  const handler = useRef(onTarget);
  useEffect(() => {
    handler.current = onTarget;
  });
  useEffect(() => {
    const go = (id: string) => {
      if (!id) return;
      handler.current(id);
      window.setTimeout(() => {
        const element = document.getElementById(id);
        element?.scrollIntoView({ block: "center" });
        element?.focus({ preventScroll: true });
      }, 120);
    };
    const fromHash = () => go(window.location.hash.slice(1));
    const fromEvent = (event: Event) => go((event as CustomEvent<string>).detail);
    fromHash();
    window.addEventListener("hashchange", fromHash);
    window.addEventListener(FOCUS_EVENT, fromEvent);
    return () => {
      window.removeEventListener("hashchange", fromHash);
      window.removeEventListener(FOCUS_EVENT, fromEvent);
    };
  }, []);
}
