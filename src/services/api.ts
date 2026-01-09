import type { RecordItem, RecordPriority } from "../types/record";

let mockRecords: RecordItem[] = [
  {
    id: "1",
    title: "Login issue reported",
    status: "open",
    priority: "high",
    createdAt: "2026-01-08",
  },
  {
    id: "2",
    title: "Profile update request",
    status: "in_progress",
    priority: "medium",
    createdAt: "2026-01-07",
  },
  {
    id: "3",
    title: "Account verification completed",
    status: "resolved",
    priority: "low",
    createdAt: "2026-01-06",
  },
];

export async function fetchRecords(): Promise<RecordItem[]> {
  // Simulate network latency
  await new Promise((res) => setTimeout(res, 500));
  return mockRecords;
}

export async function createRecord(
    title: string,
    priority: RecordPriority
): Promise<RecordItem> {
  // Simulate network latency
  await new Promise((res) => setTimeout(res, 500)); 
    
  const newRecord: RecordItem = {
    id: crypto.randomUUID(),
    title,
    status: "open",
    priority,
    createdAt: new Date().toISOString().split("T")[0],
  };

  mockRecords = [...mockRecords, newRecord];
  return newRecord;
}

export async function updateRecordStatus(
    id: string,
    status: RecordItem["status"]
): Promise<void> {
  // Simulate network latency
  await new Promise((res) => setTimeout(res, 500));
  mockRecords = mockRecords.map((record) =>
    record.id === id ? { ...record, status } : record
  );
  }