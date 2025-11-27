import Link from "next/link";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import {
  Sprout,
  Tag,
  UploadCloud,
  BarChartBig,
  History,
  Gem,
  ArrowRight,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const featureCards = [
  {
    title: "New Purchase",
    description: "Record a new flower purchase from a farmer.",
    icon: <Sprout className="w-8 h-8 text-primary" />,
    href: "/dashboard/purchase/new",
  },
  {
    title: "New Sale",
    description: "Create a sale to a vendor and calculate commission.",
    icon: <Tag className="w-8 h-8 text-primary" />,
    href: "/dashboard/sales/new",
  },
  {
    title: "Upload PAUTI",
    description: "Extract data from a PAUTI photo using AI.",
    icon: <UploadCloud className="w-8 h-8 text-primary" />,
    href: "/dashboard/pauti-upload",
  },
  {
    title: "Digital PAUTI",
    description: "Generate and manage digital bills instantly.",
    icon: <FileText className="w-8 h-8 text-primary" />,
    href: "#",
  },
  {
    title: "Analytics",
    description: "View your business performance and insights.",
    icon: <BarChartBig className="w-8 h-8 text-primary" />,
    href: "/dashboard/analytics",
  },
  {
    title: "Transaction History",
    description: "Browse all your past purchases and sales.",
    icon: <History className="w-8 h-8 text-primary" />,
    href: "/dashboard/history",
  },
  {
    title: "Manage Subscription",
    description: "Upgrade your plan or manage billing.",
    icon: <Gem className="w-8 h-8 text-primary" />,
    href: "/subscriptions",
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Welcome Back, Purchaser!
        </h1>
        <p className="text-muted-foreground">
          Here's a quick overview of your business actions.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {featureCards.map((feature) => (
          <Card
            key={feature.href}
            className="flex flex-col justify-between hover:shadow-lg transition-shadow"
          >
            <CardHeader className="flex-1">
              <div className="flex items-start gap-4">
                {feature.icon}
                <div>
                  <CardTitle className="font-headline">{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardFooter>
              <Button asChild variant="link" className="p-0 h-auto ml-auto">
                <Link href={feature.href}>
                  Open
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
