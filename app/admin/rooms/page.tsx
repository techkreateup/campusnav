import { PageHeader } from "@/features/admin/components/page-header";
import { DataTable } from "@/features/admin/components/data-table";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Plus } from "lucide-react";
import {
  buildingById,
  destinations,
  floorById,
  nodeById,
} from "@/shared/data/campus";

export default function Page() {
  const rows = destinations.map((d) => {
    const n = nodeById(d.nodeId);
    const f = n ? floorById(n.floorId) : undefined;
    const b = f ? buildingById(f.buildingId) : undefined;
    return {
      id: d.id,
      name: d.name,
      category: d.category,
      building: b?.name ?? "—",
      floor: f?.name ?? "—",
      node: n?.type ?? "—",
    };
  });

  return (
    <>
      <PageHeader
        title="Rooms & Destinations"
        description="Rooms resolve to destination nodes — never routed to directly."
        action={
          <Button size="sm">
            <Plus className="h-4 w-4" /> New Destination
          </Button>
        }
      />
      <DataTable
        keyField="id"
        data={rows}
        columns={[
          { key: "name", label: "Name" },
          {
            key: "category",
            label: "Category",
            render: (r) => <Badge variant="primary">{String(r.category)}</Badge>,
          },
          { key: "building", label: "Building" },
          { key: "floor", label: "Floor" },
          { key: "node", label: "Node type" },
        ]}
      />
    </>
  );
}
