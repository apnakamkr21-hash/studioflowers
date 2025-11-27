
'use client';
import { Check, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useRouter } from "next/navigation";

const plans = [
  {
    name: "Basic",
    price: "Rs300",
    period: "/month",
    description: "For individuals getting started.",
    features: [
      "Purchase entry",
      "PAUTI upload",
      "History storage"
    ],
    cta: "Choose Basic",
    href: "/subscriptions/payment?plan=Basic&price=300"
  },
  {
    name: "Pro",
    price: "Rs499",
    period: "/month",
    description: "For professionals who need more power.",
    features: [
      "Everything in Basic",
      "Vendor-side billing",
      "Automatic commission calculator",
    ],
    cta: "Choose Pro",
    popular: true,
    href: "/subscriptions/payment?plan=Pro&price=499"
  },
  {
    name: "Premium",
    price: "Rs799",
    period: "/month",
    description: "For power users and businesses.",
    features: [
      "Everything in Pro",
      "Monthly analytics",
      "Unlimited cloud storage",
      "Export PDF/Excel",
    ],
    cta: "Choose Premium",
    href: "/subscriptions/payment?plan=Premium&price=799"
  },
];

export default function SubscriptionsPage() {
  const router = useRouter();

  return (
    <div className="flex flex-col gap-8 items-center min-h-screen bg-background w-full py-12">
      <div className="w-full max-w-5xl px-4">
        <Button variant="ghost" onClick={() => router.back()} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
      </div>
      <div className="text-center px-4">
        <h1 className="text-3xl font-bold font-headline tracking-tight sm:text-4xl">
          Choose the Right Plan for You
        </h1>
        <p className="mt-2 text-muted-foreground">
          Simple, transparent pricing. No hidden fees. An active subscription is required to use the app.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-5xl w-full px-4">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={`flex flex-col ${plan.popular ? "border-primary shadow-lg" : ""}`}
          >
            <CardHeader>
              <CardTitle className="font-headline">{plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
              <div>
                <span className="text-3xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground">{plan.period}</span>
              </div>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-2 shrink-0 mt-1" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
                <Button asChild className="w-full" variant={plan.popular ? "default" : "outline"}>
                    <Link href={plan.href}>
                        {plan.cta}
                    </Link>
                </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
       <div className="text-center text-muted-foreground text-sm px-4">
          <p>You will be logged out if your plan expires or if auto-pay is disabled.</p>
          <p>You can manage your subscription settings after purchasing a plan.</p>
      </div>
    </div>
  );
}
