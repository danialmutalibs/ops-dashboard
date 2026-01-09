import { create } from "zustand";
import type { RecordItem } from "../types/record";
import { fetchRecords,
         createRecord,
         updateRecordStatus,
 } from "../services/api";

interface RecordsState {
  records: RecordItem[];
  isLoading: boolean;
  error: string | null;
  
  loadRecords: () => Promise<void>;
  addRecord: (title: string, priority: RecordItem["priority"]) => Promise<void>;
  changeStatus: (
    id: string,
    status: RecordItem["status"]
  ) => Promise<void>;
}


export const useRecordsStore = create<RecordsState>((set) => ({
  records: [],
  isLoading: false,
  error: null,

  loadRecords: async () => {
    set({ isLoading: true });
    const data = await fetchRecords();
    set({ records: data, isLoading: false });
  },

  addRecord: async (title, priority) => {
    set({ isLoading: true });
    const newRecord = await createRecord(title, priority);
    set((state) => ({
      records: [newRecord, ...state.records],
      isLoading: false,
    }));
  },

  changeStatus: async (id, status) => {
    await updateRecordStatus(id, status);
    set((state) => ({
      records: state.records.map((r) =>
        r.id === id ? { ...r, status } : r
      ),
    }));
  },
}));

