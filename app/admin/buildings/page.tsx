import { PageHeader } from "@/features/admin/components/page-header";
import { DataTable } from "@/features/admin/components/data-table";
import { Button } from "@/shared/components/ui/button";
import { Badge } from "@/shared/components/ui/badge";
import { Plus } from "lucide-react";
import { buildings, floors } from "@/shared/data/campus";

export default function Page() {
  return (
    <>
      <PageHeader
        title="Buildings"
        description="Manage buildings and their metadata."
        action={
          <Button size="sm">
            <Plus className="h-4 w-4" /> New Building
          </Button>
        }
      />
      <DataTable
        keyField="id"
        data={buildings.map((b) => ({
          ...b,
          floors: floors.filter((f) => f.buildingId === b.id).length,
        }))}
        columns={[
          {
            key: "shortCode",
            label: "Code",
            render: (b) => (
              <span
                className="inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold text-white"
                style={{ background: b.color as string }}
              >
                {String(b.shortCode)}
              </span>
            ),
          },
          { key: "name", label: "Name" },
          { key: "floors", label: "Floors" },
          {
            key: "coords",
            label: "Coordinates",
            render: (b) => `${b.lat}, ${b.lng}`,
          },
          {
            key: "status",
            label: "Status",
            render: () => <Badge variant="success">Published</Badge>,
          },
        ]}
      />
    </>
  );
}
