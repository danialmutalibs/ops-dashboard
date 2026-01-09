import { create } from "zustand";
import type { RecordItem } from "../types/record";
import { fetchRecords } from "../services/api";

interface RecordsState {
  records: RecordItem[];
  isLoading: boolean;
  error: string | null;
  loadRecords: () => Promise<void>;
}

export const useRecordsStore = create<RecordsState>((set) => ({
  records: [],
  isLoading: false,
  error: null,

  loadRecords: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await fetchRecords();
      set({ records: data, isLoading: false });
    } catch {
      set({
        error: "Failed to load records",
        isLoading: false,
      });
    }
  },
}));
