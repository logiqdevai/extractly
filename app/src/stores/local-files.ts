import { create } from "zustand";
import { devtools } from "zustand/middleware";

/**
 * Files the user uploaded or scanned in this browser tab, keyed by document id, so the review screen can
 * show the original next to its data. Kept in memory only: deliberately NOT persisted (no `persist`
 * middleware), because files must never be stored — reloading the page forgets them.
 */
interface LocalFilesStore {
  files: Record<string, File>;
  add(documentId: string, file: File): void;
  remove(documentId: string): void;
  clear(): void;
}

const STORE_KEY = "local-files";

export const useLocalFilesStore = create<LocalFilesStore>()(
  devtools(
    (set) => ({
      files: {},
      add: (documentId, file) => set((state) => ({ files: { ...state.files, [documentId]: file } })),
      remove: (documentId) =>
        set((state) => {
          const files = { ...state.files };
          delete files[documentId];
          return { files };
        }),
      clear: () => set({ files: {} }),
    }),
    { name: STORE_KEY, serialize: false },
  ),
);

export const getLocalFilesStoreState = () => useLocalFilesStore.getState();
export const clearLocalFiles = () => useLocalFilesStore.getState().clear();
