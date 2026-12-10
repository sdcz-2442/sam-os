// Browser storage that never throws. With cookies and site data blocked, every
// access to localStorage or sessionStorage throws a SecurityError, and one
// uncaught throw in an effect takes the whole desktop down. All storage goes
// through here (eslint forbids the globals elsewhere): reads give null and
// writes are skipped, so the site works and simply forgets.

export type StorageArea = "local" | "session";

const area = (kind: StorageArea): Storage =>
  kind === "local" ? window.localStorage : window.sessionStorage;

export const readStorage = (key: string, kind: StorageArea = "local"): string | null => {
  try {
    return area(kind).getItem(key);
  } catch {
    return null;
  }
};

// Returns false when the value could not be stored.
export const writeStorage = (key: string, value: string, kind: StorageArea = "local"): boolean => {
  try {
    area(kind).setItem(key, value);
    return true;
  } catch {
    return false;
  }
};

export const removeStorage = (key: string, kind: StorageArea = "local") => {
  try {
    area(kind).removeItem(key);
  } catch {
    // Nothing to remove when storage is blocked.
  }
};

// Parsed JSON, or null when missing, blocked or not valid JSON. Callers still
// validate the shape: stored data can be old or edited by hand.
export const readStorageJson = (key: string, kind: StorageArea = "local"): unknown => {
  const raw = readStorage(key, kind);
  if (raw === null) return null;
  try {
    return JSON.parse(raw) as unknown;
  } catch {
    return null;
  }
};

// For zustand's createJSONStorage.
export const safeStateStorage = (kind: StorageArea = "local") => ({
  getItem: (key: string) => readStorage(key, kind),
  setItem: (key: string, value: string) => {
    writeStorage(key, value, kind);
  },
  removeItem: (key: string) => removeStorage(key, kind),
});
