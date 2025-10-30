"use client";
import { columns } from "./columns";
import { DataTable } from "./data-table";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
export default function Performance() {
  const data = [
    {
      id: "728ed52f",
      name: "NextGen Software Ltd.",
      revenue: 68.3,
      profit: 8.1,
      ebitda: 26.5,
      cash_flow: 6.8,
      wc_cycle: 52,
    },
    {
      id: "728ed52f",
      name: "NextGen Software Ltd.",
      revenue: 68.3,
      profit: 8.1,
      ebitda: 26.5,
      cash_flow: 6.8,
      wc_cycle: 52,
    },
    {
      id: "728ed52f",
      name: "NextGen Software Ltd.",
      revenue: 68.3,
      profit: 8.1,
      ebitda: 26.5,
      cash_flow: 6.8,
      wc_cycle: 52,
    },
    {
      id: "728ed52f",
      name: "NextGen Software Ltd.",
      revenue: 68.3,
      profit: 8.1,
      ebitda: 26.5,
      cash_flow: 6.8,
      wc_cycle: 52,
    },
    {
      id: "728ed52f",
      name: "NextGen Software Ltd.",
      revenue: 68.3,
      profit: 8.1,
      ebitda: 26.5,
      cash_flow: 6.8,
      wc_cycle: 52,
    },
    {
      id: "728ed52f",
      name: "NextGen Software Ltd.",
      revenue: 68.3,
      profit: 8.1,
      ebitda: 26.5,
      cash_flow: 6.8,
      wc_cycle: 52,
    },
    {
      id: "728ed52f",
      name: "NextGen Software Ltd.",
      revenue: 68.3,
      profit: 8.1,
      ebitda: 26.5,
      cash_flow: 6.8,
      wc_cycle: 52,
    },
  ];
  return (
    <Card>
      <CardHeader>
        <CardTitle>Entity-wise Performance</CardTitle>
      </CardHeader>
      <CardContent>
        <DataTable columns={columns} data={data} />
      </CardContent>
    </Card>
  );
}
