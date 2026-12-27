"use client";

import { useSyncExternalStore } from "react";
import { store } from "@/lib/progress";

export const useProgress = () => useSyncExternalStore(store.subscribe, store.get, store.server);

export const useSaveFailed = () => useSyncExternalStore(store.subscribe, store.saveFailed, () => false);
