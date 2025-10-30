import { AppSidebar } from "@/components/app-sidebar";
import { ChartAreaInteractive } from "@/components/chart-area-interactive";
import { DataTable } from "@/components/data-table";
import { SectionCards } from "@/components/section-cards";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

import data from "./data.json";
import Performance from "@/components/performance/performance";
import Insights from "@/components/insights";

export default function Page() {
  return (
    <div>
      <div className="flex flex-1 flex-col">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            <SectionCards />
            <div className="px-4 lg:px-6">
              <ChartAreaInteractive />
            </div>
            <div className="px-4 lg:px-6">
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2">
                  <Performance />
                  {/* <DataTable data={data} /> */}
                </div>
                <div>
                  <Insights />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
