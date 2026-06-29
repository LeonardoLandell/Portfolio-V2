const STORAGE_EVENT = "landell_storage_update";

export const storageKeys = {
  articles: "landell_os_articles",
  experiments: "landell_os_experiments",
  password: "landell_os_password",
  projects: "landell_os_projects",
  schemaVersion: "landell_os_schema_version",
  technologies: "landell_os_technologies",
} as const;

function getBrowserStorage(): Storage | null {
  if (typeof window === "undefined") return null;

  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function emitStorageUpdate(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(STORAGE_EVENT));
  }
}

export const storage = {
  getText(key: string): string | null {
    try {
      return getBrowserStorage()?.getItem(key) ?? null;
    } catch {
      return null;
    }
  },

  setText(key: string, value: string): void {
    try {
      getBrowserStorage()?.setItem(key, value);
      emitStorageUpdate();
    } catch {
      // Storage may be unavailable or full. Keep the UI operational.
    }
  },

  getJSON<T>(key: string, fallback: T): T {
    const value = this.getText(key);
    if (value === null) return fallback;

    try {
      return JSON.parse(value) as T;
    } catch {
      return fallback;
    }
  },

  setJSON<T>(key: string, value: T): void {
    this.setText(key, JSON.stringify(value));
  },

  subscribe(listener: () => void): () => void {
    if (typeof window === "undefined") return () => undefined;

    window.addEventListener(STORAGE_EVENT, listener);
    window.addEventListener("storage", listener);

    return () => {
      window.removeEventListener(STORAGE_EVENT, listener);
      window.removeEventListener("storage", listener);
    };
  },
};
