import type { RecordItem } from "../types/record";

const mockRecords: RecordItem[] = [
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
