import { PageHeader } from "@/features/admin/components/page-header";
import { DataTable } from "@/features/admin/components/data-table";
import { Button } from "@/shared/components/ui/button";
import { Plus } from "lucide-react";
import { buildingById, floors, nodes } from "@/shared/data/campus";

export default function Page() {
  return (
    <>
      <PageHeader
        title="Floors"
        description="Every floor is its own graph. Connect floors through lift or stair nodes."
        action={
          <Button size="sm">
            <Plus className="h-4 w-4" /> New Floor
          </Button>
        }
      />
      <DataTable
        keyField="id"
        data={floors.map((f) => ({
          ...f,
          building: buildingById(f.buildingId)?.name ?? "—",
          nodes: nodes.filter((n) => n.floorId === f.id).length,
        }))}
        columns={[
          { key: "name", label: "Name" },
          { key: "building", label: "Building" },
          { key: "ordinal", label: "Ordinal" },
          { key: "nodes", label: "Nodes" },
        ]}
      />
    </>
  );
}
