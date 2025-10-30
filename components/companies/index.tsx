"use client";
import { useQuery } from "@tanstack/react-query";
import { Funnel, Plus, Upload } from "lucide-react";
import { useRouter } from "next/navigation";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { DataTable } from "./data-table";
import { columns } from "./columns";

type Company = {
  name: string;
  key_person: string;
  revenue: number;
  profit: number;
  ebitda: number;
  grossMargin: number;
  insights: string[];
};

async function fetchCompanies(): Promise<Company[]> {
  const response = await fetch("http://localhost:3000/api/companies");
  const json = await response.json();
  return json.data;
}
export default function Companies() {
  const router = useRouter();
  const { data, error, isLoading, isError } = useQuery({
    queryKey: ["companies"],
    queryFn: fetchCompanies,
  });
  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error Occured</p>;

  return (
    <>
      <div className="flex gap-3">
        <Input
          className="file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive md:max-w-sm"
          placeholder="Search Companies"
        />

        <div className="hidden gap-2 md:flex">
          <Button type="button" variant="outline">
            <Funnel />
          </Button>
        </div>
        <div className="ms-auto">
          <Button variant="outline">
            <Upload />
            Export
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              router.push("/companies/create");
            }}
          >
            <Plus />
            Add Company
          </Button>
        </div>
      </div>
      <DataTable columns={columns} data={data || []} />
    </>
  );
}
