import { useEffect } from "react";
import { useState } from "react";
import Table, { type ColumnDef } from "../components/ui/Table";
import Badge from "../components/ui/Badge";
import { useRecordsStore } from "../store/useRecordsStore";
import type { RecordItem } from "../types/record";
import Button from "../components/ui/Button";
import Modal from "../components/ui/Modal";
import Input from "../components/ui/Input";

export default function Records() {
  const { records, loadRecords, isLoading, changeStatus } = useRecordsStore();

  useEffect(() => {
    loadRecords();
  }, [loadRecords]);

const [open, setOpen] = useState(false);
const [title, setTitle] = useState("");
const [priority, setPriority] = useState<"low" | "medium" | "high">("low");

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
    {
  key: "id",
  header: "Actions",
  render: (_, row) => {
    const isResolved = row.status === "resolved";

    return (
      <Button
        size="sm"
        variant="ghost"
        disabled={isResolved}
        title={isResolved ? "This record is already resolved" : "Advance status"}
        onClick={() => {
          if (isResolved) return;

          changeStatus(
            row.id,
            row.status === "open"
              ? "in_progress"
              : "resolved"
          );
        }}
      >
        {isResolved ? "Resolved" : "Advance"}
      </Button>
    );
  },
},


  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Records</h1>
      
 <Button onClick={() => setOpen(true)}>Create Record</Button>
      <Table
        columns={columns}
        data={records}
        isLoading={isLoading}
      />
      <Modal isOpen={open} onClose={() => setOpen(false)} title="Create Record">
  <div className="space-y-4">
    <Input
      label="Title"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
    />

    <select
      className="w-full rounded-md border px-3 py-2"
      value={priority}
      onChange={(e) => setPriority(e.target.value as any)}
    >
      <option value="low">Low</option>
      <option value="medium">Medium</option>
      <option value="high">High</option>
    </select>

    <div className="flex justify-end gap-2">
      <Button variant="secondary" onClick={() => setOpen(false)}>
        Cancel
      </Button>
      <Button
        onClick={() => {
          useRecordsStore
            .getState()
            .addRecord(title, priority);
          setOpen(false);
          setTitle("");
        }}
      >
        Create
      </Button>
    </div>
  </div>
</Modal>

    </div>
  );
}
