import { PageHeader } from "@/features/admin/components/page-header";
import { DataTable } from "@/features/admin/components/data-table";
import { Badge } from "@/shared/components/ui/badge";

const rows = [
  { id: "1", action: "PUBLISH", resource: "Map v3", user: "admin@campus.edu", at: "2m ago" },
  { id: "2", action: "UPDATE", resource: "Node n-lib-hall", user: "editor@campus.edu", at: "10m ago" },
  { id: "3", action: "CREATE", resource: "Edge n-j2 → n-ab-out", user: "editor@campus.edu", at: "22m ago" },
  { id: "4", action: "DELETE", resource: "Alias 'Books Section'", user: "admin@campus.edu", at: "1h ago" },
  { id: "5", action: "LOGIN", resource: "Session", user: "faculty@campus.edu", at: "2h ago" },
];

const variant: Record<string, Parameters<typeof Badge>[0]["variant"]> = {
  PUBLISH: "success",
  UPDATE: "primary",
  CREATE: "success",
  DELETE: "danger",
  LOGIN: "default",
};

export default function Page() {
  return (
    <>
      <PageHeader
        title="Audit Log"
        description="Every administrative action is recorded immutably."
      />
      <DataTable
        keyField="id"
        data={rows}
        columns={[
          {
            key: "action",
            label: "Action",
            render: (r) => (
              <Badge variant={variant[String(r.action)] ?? "default"}>
                {String(r.action)}
              </Badge>
            ),
          },
          { key: "resource", label: "Resource" },
          { key: "user", label: "User" },
          { key: "at", label: "When" },
        ]}
      />
    </>
  );
}
