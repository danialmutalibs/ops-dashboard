import { useEffect } from "react";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import { useRecordsStore } from "../store/useRecordsStore";

export default function Dashboard() {
  const { records, loadRecords } = useRecordsStore();

  useEffect(() => {
    loadRecords();
  }, [loadRecords]);

  const total = records.length;
  const open = records.filter((r: { status: string; }) => r.status === "open").length;
  const high = records.filter((r: { priority: string; }) => r.priority === "high").length;
  const resolvedToday = records.filter(
    (r: { status: string; }) => r.status === "resolved"
  ).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-gray-600">Overview of system activity</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card">
          <p className="text-sm text-gray-500">Total Records</p>
          <p className="text-2xl font-semibold">{total}</p>
        </div>

        <div className="card">
          <p className="text-sm text-gray-500">Open Records</p>
          <p className="text-2xl font-semibold">{open}</p>
        </div>

        <div className="card">
          <p className="text-sm text-gray-500">High Priority</p>
          <p className="text-2xl font-semibold text-red-600">{high}</p>
        </div>

        <div className="card">
          <p className="text-sm text-gray-500">Resolved</p>
          <p className="text-2xl font-semibold text-green-600">
            {resolvedToday}
          </p>
        </div>
      </div>

      {/* Rest unchanged */}
    </div>
  );
}
