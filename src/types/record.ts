export type RecordStatus = "open" | "in_progress" | "resolved";
export type RecordPriority = "low" | "medium" | "high";

export interface RecordItem {
  id: string;
  title: string;
  status: RecordStatus;
  priority: RecordPriority;
  createdAt: string;
}
