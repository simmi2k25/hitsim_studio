"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { Wedding } from "./model";
import { createLocalRepository, STORAGE_KEY, StorageError, type WeddingRepository } from "./repository";

let repo: WeddingRepository | null = null;

/** The browser repository, created lazily on the client. */
export function getRepository(): WeddingRepository {
  if (typeof window === "undefined") throw new Error("Wedding storage is only available in the browser");
  repo ??= createLocalRepository(window.localStorage, {
    // Keep tabs in sync: another tab saving fires `storage` here.
    onExternalChange(notify) {
      const onStorage = (e: StorageEvent) => {
        if (e.key === STORAGE_KEY || e.key === null) notify();
      };
      window.addEventListener("storage", onStorage);
      return () => window.removeEventListener("storage", onStorage);
    },
  });
  return repo;
}

const subscribe = (cb: () => void) => getRepository().subscribe(cb);
const getSnapshot = () => getRepository().list();
/** On the server (and during hydration) nothing is known yet → loading state. */
const getServerSnapshot = () => null;

export type WeddingsState = { status: "loading" } | { status: "ready"; weddings: readonly Wedding[] };

export function useWeddings(): WeddingsState {
  const list = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return list === null ? { status: "loading" } : { status: "ready", weddings: list };
}

export type WeddingState =
  | { status: "loading" }
  | { status: "missing" }
  | { status: "ready"; wedding: Wedding };

export function useWedding(id: string): WeddingState {
  const state = useWeddings();
  if (state.status === "loading") return state;
  const wedding = state.weddings.find((w) => w.id === id);
  return wedding ? { status: "ready", wedding } : { status: "missing" };
}

export type SaveResult = { ok: true; wedding: Wedding } | { ok: false; message: string };

/** Apply a change and persist it. Never throws; returns a message the UI can show. */
export function useSaveWedding() {
  return useCallback((wedding: Wedding, change: (w: Wedding) => Wedding): SaveResult => {
    try {
      return { ok: true, wedding: getRepository().save(change(wedding)) };
    } catch (err) {
      if (err instanceof StorageError) return { ok: false, message: err.message };
      return { ok: false, message: "That change couldn't be saved. Please check the highlighted fields." };
    }
  }, []);
}
