import { useState } from "react";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Modal from "../components/ui/Modal";
import Table, { type ColumnDef } from "../components/ui/Table";
import Badge from "../components/ui/Badge";
import Spinner from "../components/ui/Spinner";

interface DemoRecord {
  id: number;
  name: string;
  status: string;
}

export default function ComponentPlayground() {
  const [modalOpen, setModalOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");

  const columns: ColumnDef<DemoRecord>[] = [
    { key: "id", header: "ID" },
    { key: "name", header: "Name" },
    {
      key: "status",
      header: "Status",
      render: (value) => (
        <Badge
          label={String(value)}
          variant={value === "Active" ? "success" : "warning"}
        />
      ),
    },
  ];

  const data: DemoRecord[] = [
    { id: 1, name: "Record A", status: "Active" },
    { id: 2, name: "Record B", status: "Pending" },
  ];

  return (
    <div className="space-y-8 p-8">
      <h1 className="text-2xl font-bold">Component Playground</h1>

      {/* Buttons */}
      <section className="space-y-4">
        <div className="bg-red-500 text-white p-4 rounded mb-4">
  Tailwind test block
        </div>

        <h1 className="text-3xl font-bold text-blue-600">
            Tailwind Works
        </h1>
        <h2 className="font-semibold">Buttons</h2>
        <div className="flex gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="ghost">Ghost</Button>
          <Button isLoading>Loading</Button>
        </div>
      </section>

      {/* Inputs */}
      <section className="space-y-4">
        <h2 className="font-semibold">Inputs</h2>
        <Input
          label="Name"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Type something..."
        />
        <Input
          label="Email"
          value=""
          onChange={() => {}}
          error="Invalid email address"
        />
      </section>

      {/* Badges */}
      <section className="space-y-4">
        <h2 className="font-semibold">Badges</h2>
        <div className="flex gap-3">
          <Badge label="Success" variant="success" />
          <Badge label="Warning" variant="warning" />
          <Badge label="Error" variant="error" />
          <Badge label="Info" variant="info" />
        </div>
      </section>

      {/* Spinner */}
      <section className="space-y-4">
        <h2 className="font-semibold">Spinner</h2>
        <div className="flex gap-4">
          <Spinner size="sm" />
          <Spinner size="md" />
          <Spinner size="lg" />
        </div>
      </section>

      {/* Modal */}
      <section className="space-y-4">
        <h2 className="font-semibold">Modal</h2>
        <Button onClick={() => setModalOpen(true)}>Open Modal</Button>
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title="Test Modal"
        >
          <p>This is a reusable modal.</p>
          <div className="mt-4 flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button>Confirm</Button>
          </div>
        </Modal>
      </section>

      {/* Table */}
      <section className="space-y-4">
        <h2 className="font-semibold">Table</h2>
        <Table columns={columns} data={data} />
      </section>
    </div>
  );
}
