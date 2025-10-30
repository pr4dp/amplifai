"use client";

import { ColumnDef } from "@tanstack/react-table";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Payment = {
  id: string;
  name: string;
  revenue: number;
  profit: number;
  ebitda: number;
  cash_flow: number;
  wc_cycle: number;
};

export const columns: ColumnDef<Payment>[] = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "revenue",
    header: "Revenue",
  },
  {
    accessorKey: "profit",
    header: "Profit",
  },
  {
    accessorKey: "ebitda",
    header: "EBITDA",
  },
  {
    accessorKey: "cash_flow",
    header: "Cash Flow",
  },
  {
    accessorKey: "wc_cycle",
    header: "WC Cycle",
  },
];
