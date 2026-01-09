import { useEffect } from "react";
import Table, { type ColumnDef } from "../components/ui/Table";
import Badge from "../components/ui/Badge";
import { useRecordsStore } from "../store/useRecordsStore";
import type { RecordItem } from "../types/record";

export default function Records() {
  const { records, loadRecords, isLoading } = useRecordsStore();

  useEffect(() => {
    loadRecords();
  }, [loadRecords]);

  const columns: ColumnDef<RecordItem>[] = [
    { key: "title", header: "Title" },
    {
      key: "status",
      header: "Status",
      render: (value) => (
        <Badge
          label={String(value)}
          variant={
            value === "open"
              ? "warning"
              : value === "resolved"
              ? "success"
              : "info"
          }
        />
      ),
    },
    {
      key: "priority",
      header: "Priority",
      render: (value) => (
        <Badge
          label={String(value)}
          variant={value === "high" ? "error" : "info"}
        />
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Records</h1>
      <Table
        columns={columns}
        data={records}
        isLoading={isLoading}
      />
    </div>
  );
}
