"use client";

import { ColumnDef } from "@tanstack/react-table";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Company = {
  name: string;
  key_person: string;
  profit: number;
  revenue: number;
  grossMargin: number;
  ebitda: number;
  insights: string[];
};

export const columns: ColumnDef<Company>[] = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "key_person",
    header: "CEO/Key Person",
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
    header: "grossMargin",
  },
  {
    accessorKey: "insights",
    header: "Key Insights",
  },
];
