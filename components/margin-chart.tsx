"use client";

import { TrendingUp } from "lucide-react";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

export const description = "A multiple bar chart";

const chartData = [
  { month: "January", revenue: 186, opEx: 80, cogs: 90 },
  { month: "February", revenue: 305, opEx: 200, cogs: 90 },
  { month: "March", revenue: 237, opEx: 120, cogs: 90 },
  { month: "April", revenue: 73, opEx: 190, cogs: 90 },
  { month: "May", revenue: 209, opEx: 130, cogs: 90 },
  { month: "June", revenue: 214, opEx: 140, cogs: 90 },
];

const chartConfig = {
  revenue: {
    label: "Revenue",
    color: "var(--chart-1)",
  },
  opEx: {
    label: "OpEx",
    color: "var(--chart-2)",
  },
  cogs: {
    label: "COGS",
    color: "var(--chart-3)",
  },
} satisfies ChartConfig;

export default function MarginChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Margin Trends</CardTitle>
        {/* <CardDescription>January - June 2024</CardDescription> */}
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dashed" />}
            />
            <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
            <Bar dataKey="opEx" fill="var(--color-opEx)" radius={4} />
            <Bar dataKey="cogs" fill="var(--color-cogs)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col items-start gap-2 text-sm">
        <div className="flex gap-2 leading-none font-medium">
          Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
        </div>
        <div className="text-muted-foreground leading-none">
          Showing total visitors for the last 6 months
        </div>
      </CardFooter>
    </Card>
  );
}
