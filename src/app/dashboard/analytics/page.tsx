"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Pie, PieChart, Cell, Line, LineChart } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";

const monthlySpendingData = [
  { month: "Jan", spending: 18600 },
  { month: "Feb", spending: 30500 },
  { month: "Mar", spending: 23700 },
  { month: "Apr", spending: 27800 },
  { month: "May", spending: 18900 },
  { month: "Jun", spending: 23900 },
];

const profitCommissionData = [
    { month: "Jan", profit: 2200, commission: 800 },
    { month: "Feb", profit: 3500, commission: 1200 },
    { month: "Mar", profit: 2800, commission: 950 },
    { month: "Apr", profit: 3100, commission: 1100 },
    { month: "May", profit: 2500, commission: 900 },
    { month: "Jun", profit: 3000, commission: 1050 },
];

const topFlowersData = [
  { name: "Roses", value: 400, fill: "hsl(var(--chart-1))" },
  { name: "Marigolds", value: 300, fill: "hsl(var(--chart-2))" },
  { name: "Lilies", value: 200, fill: "hsl(var(--chart-3))" },
  { name: "Jasmine", value: 278, fill: "hsl(var(--chart-4))" },
  { name: "Others", value: 189, fill: "hsl(var(--chart-5))" },
];

const chartConfig = {
    spending: { label: "Spending", color: "hsl(var(--chart-1))" },
    profit: { label: "Profit", color: "hsl(var(--chart-1))" },
    commission: { label: "Commission", color: "hsl(var(--chart-2))" },
};

export default function AnalyticsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Analytics & Reports
        </h1>
        <p className="text-muted-foreground">
          Track your business performance and gain valuable insights.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Monthly Spending</CardTitle>
            <CardDescription>Total purchases per month (in Rs)</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
              <BarChart data={monthlySpendingData} accessibilityLayer>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                />
                 <YAxis tickLine={false} axisLine={false} tickFormatter={(value) => `Rs${value / 1000}k`} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="spending" fill="var(--color-spending)" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Profit & Commission</CardTitle>
            <CardDescription>Your earnings over time (in Rs)</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
                <LineChart data={profitCommissionData} accessibilityLayer>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="month" tickLine={false} tickMargin={10} axisLine={false} />
                    <YAxis tickLine={false} axisLine={false} tickFormatter={(value) => `Rs${value / 1000}k`} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <ChartLegend content={<ChartLegendContent />} />
                    <Line type="monotone" dataKey="profit" stroke="var(--color-profit)" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="commission" stroke="var(--color-commission)" strokeWidth={2} dot={false} />
                </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-headline">Top Purchased Flowers</CardTitle>
            <CardDescription>Breakdown of your most popular flower purchases.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={{}} className="min-h-[200px] w-full">
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent nameKey="name" />} />
                <Pie data={topFlowersData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                    {topFlowersData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                </Pie>
                 <ChartLegend content={<ChartLegendContent nameKey="name" />} />
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
