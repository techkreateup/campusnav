import { PageHeader } from "@/features/admin/components/page-header";
import { DataTable } from "@/features/admin/components/data-table";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Plus } from "lucide-react";
import { edges, nodeById } from "@/shared/data/campus";

const variantForType: Record<string, Parameters<typeof Badge>[0]["variant"]> = {
  WALK: "default",
  ROAD: "default",
  STAIRS: "warning",
  LIFT: "primary",
  RAMP: "success",
};

export default function Page() {
  const seen = new Set<string>();
  const unique = edges.filter((e) => {
    const key = [e.from, e.to, e.type].sort().join("|");
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  const rows = unique.map((e) => ({
    id: e.id,
    from: nodeById(e.from)?.name ?? e.from,
    to: nodeById(e.to)?.name ?? e.to,
    type: e.type,
    distance: e.distance,
    accessible: e.accessible ?? true,
  }));

  return (
    <>
      <PageHeader
        title="Edges"
        description="Edges connect two nodes. Distance drives the routing engine."
        action={
          <Button size="sm">
            <Plus className="h-4 w-4" /> New Edge
          </Button>
        }
      />
      <DataTable
        keyField="id"
        data={rows}
        columns={[
          { key: "from", label: "From" },
          { key: "to", label: "To" },
          {
            key: "type",
            label: "Type",
            render: (r) => (
              <Badge variant={variantForType[String(r.type)] ?? "default"}>
                {String(r.type)}
              </Badge>
            ),
          },
          {
            key: "distance",
            label: "Distance",
            render: (r) => `${r.distance} m`,
          },
          {
            key: "accessible",
            label: "Accessible",
            render: (r) => (r.accessible ? "Yes" : "No"),
          },
        ]}
      />
    </>
  );
}
