import { IconTrendingDown, IconTrendingUp } from "@tabler/icons-react";

import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function SectionCards() {
  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
      <Card className="@container/card gap-2">
        <CardHeader>
          <CardDescription>Consolidated Revenue</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            $24.5B
          </CardTitle>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="flex  text-green-500 font-bold gap-1.5">
            <IconTrendingUp className="w-5 h-5 text-green-500" />
            +12.5%
          </div>
        </CardFooter>
      </Card>
      <Card className="@container/card gap-2">
        <CardHeader>
          <CardDescription>Net Profit</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            $40.5M
          </CardTitle>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="flex  text-green-500 font-bold gap-1.5">
            <IconTrendingUp className="w-5 h-5 text-green-500" />
            +8.3% YoY
          </div>
        </CardFooter>
      </Card>

      <Card className="@container/card gap-2">
        <CardHeader>
          <CardDescription>EBITDA Margin</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            14.6%
          </CardTitle>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="flex  text-red-500 font-bold gap-1.5">
            <IconTrendingDown className="w-5 h-5 text-red-500" />
            -3.6% YoY
          </div>
        </CardFooter>
      </Card>
      <Card className="@container/card gap-2">
        <CardHeader>
          <CardDescription>Working Capital</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            $25.7M
          </CardTitle>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="flex  text-red-500 font-bold gap-1.5">
            <IconTrendingDown className="w-5 h-5 text-red-500" />
            -3.3% YoY
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
