import { PageHeader } from "@/features/admin/components/page-header";
import { DataTable } from "@/features/admin/components/data-table";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Plus } from "lucide-react";
import { destinations } from "@/shared/data/campus";

export default function Page() {
  return (
    <>
      <PageHeader
        title="Search Manager"
        description="Aliases, categories and popularity that power search."
        action={
          <Button size="sm">
            <Plus className="h-4 w-4" /> New Alias
          </Button>
        }
      />
      <DataTable
        keyField="id"
        data={destinations}
        columns={[
          { key: "name", label: "Destination" },
          {
            key: "category",
            label: "Category",
            render: (d) => <Badge variant="primary">{String(d.category)}</Badge>,
          },
          {
            key: "aliases",
            label: "Aliases",
            render: (d) => (
              <div className="flex flex-wrap gap-1">
                {(d.aliases as string[]).map((a) => (
                  <Badge key={a}>{a}</Badge>
                ))}
              </div>
            ),
          },
          {
            key: "popularity",
            label: "Popularity",
            render: (d) => `${d.popularity}%`,
          },
        ]}
      />
    </>
  );
}
