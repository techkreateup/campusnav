import { PageHeader } from "@/features/admin/components/page-header";
import { DataTable } from "@/features/admin/components/data-table";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Plus } from "lucide-react";
import { buildingById, floorById, nodes } from "@/shared/data/campus";

export default function Page() {
  const rows = nodes.map((n) => {
    const f = floorById(n.floorId);
    const b = f ? buildingById(f.buildingId) : undefined;
    return {
      id: n.id,
      name: n.name ?? "—",
      type: n.type,
      building: b?.name ?? "Outdoor",
      floor: f?.name ?? "—",
      accessible: n.accessible ?? true,
    };
  });

  return (
    <>
      <PageHeader
        title="Nodes"
        description="Every walkable location is a node. The graph is the source of truth."
        action={
          <Button size="sm">
            <Plus className="h-4 w-4" /> New Node
          </Button>
        }
      />
      <DataTable
        keyField="id"
        data={rows}
        columns={[
          { key: "id", label: "ID", className: "font-mono text-xs" },
          { key: "name", label: "Name" },
          {
            key: "type",
            label: "Type",
            render: (r) => <Badge>{String(r.type)}</Badge>,
          },
          { key: "building", label: "Building" },
          { key: "floor", label: "Floor" },
          {
            key: "accessible",
            label: "Access",
            render: (r) =>
              r.accessible ? (
                <Badge variant="success">Accessible</Badge>
              ) : (
                <Badge variant="warning">Limited</Badge>
              ),
          },
        ]}
      />
    </>
  );
}
