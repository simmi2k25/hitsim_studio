import { weddingSchema, type Wedding } from "./model";

/**
 * Where weddings are stored. Screens depend on this interface only.
 *
 * Today: `createLocalRepository` (this browser's localStorage, preview mode).
 * Phase 2: a server-backed implementation (Neon via server actions) with the
 * same shape, plus ownership checks on the server.
 */
export interface WeddingRepository {
  /** Stable snapshot (same array until something changes) — safe for useSyncExternalStore. */
  list(): readonly Wedding[];
  get(id: string): Wedding | undefined;
  /** Validates, stamps `updatedAt`, and persists. Throws `StorageError` if the browser refuses. */
  save(wedding: Wedding, now?: Date): Wedding;
  remove(id: string): void;
  subscribe(onChange: () => void): () => void;
}

export class StorageError extends Error {
  constructor(message: string, options?: { cause?: unknown }) {
    super(message, options);
    this.name = "StorageError";
  }
}

/** Minimal Storage surface so tests can pass an in-memory fake. */
export type KeyValueStore = Pick<Storage, "getItem" | "setItem">;

export const STORAGE_KEY = "hitsim:weddings:v1";

/**
 * Reads tolerate bad data: anything that fails validation is skipped rather than
 * crashing the dashboard (e.g. hand-edited or older-format entries).
 */
export function parseStored(raw: string | null): Wedding[] {
  if (!raw) return [];
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return [];
  }
  if (!Array.isArray(data)) return [];
  return data.flatMap((item) => {
    const r = weddingSchema.safeParse(item);
    return r.success ? [r.data] : [];
  });
}

export function createLocalRepository(
  store: KeyValueStore,
  opts: { onExternalChange?: (notify: () => void) => () => void } = {},
): WeddingRepository {
  let cache: readonly Wedding[] | null = null;
  const listeners = new Set<() => void>();

  const read = () => (cache ??= sortByUpdated(parseStored(store.getItem(STORAGE_KEY))));
  const notify = () => listeners.forEach((l) => l());
  const invalidate = () => {
    cache = null;
    notify();
  };

  const write = (next: Wedding[]) => {
    try {
      store.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (cause) {
      throw new StorageError("Your browser storage is full or disabled, so this change wasn't saved.", { cause });
    }
    cache = sortByUpdated(next);
    notify();
  };

  let detach: (() => void) | undefined;

  return {
    list: read,
    get: (id) => read().find((w) => w.id === id),
    save(wedding, now = new Date()) {
      const valid = weddingSchema.parse({ ...wedding, updatedAt: now.toISOString() });
      const rest = read().filter((w) => w.id !== valid.id);
      write([valid, ...rest]);
      return valid;
    },
    remove(id) {
      write(read().filter((w) => w.id !== id));
    },
    subscribe(onChange) {
      listeners.add(onChange);
      if (listeners.size === 1) detach = opts.onExternalChange?.(invalidate);
      return () => {
        listeners.delete(onChange);
        if (listeners.size === 0) detach?.();
      };
    },
  };
}

function sortByUpdated(list: Wedding[]) {
  return [...list].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}
