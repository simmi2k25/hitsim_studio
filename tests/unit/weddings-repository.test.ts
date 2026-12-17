import { describe, expect, it, vi } from "vitest";
import { createWedding } from "@/features/weddings/model";
import { STORAGE_KEY, StorageError, createLocalRepository, parseStored, type KeyValueStore } from "@/features/weddings/repository";

function memoryStore(initial?: string): KeyValueStore & { data: Map<string, string> } {
  const data = new Map<string, string>(initial ? [[STORAGE_KEY, initial]] : []);
  return { data, getItem: (k) => data.get(k) ?? null, setItem: (k, v) => void data.set(k, v) };
}
const wedding = (id: string, now = new Date("2026-12-18T10:00:00Z")) =>
  createWedding({ templateSlug: "blush-blossom", partnerOne: "A", partnerTwo: "B", weddingDate: "", venueCity: "" }, { id, now });

describe("parseStored", () => {
  it("survives corrupt or foreign data", () => {
    expect(parseStored(null)).toEqual([]);
    expect(parseStored("{not json")).toEqual([]);
    expect(parseStored('{"a":1}')).toEqual([]);
    expect(parseStored(JSON.stringify([wedding("ok"), { id: "bad" }])).map((w) => w.id)).toEqual(["ok"]);
  });
});

describe("local repository", () => {
  it("saves, lists newest first, and removes", () => {
    const repo = createLocalRepository(memoryStore());
    repo.save(wedding("a"), new Date("2026-12-18T10:00:00Z"));
    repo.save(wedding("b"), new Date("2026-12-18T11:00:00Z"));
    expect(repo.list().map((w) => w.id)).toEqual(["b", "a"]);
    expect(repo.get("a")?.updatedAt).toBe("2026-12-18T10:00:00.000Z");
    repo.remove("b");
    expect(repo.list().map((w) => w.id)).toEqual(["a"]);
  });

  it("returns a stable snapshot until something changes", () => {
    const repo = createLocalRepository(memoryStore());
    repo.save(wedding("a"));
    const first = repo.list();
    expect(repo.list()).toBe(first);
    repo.save({ ...first[0], title: "Renamed" });
    expect(repo.list()).not.toBe(first);
    expect(repo.list()[0].title).toBe("Renamed");
  });

  it("refuses invalid weddings without touching storage", () => {
    const store = memoryStore();
    const repo = createLocalRepository(store);
    expect(() => repo.save({ ...wedding("a"), title: "" })).toThrow();
    expect(store.data.size).toBe(0);
  });

  it("notifies subscribers and reports storage failures", () => {
    const store = memoryStore();
    const repo = createLocalRepository(store);
    const listener = vi.fn();
    const unsubscribe = repo.subscribe(listener);
    repo.save(wedding("a"));
    expect(listener).toHaveBeenCalledTimes(1);
    unsubscribe();

    store.setItem = () => {
      throw new DOMException("quota", "QuotaExceededError");
    };
    expect(() => repo.save(wedding("b"))).toThrow(StorageError);
    expect(repo.list().map((w) => w.id)).toEqual(["a"]); // unchanged on failure
  });

  it("re-reads after a change from another tab", () => {
    const store = memoryStore();
    let external: (() => void) | undefined;
    const repo = createLocalRepository(store, { onExternalChange: (notify) => ((external = notify), () => {}) });
    repo.subscribe(() => {});
    expect(repo.list()).toEqual([]);
    store.setItem(STORAGE_KEY, JSON.stringify([wedding("from-other-tab")]));
    external?.();
    expect(repo.list().map((w) => w.id)).toEqual(["from-other-tab"]);
  });
});
